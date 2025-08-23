import { ModelManager } from '../ModelManager';
import * as fs from 'fs/promises';

jest.mock('fs/promises');
jest.mock('axios');

describe('ModelManager', () => {
  let modelManager: ModelManager;

  beforeEach(() => {
    modelManager = new ModelManager();
    jest.clearAllMocks();
  });

  describe('listInstalledModels', () => {
    it('should return empty array when no models are installed', async () => {
      (fs.readdir as jest.Mock).mockRejectedValue({ code: 'ENOENT' });
      
      const models = await modelManager.listInstalledModels();
      
      expect(models).toEqual([]);
    });

    it('should return list of installed models', async () => {
      (fs.readdir as jest.Mock).mockResolvedValue(['model1.gguf', 'model2.onnx']);
      (fs.stat as jest.Mock).mockImplementation(() => {
        return Promise.resolve({
          isFile: () => true,
          size: 1000000,
        });
      });

      const models = await modelManager.listInstalledModels();

      expect(models).toHaveLength(2);
      expect(models[0].name).toBe('model1');
      expect(models[0].type).toBe('GGUF');
      expect(models[1].name).toBe('model2');
      expect(models[1].type).toBe('ONNX');
    });
  });

  describe('removeModel', () => {
    it('should throw error if model is not installed', async () => {
      (fs.readdir as jest.Mock).mockResolvedValue([]);
      
      await expect(modelManager.removeModel('nonexistent')).rejects.toThrow(
        'Model nonexistent is not installed'
      );
    });

    it('should remove installed model', async () => {
      (fs.readdir as jest.Mock).mockResolvedValue(['model1.gguf']);
      (fs.stat as jest.Mock).mockResolvedValue({
        isFile: () => true,
        size: 1000000,
      });
      (fs.unlink as jest.Mock).mockResolvedValue(undefined);

      await modelManager.removeModel('model1');

      expect(fs.unlink).toHaveBeenCalled();
    });
  });

  describe('benchmarkModel', () => {
    it('should return benchmark results for installed model', async () => {
      (fs.readdir as jest.Mock).mockResolvedValue(['model1.gguf']);
      (fs.stat as jest.Mock).mockResolvedValue({
        isFile: () => true,
        size: 1000000,
      });
      (fs.readFile as jest.Mock).mockResolvedValue(Buffer.from('mock data'));

      const results = await modelManager.benchmarkModel('model1');

      expect(results).toHaveProperty('loadTime');
      expect(results).toHaveProperty('inferenceTime');
      expect(results).toHaveProperty('memoryUsage');
      expect(results).toHaveProperty('tokensPerSecond');
    });
  });
});