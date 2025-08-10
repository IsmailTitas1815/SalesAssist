#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

// Create downloads directory if it doesn't exist
const downloadsDir = './downloads';
if (!fs.existsSync(downloadsDir)) {
  fs.mkdirSync(downloadsDir);
}

// Create a file to write archive data to
const output = fs.createWriteStream(path.join(downloadsDir, 'react-crm-system.zip'));
const archive = archiver('zip', {
  zlib: { level: 9 } // Sets the compression level
});

// Listen for all archive data to be written
output.on('close', function() {
  console.log('✅ Project archived successfully!');
  console.log(`📦 Archive size: ${archive.pointer()} bytes`);
  console.log(`📁 Download location: ${path.resolve(downloadsDir, 'react-crm-system.zip')}`);
});

// Good practice to catch warnings (ie stat failures and other non-blocking errors)
archive.on('warning', function(err) {
  if (err.code === 'ENOENT') {
    console.warn('Warning:', err);
  } else {
    throw err;
  }
});

// Good practice to catch this error explicitly
archive.on('error', function(err) {
  throw err;
});

// Pipe archive data to the file
archive.pipe(output);

// Add project files
console.log('📦 Creating React CRM System archive...');

// Root files
const rootFiles = [
  'package.json',
  'package-lock.json',
  'tsconfig.json',
  'tailwind.config.ts',
  'vite.config.ts',
  'postcss.config.js',
  'components.json',
  'drizzle.config.ts',
  'PROJECT_README.md',
  'replit.md'
];

rootFiles.forEach(file => {
  if (fs.existsSync(file)) {
    archive.file(file, { name: file });
    console.log(`✅ Added: ${file}`);
  }
});

// Client directory
if (fs.existsSync('client')) {
  archive.directory('client/', 'client/');
  console.log('✅ Added: client/ directory');
}

// Server directory  
if (fs.existsSync('server')) {
  archive.directory('server/', 'server/');
  console.log('✅ Added: server/ directory');
}

// Shared directory
if (fs.existsSync('shared')) {
  archive.directory('shared/', 'shared/');
  console.log('✅ Added: shared/ directory');
}

// Finalize the archive
archive.finalize();