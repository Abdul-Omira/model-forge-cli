#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { ModelManager } from './core/ModelManager';
import { ModelServer } from './core/ModelServer';
import { ConfigManager } from './core/ConfigManager';
import { Logger } from './utils/Logger';
import inquirer from 'inquirer';

const program = new Command();
const logger = new Logger();
const modelManager = new ModelManager();
const configManager = new ConfigManager();

program
  .name('model-forge')
  .description('Model Forge - Manage and run AI models locally with ease')
  .version('1.0.0');

program
  .command('list')
  .description('List all available and installed models')
  .option('-i, --installed', 'Show only installed models')
  .option('-r, --remote', 'Show available models from registry')
  .action(async (options) => {
    try {
      if (options.installed) {
        const models = await modelManager.listInstalledModels();
        if (models.length === 0) {
          logger.info('No models installed yet. Use "ai-hub install" to get started.');
          return;
        }
        logger.success('Installed Models:');
        models.forEach((model) => {
          console.log(
            chalk.cyan(`  • ${model.name}`) +
              chalk.gray(` (${model.size}) - ${model.type}`)
          );
        });
      } else if (options.remote) {
        const models = await modelManager.listAvailableModels();
        logger.success('Available Models:');
        models.forEach((model) => {
          const status = model.installed ? chalk.green(' ✓') : '';
          console.log(
            chalk.cyan(`  • ${model.name}`) +
              chalk.gray(` (${model.size}) - ${model.description}`) +
              status
          );
        });
      } else {
        await program.commands.find((cmd) => cmd.name() === 'list')?.outputHelp();
      }
    } catch (error) {
      logger.error(`Failed to list models: ${error}`);
    }
  });

program
  .command('install <model>')
  .description('Install a model from the registry')
  .option('-f, --force', 'Force reinstall even if model exists')
  .action(async (modelName, options) => {
    try {
      logger.info(`Installing model: ${modelName}`);
      await modelManager.installModel(modelName, options.force);
      logger.success(`Successfully installed ${modelName}`);
    } catch (error) {
      logger.error(`Failed to install model: ${error}`);
    }
  });

program
  .command('remove <model>')
  .description('Remove an installed model')
  .action(async (modelName) => {
    try {
      const confirm = await inquirer.prompt([
        {
          type: 'confirm',
          name: 'proceed',
          message: `Are you sure you want to remove ${modelName}?`,
          default: false,
        },
      ]);

      if (confirm.proceed) {
        await modelManager.removeModel(modelName);
        logger.success(`Successfully removed ${modelName}`);
      }
    } catch (error) {
      logger.error(`Failed to remove model: ${error}`);
    }
  });

program
  .command('serve <model>')
  .description('Start a local server for the model')
  .option('-p, --port <port>', 'Server port', '8080')
  .option('-h, --host <host>', 'Server host', 'localhost')
  .action(async (modelName, options) => {
    try {
      const server = new ModelServer();
      logger.info(`Starting server for ${modelName}...`);
      await server.start(modelName, {
        port: parseInt(options.port),
        host: options.host,
      });
    } catch (error) {
      logger.error(`Failed to start server: ${error}`);
    }
  });

program
  .command('config')
  .description('Manage configuration')
  .option('-s, --set <key=value>', 'Set a configuration value')
  .option('-g, --get <key>', 'Get a configuration value')
  .option('-l, --list', 'List all configuration')
  .action(async (options) => {
    try {
      if (options.set) {
        const [key, valueStr] = options.set.split('=');
        // Parse value based on key type
        let value: string | number | boolean = valueStr;
        if (valueStr === 'true' || valueStr === 'false') {
          value = valueStr === 'true';
        } else if (!isNaN(Number(valueStr))) {
          value = Number(valueStr);
        }
        // For now, we'll use a generic approach since the CLI accepts string keys
        const config = await configManager.getAll();
        (config as Record<string, string | number | boolean>)[key] = value;
        await configManager.save();
        logger.success(`Configuration updated: ${key} = ${value}`);
      } else if (options.get) {
        const config = await configManager.getAll();
        const value = (config as Record<string, string | number | boolean>)[options.get];
        console.log(`${options.get}: ${value}`);
      } else if (options.list) {
        const config = await configManager.getAll();
        logger.success('Current Configuration:');
        Object.entries(config).forEach(([key, value]) => {
          console.log(`  ${chalk.cyan(key)}: ${value}`);
        });
      }
    } catch (error) {
      logger.error(`Configuration error: ${error}`);
    }
  });

program
  .command('benchmark <model>')
  .description('Run performance benchmarks on a model')
  .action(async (modelName) => {
    try {
      logger.info(`Running benchmarks for ${modelName}...`);
      const results = await modelManager.benchmarkModel(modelName);
      logger.success('Benchmark Results:');
      console.log(chalk.cyan('  Load Time:'), results.loadTime, 'ms');
      console.log(chalk.cyan('  Inference Time:'), results.inferenceTime, 'ms');
      console.log(chalk.cyan('  Memory Usage:'), results.memoryUsage, 'MB');
      console.log(chalk.cyan('  Tokens/sec:'), results.tokensPerSecond);
    } catch (error) {
      logger.error(`Benchmark failed: ${error}`);
    }
  });

program
  .command('interactive')
  .description('Interactive mode for model selection and management')
  .action(async () => {
    try {
      const choices = [
        'List installed models',
        'Install a new model',
        'Remove a model',
        'Serve a model',
        'Run benchmarks',
        'Exit',
      ];

      const { action } = await inquirer.prompt([
        {
          type: 'list',
          name: 'action',
          message: 'What would you like to do?',
          choices,
        },
      ]);

      switch (action) {
        case 'List installed models': {
          await program.commands.find((cmd) => cmd.name() === 'list')?.parseAsync(process.argv.slice(0, 2).concat(['list', '-i']));
          break;
        }
        case 'Install a new model': {
          const availableModels = await modelManager.listAvailableModels();
          const { modelToInstall } = await inquirer.prompt([
            {
              type: 'list',
              name: 'modelToInstall',
              message: 'Select a model to install:',
              choices: availableModels.map((m) => m.name),
            },
          ]);
          await modelManager.installModel(modelToInstall, false);
          break;
        }
        case 'Exit': {
          process.exit(0);
        }
      }
    } catch (error) {
      logger.error(`Interactive mode error: ${error}`);
    }
  });

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}