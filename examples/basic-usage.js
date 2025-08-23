// Example: Basic usage of AI Model Hub

const { exec } = require('child_process');

// Install a model
exec('ai-hub install phi-2', (error, stdout, stderr) => {
  if (error) {
    console.error(`Error: ${error.message}`);
    return;
  }
  console.log(stdout);
});

// List installed models
exec('ai-hub list --installed', (error, stdout, stderr) => {
  if (error) {
    console.error(`Error: ${error.message}`);
    return;
  }
  console.log('Installed models:', stdout);
});

// Start model server
exec('ai-hub serve phi-2 --port 3000', (error, stdout, stderr) => {
  if (error) {
    console.error(`Error: ${error.message}`);
    return;
  }
  console.log('Server started:', stdout);
});