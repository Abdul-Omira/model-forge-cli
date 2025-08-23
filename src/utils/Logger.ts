import chalk from 'chalk';
import ora, { Ora } from 'ora';

export class Logger {
  private spinner: Ora | null = null;

  info(message: string): void {
    if (this.spinner) {
      this.spinner.info(message);
    } else {
      console.log(chalk.blue('ℹ'), message);
    }
  }

  success(message: string): void {
    if (this.spinner) {
      this.spinner.succeed(message);
      this.spinner = null;
    } else {
      console.log(chalk.green('✓'), message);
    }
  }

  error(message: string): void {
    if (this.spinner) {
      this.spinner.fail(message);
      this.spinner = null;
    } else {
      console.error(chalk.red('✗'), message);
    }
  }

  warn(message: string): void {
    if (this.spinner) {
      this.spinner.warn(message);
    } else {
      console.warn(chalk.yellow('⚠'), message);
    }
  }

  startSpinner(message: string): void {
    this.spinner = ora(message).start();
  }

  updateSpinner(message: string): void {
    if (this.spinner) {
      this.spinner.text = message;
    }
  }

  stopSpinner(): void {
    if (this.spinner) {
      this.spinner.stop();
      this.spinner = null;
    }
  }
}