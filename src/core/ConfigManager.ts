import * as fs from 'fs/promises';
import * as path from 'path';
import * as yaml from 'yaml';

interface Config {
  defaultModel?: string;
  modelsDirectory?: string;
  serverPort?: number;
  serverHost?: string;
  autoUpdate?: boolean;
  telemetry?: boolean;
  maxConcurrentDownloads?: number;
  cacheDirectory?: string;
}

export class ConfigManager {
  private configPath: string;
  private config: Config;

  constructor() {
    this.configPath = path.join(process.env.HOME || '', '.ai-model-hub', 'config.yaml');
    this.config = this.getDefaultConfig();
  }

  private getDefaultConfig(): Config {
    return {
      defaultModel: 'phi-2',
      modelsDirectory: path.join(process.env.HOME || '', '.ai-model-hub', 'models'),
      serverPort: 8080,
      serverHost: 'localhost',
      autoUpdate: true,
      telemetry: false,
      maxConcurrentDownloads: 3,
      cacheDirectory: path.join(process.env.HOME || '', '.ai-model-hub', 'cache'),
    };
  }

  async load(): Promise<void> {
    try {
      const content = await fs.readFile(this.configPath, 'utf-8');
      this.config = { ...this.getDefaultConfig(), ...yaml.parse(content) };
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
        throw error;
      }
      await this.save();
    }
  }

  public async save(): Promise<void> {
    const dir = path.dirname(this.configPath);
    await fs.mkdir(dir, { recursive: true });
    const content = yaml.stringify(this.config);
    await fs.writeFile(this.configPath, content, 'utf-8');
  }

  async get<K extends keyof Config>(key: K): Promise<Config[K] | undefined> {
    await this.load();
    return this.config[key];
  }

  async set<K extends keyof Config>(key: K, value: Config[K]): Promise<void> {
    await this.load();
    this.config[key] = value;
    await this.save();
  }

  public async getAll(): Promise<Config> {
    await this.load();
    return this.config;
  }

  async reset(): Promise<void> {
    this.config = this.getDefaultConfig();
    await this.save();
  }
}