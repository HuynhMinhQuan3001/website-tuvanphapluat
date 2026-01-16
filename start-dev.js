const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting LawMarriage Development Server...\n');

// Start Backend Server
console.log('📡 Starting Backend Server...');
const backend = spawn('node', ['backend/server.js'], {
  stdio: 'inherit',
  cwd: __dirname,
  env: { ...process.env }
});

backend.on('error', (error) => {
  console.error('❌ Backend server error:', error);
  process.exit(1);
});

backend.on('close', (code) => {
  console.log(`Backend server exited with code ${code}`);
  process.exit(code);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🔄 Shutting down servers...');
  backend.kill('SIGINT');
});

process.on('SIGTERM', () => {
  console.log('\n🔄 Shutting down servers...');
  backend.kill('SIGTERM');
});