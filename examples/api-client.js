// Example: Using the AI Model Hub API

const axios = require('axios');

const API_BASE = 'http://localhost:8080';

async function checkHealth() {
  try {
    const response = await axios.get(`${API_BASE}/health`);
    console.log('Server health:', response.data);
  } catch (error) {
    console.error('Health check failed:', error.message);
  }
}

async function listModels() {
  try {
    const response = await axios.get(`${API_BASE}/models`);
    console.log('Available models:', response.data);
  } catch (error) {
    console.error('Failed to list models:', error.message);
  }
}

async function predict(prompt) {
  try {
    const response = await axios.post(`${API_BASE}/predict`, {
      prompt: prompt,
      max_tokens: 100,
      temperature: 0.7
    });
    console.log('Prediction:', response.data);
  } catch (error) {
    console.error('Prediction failed:', error.message);
  }
}

async function generateStream(prompt) {
  try {
    const response = await axios.post(
      `${API_BASE}/generate`,
      { prompt: prompt, stream: true },
      { responseType: 'stream' }
    );

    response.data.on('data', (chunk) => {
      const lines = chunk.toString().split('\n');
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6);
          if (data !== '[DONE]') {
            const parsed = JSON.parse(data);
            process.stdout.write(parsed.token);
          }
        }
      }
    });

    response.data.on('end', () => {
      console.log('\n\nStream completed');
    });
  } catch (error) {
    console.error('Stream generation failed:', error.message);
  }
}

// Run examples
(async () => {
  await checkHealth();
  await listModels();
  await predict('Hello, how are you?');
  await generateStream('Tell me a short story');
})();