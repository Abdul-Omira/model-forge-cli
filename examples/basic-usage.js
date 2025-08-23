// Example: Basic usage of Model Forge CLI

const { exec } = require('child_process');

// Install a model
exec('model-forge install phi-2', (error, stdout, stderr) => {
  if (error) {
    console.error(`Error: ${error.message}`);
    return;
  }
  console.log(stdout);
});

// List installed models
exec('model-forge list --installed', (error, stdout, stderr) => {
  if (error) {
    console.error(`Error: ${error.message}`);
    return;
  }
  console.log('Installed models:', stdout);
});

// Start model server
exec('model-forge serve phi-2 --port 3000', (error, stdout, stderr) => {
  if (error) {
    console.error(`Error: ${error.message}`);
    return;
  }
  console.log('Server started:', stdout);
});