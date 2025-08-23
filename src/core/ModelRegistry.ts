import { ModelInfo } from '../types';

export class ModelRegistry {
  private models: Map<string, ModelInfo>;

  constructor() {
    this.models = new Map([
      ['llama2-7b', {
        name: 'llama2-7b',
        description: 'Meta Llama 2 7B parameter model',
        size: '3.8 GB',
        type: 'GGUF',
        url: 'https://huggingface.co/TheBloke/Llama-2-7B-GGUF/resolve/main/llama-2-7b.Q4_K_M.gguf',
        installed: false,
      }],
      ['mistral-7b', {
        name: 'mistral-7b',
        description: 'Mistral 7B Instruct v0.2',
        size: '4.1 GB',
        type: 'GGUF',
        url: 'https://huggingface.co/TheBloke/Mistral-7B-Instruct-v0.2-GGUF/resolve/main/mistral-7b-instruct-v0.2.Q4_K_M.gguf',
        installed: false,
      }],
      ['phi-2', {
        name: 'phi-2',
        description: 'Microsoft Phi-2 2.7B model',
        size: '1.7 GB',
        type: 'GGUF',
        url: 'https://huggingface.co/TheBloke/phi-2-GGUF/resolve/main/phi-2.Q4_K_M.gguf',
        installed: false,
      }],
      ['codellama-7b', {
        name: 'codellama-7b',
        description: 'Code Llama 7B for code generation',
        size: '3.8 GB',
        type: 'GGUF',
        url: 'https://huggingface.co/TheBloke/CodeLlama-7B-GGUF/resolve/main/codellama-7b.Q4_K_M.gguf',
        installed: false,
      }],
      ['gemma-2b', {
        name: 'gemma-2b',
        description: 'Google Gemma 2B model',
        size: '1.4 GB',
        type: 'GGUF',
        url: 'https://huggingface.co/google/gemma-2b-it-GGUF/resolve/main/gemma-2b-it.gguf',
        installed: false,
      }],
      ['stable-diffusion-v1-5', {
        name: 'stable-diffusion-v1-5',
        description: 'Stable Diffusion v1.5 for image generation',
        size: '4.2 GB',
        type: 'SafeTensors',
        url: 'https://huggingface.co/runwayml/stable-diffusion-v1-5/resolve/main/v1-5-pruned.safetensors',
        installed: false,
      }],
      ['whisper-small', {
        name: 'whisper-small',
        description: 'OpenAI Whisper Small for speech recognition',
        size: '466 MB',
        type: 'ONNX',
        url: 'https://huggingface.co/openai/whisper-small/resolve/main/model.onnx',
        installed: false,
      }],
      ['bert-base', {
        name: 'bert-base',
        description: 'BERT Base for text classification',
        size: '420 MB',
        type: 'ONNX',
        url: 'https://huggingface.co/bert-base-uncased/resolve/main/model.onnx',
        installed: false,
      }],
    ]);
  }

  async getAvailableModels(): Promise<ModelInfo[]> {
    return Array.from(this.models.values());
  }

  async getModelInfo(name: string): Promise<ModelInfo | undefined> {
    return this.models.get(name);
  }

  async searchModels(query: string): Promise<ModelInfo[]> {
    const models = await this.getAvailableModels();
    const lowerQuery = query.toLowerCase();
    return models.filter(model => 
      model.name.toLowerCase().includes(lowerQuery) ||
      (model.description && model.description.toLowerCase().includes(lowerQuery))
    );
  }

  async addCustomModel(model: ModelInfo): Promise<void> {
    this.models.set(model.name, model);
  }
}