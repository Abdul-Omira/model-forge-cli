# Model Forge CLI 🚀

[![npm version](https://img.shields.io/npm/v/model-forge-cli.svg)](https://www.npmjs.com/package/model-forge-cli)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Build Status](https://github.com/abdul-omira/model-forge-cli/workflows/CI/badge.svg)](https://github.com/abdul-omira/model-forge-cli/actions)
[![Coverage Status](https://img.shields.io/codecov/c/github/abdul-omira/model-forge-cli)](https://codecov.io/gh/abdul-omira/model-forge-cli)
[![Downloads](https://img.shields.io/npm/dm/model-forge-cli.svg)](https://www.npmjs.com/package/model-forge-cli)
[![GitHub stars](https://img.shields.io/github/stars/abdul-omira/model-forge-cli.svg?style=social)](https://github.com/abdul-omira/model-forge-cli)

> A powerful CLI tool for managing and running AI models locally with ease. Download, manage, serve, and benchmark AI models from Hugging Face and other sources with a single command.

## ✨ Features

- 📦 **Easy Model Management** - Download and manage AI models with simple commands
- 🚀 **Multiple Format Support** - GGUF, SafeTensors, ONNX, PyTorch, and more
- 🌐 **Local Model Server** - Serve models via REST API instantly
- 📊 **Benchmarking** - Test model performance and resource usage
- 🎯 **Interactive Mode** - User-friendly interactive selection
- 📈 **Progress Tracking** - Beautiful progress bars for downloads
- 🔧 **Configurable** - Customize settings via YAML configuration
- 🤖 **Pre-configured Models** - Quick access to popular models like Llama 2, Mistral, Phi-2, and more

## 📋 Prerequisites

- Node.js 18.0.0 or higher
- npm or yarn
- 4GB+ RAM recommended
- Sufficient disk space for models (varies by model size)

## 🚀 Quick Start

### Install globally via npm:

```bash
npm install -g model-forge-cli
```

### Or clone and build from source:

```bash
git clone https://github.com/abdul-omira/model-forge-cli.git
cd model-forge-cli
npm install
npm run build
npm link
```

## 📖 Usage

### List Available Models

```bash
# Show all available models from the registry
model-forge list --remote

# Show only installed models
model-forge list --installed
```

### Install a Model

```bash
# Install a specific model
model-forge install llama2-7b

# Force reinstall
model-forge install mistral-7b --force
```

### Serve a Model

```bash
# Start a local server for your model
model-forge serve phi-2

# Custom port and host
model-forge serve codellama-7b --port 3000 --host 0.0.0.0
```

### Remove a Model

```bash
model-forge remove llama2-7b
```

### Run Benchmarks

```bash
model-forge benchmark phi-2
```

### Interactive Mode

```bash
model-forge interactive
```

### Configuration

```bash
# View current configuration
model-forge config --list

# Set a configuration value
model-forge config --set defaultModel=mistral-7b

# Get a specific configuration
model-forge config --get serverPort
```

## 🤖 Available Models

| Model | Size | Type | Description |
|-------|------|------|-------------|
| **llama2-7b** | 3.8 GB | GGUF | Meta Llama 2 7B parameter model |
| **mistral-7b** | 4.1 GB | GGUF | Mistral 7B Instruct v0.2 |
| **phi-2** | 1.7 GB | GGUF | Microsoft Phi-2 2.7B model |
| **codellama-7b** | 3.8 GB | GGUF | Code Llama 7B for code generation |
| **gemma-2b** | 1.4 GB | GGUF | Google Gemma 2B model |
| **stable-diffusion-v1-5** | 4.2 GB | SafeTensors | Image generation model |
| **whisper-small** | 466 MB | ONNX | Speech recognition model |
| **bert-base** | 420 MB | ONNX | Text classification model |

## 🌐 API Endpoints

When serving a model, the following endpoints are available:

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Server health check |
| `/models` | GET | List all installed models |
| `/model/info` | GET | Get current model information |
| `/predict` | POST | Make a prediction |
| `/generate` | POST | Generate text (supports streaming) |

### Example API Usage

```bash
# Health check
curl http://localhost:8080/health

# Make a prediction
curl -X POST http://localhost:8080/predict \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Hello, world!", "max_tokens": 100}'

# Generate with streaming
curl -X POST http://localhost:8080/generate \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Tell me a story", "stream": true}'
```

## 🔧 Configuration File

Configuration is stored in `~/.model-forge/config.yaml`:

```yaml
defaultModel: phi-2
modelsDirectory: ~/.model-forge/models
serverPort: 8080
serverHost: localhost
autoUpdate: true
telemetry: false
maxConcurrentDownloads: 3
cacheDirectory: ~/.model-forge/cache
```

## 🧪 Development

```bash
# Install dependencies
npm install

# Run in development mode
npm run dev

# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Lint code
npm run lint

# Format code
npm run format

# Build for production
npm run build
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 💖 Support

If you find this project useful, please consider:

- ⭐ Giving it a star on GitHub
- 🐛 Reporting bugs or requesting features via [Issues](https://github.com/abdul-omira/ai-model-hub/issues)
- 💰 [Sponsoring the development](https://github.com/sponsors/abdul-omira)
- 📢 Sharing it with others who might find it useful

## 🙏 Acknowledgments

- Thanks to the Hugging Face team for hosting amazing models
- The open-source AI community for creating incredible models
- All contributors who help improve this tool

## 📧 Contact

**Abdul Omira** - [@abdul_omira](https://twitter.com/abdul_omira)

Project Link: [https://github.com/abdul-omira/model-forge-cli](https://github.com/abdul-omira/model-forge-cli)

---

<p align="center">Made with ❤️ by Abdul Omira</p>
## Architecture

```
src/
  cli.ts                 Entry point - wires commander commands
  core/
    ConfigManager.ts     User config, defaults, model paths
    ModelManager.ts      Download, list, and remove local models
    ModelRegistry.ts     Registry of supported formats (GGUF, ONNX, HF)
    ModelServer.ts       Local HTTP server for serving models
  utils/Logger.ts        Consistent CLI logging
  types/index.ts         Shared TypeScript types
```