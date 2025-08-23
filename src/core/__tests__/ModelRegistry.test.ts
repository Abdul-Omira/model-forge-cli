import { ModelRegistry } from '../ModelRegistry';

describe('ModelRegistry', () => {
  let registry: ModelRegistry;

  beforeEach(() => {
    registry = new ModelRegistry();
  });

  describe('getAvailableModels', () => {
    it('should return list of available models', async () => {
      const models = await registry.getAvailableModels();
      
      expect(models.length).toBeGreaterThan(0);
      expect(models[0]).toHaveProperty('name');
      expect(models[0]).toHaveProperty('description');
      expect(models[0]).toHaveProperty('size');
      expect(models[0]).toHaveProperty('type');
    });
  });

  describe('getModelInfo', () => {
    it('should return model info for existing model', async () => {
      const model = await registry.getModelInfo('llama2-7b');
      
      expect(model).toBeDefined();
      expect(model?.name).toBe('llama2-7b');
    });

    it('should return undefined for non-existing model', async () => {
      const model = await registry.getModelInfo('nonexistent');
      
      expect(model).toBeUndefined();
    });
  });

  describe('searchModels', () => {
    it('should find models by name', async () => {
      const results = await registry.searchModels('llama');
      
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].name.toLowerCase()).toContain('llama');
    });

    it('should find models by description', async () => {
      const results = await registry.searchModels('code');
      
      expect(results.length).toBeGreaterThan(0);
      expect(results.some(m => m.description && m.description.toLowerCase().includes('code'))).toBe(true);
    });

    it('should return empty array for no matches', async () => {
      const results = await registry.searchModels('xyz123nonexistent');
      
      expect(results).toEqual([]);
    });
  });

  describe('addCustomModel', () => {
    it('should add custom model to registry', async () => {
      const customModel = {
        name: 'custom-model',
        description: 'A custom model',
        size: '1 GB',
        type: 'Custom',
        installed: false,
      };

      await registry.addCustomModel(customModel);
      const model = await registry.getModelInfo('custom-model');
      
      expect(model).toEqual(customModel);
    });
  });
});