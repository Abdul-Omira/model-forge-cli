import express, { Express, Request, Response } from 'express';
import { ModelManager } from './ModelManager';
import chalk from 'chalk';

interface ServerOptions {
  port: number;
  host: string;
}

export class ModelServer {
  private app: Express;
  private modelManager: ModelManager;
  private currentModel: string | null = null;

  constructor() {
    this.app = express();
    this.modelManager = new ModelManager();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    this.app.use(express.json());

    this.app.get('/health', (_req: Request, res: Response) => {
      res.json({
        status: 'healthy',
        model: this.currentModel,
        timestamp: new Date().toISOString(),
      });
    });

    this.app.get('/models', async (_req: Request, res: Response) => {
      try {
        const models = await this.modelManager.listInstalledModels();
        res.json(models);
      } catch (error) {
        res.status(500).json({ error: String(error) });
      }
    });

    this.app.get('/model/info', (_req: Request, res: Response) => {
      if (!this.currentModel) {
        res.status(404).json({ error: 'No model loaded' });
        return;
      }
      res.json({
        name: this.currentModel,
        status: 'loaded',
        endpoints: [
          '/health',
          '/models',
          '/model/info',
          '/predict',
          '/generate',
        ],
      });
    });

    this.app.post('/predict', async (req: Request, res: Response) => {
      if (!this.currentModel) {
        res.status(404).json({ error: 'No model loaded' });
        return;
      }

      const { prompt, max_tokens = 100, temperature = 0.7 } = req.body;

      if (!prompt) {
        res.status(400).json({ error: 'Prompt is required' });
        return;
      }

      try {
        const mockResponse = {
          model: this.currentModel,
          prompt,
          response: `This is a mock response from ${this.currentModel}. In production, this would integrate with actual model inference.`,
          tokens_used: Math.floor(Math.random() * max_tokens),
          temperature,
          timestamp: new Date().toISOString(),
        };

        res.json(mockResponse);
      } catch (error) {
        res.status(500).json({ error: String(error) });
      }
    });

    this.app.post('/generate', async (req: Request, res: Response) => {
      if (!this.currentModel) {
        res.status(404).json({ error: 'No model loaded' });
        return;
      }

      const { prompt, stream = false } = req.body;

      if (!prompt) {
        res.status(400).json({ error: 'Prompt is required' });
        return;
      }

      if (stream) {
        res.setHeader('Content-Type', 'text/event-stream');
        res.setHeader('Cache-Control', 'no-cache');
        res.setHeader('Connection', 'keep-alive');

        const words = `This is a streaming response from ${this.currentModel}`.split(' ');
        for (const word of words) {
          res.write(`data: ${JSON.stringify({ token: word + ' ' })}\n\n`);
          await new Promise(resolve => setTimeout(resolve, 100));
        }
        res.write('data: [DONE]\n\n');
        res.end();
      } else {
        res.json({
          model: this.currentModel,
          prompt,
          response: `Generated response from ${this.currentModel}`,
          timestamp: new Date().toISOString(),
        });
      }
    });

    this.app.use((_req: Request, res: Response) => {
      res.status(404).json({ error: 'Endpoint not found' });
    });
  }

  async start(modelName: string, options: ServerOptions): Promise<void> {
    const models = await this.modelManager.listInstalledModels();
    const model = models.find(m => m.name === modelName);

    if (!model) {
      throw new Error(`Model ${modelName} is not installed`);
    }

    this.currentModel = modelName;

    return new Promise((resolve) => {
      const server = this.app.listen(options.port, options.host, () => {
        console.log('\n' + chalk.green('✓') + ' Model server started successfully\n');
        console.log(chalk.cyan('  Model:    ') + modelName);
        console.log(chalk.cyan('  URL:      ') + `http://${options.host}:${options.port}`);
        console.log(chalk.cyan('  Docs:     ') + `http://${options.host}:${options.port}/model/info`);
        console.log('\n' + chalk.gray('  Press Ctrl+C to stop the server\n'));
        resolve();
      });

      process.on('SIGINT', () => {
        console.log('\n' + chalk.yellow('Shutting down server...'));
        server.close(() => {
          console.log(chalk.green('Server stopped'));
          process.exit(0);
        });
      });
    });
  }
}