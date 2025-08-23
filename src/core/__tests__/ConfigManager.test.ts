import { ConfigManager } from '../ConfigManager';
import * as fs from 'fs/promises';
import * as yaml from 'yaml';

jest.mock('fs/promises');
jest.mock('yaml');

describe('ConfigManager', () => {
  let configManager: ConfigManager;

  beforeEach(() => {
    configManager = new ConfigManager();
    jest.clearAllMocks();
  });

  describe('load', () => {
    it('should load existing config', async () => {
      const mockConfig = { defaultModel: 'test-model' };
      (fs.readFile as jest.Mock).mockResolvedValue('defaultModel: test-model');
      (yaml.parse as jest.Mock).mockReturnValue(mockConfig);

      await configManager.load();
      const config = await configManager.getAll();

      expect(config.defaultModel).toBe('test-model');
    });

    it('should create default config if not exists', async () => {
      (fs.readFile as jest.Mock).mockRejectedValue({ code: 'ENOENT' });
      (fs.mkdir as jest.Mock).mockResolvedValue(undefined);
      (fs.writeFile as jest.Mock).mockResolvedValue(undefined);

      await configManager.load();

      expect(fs.writeFile).toHaveBeenCalled();
    });
  });

  describe('get/set', () => {
    it('should get config value', async () => {
      (fs.readFile as jest.Mock).mockResolvedValue('serverPort: 9000');
      (yaml.parse as jest.Mock).mockReturnValue({ serverPort: 9000 });

      const value = await configManager.get('serverPort');

      expect(value).toBe(9000);
    });

    it('should set config value', async () => {
      (fs.readFile as jest.Mock).mockResolvedValue('{}');
      (yaml.parse as jest.Mock).mockReturnValue({});
      (fs.mkdir as jest.Mock).mockResolvedValue(undefined);
      (fs.writeFile as jest.Mock).mockResolvedValue(undefined);
      (yaml.stringify as jest.Mock).mockReturnValue('serverPort: 3000');

      await configManager.set('serverPort', 3000);

      expect(fs.writeFile).toHaveBeenCalled();
    });
  });

  describe('reset', () => {
    it('should reset to default config', async () => {
      (fs.mkdir as jest.Mock).mockResolvedValue(undefined);
      (fs.writeFile as jest.Mock).mockResolvedValue(undefined);
      (yaml.stringify as jest.Mock).mockReturnValue('defaultModel: phi-2');

      await configManager.reset();
      const config = await configManager.getAll();

      expect(config.defaultModel).toBe('phi-2');
      expect(fs.writeFile).toHaveBeenCalled();
    });
  });
});