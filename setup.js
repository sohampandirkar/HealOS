const fs = require('fs');
const path = require('path');

console.log('🏥 HealOS Setup Wizard');
console.log('========================\n');

// Check if .env file exists
const envPath = path.join(__dirname, '.env');
const envExamplePath = path.join(__dirname, 'env.example');

if (!fs.existsSync(envPath)) {
  console.log('📝 Creating .env file from template...');
  
  if (fs.existsSync(envExamplePath)) {
    fs.copyFileSync(envExamplePath, envPath);
    console.log('✅ .env file created successfully');
    console.log('⚠️  Please edit .env file with your configuration before starting the server');
  } else {
    console.log('❌ env.example file not found');
    process.exit(1);
  }
} else {
  console.log('✅ .env file already exists');
}

// Check if uploads directory exists
const uploadsPath = path.join(__dirname, 'server', 'uploads');
if (!fs.existsSync(uploadsPath)) {
  console.log('📁 Creating uploads directory...');
  fs.mkdirSync(uploadsPath, { recursive: true });
  console.log('✅ Uploads directory created');
} else {
  console.log('✅ Uploads directory already exists');
}

// Check if node_modules exists
const nodeModulesPath = path.join(__dirname, 'node_modules');
if (!fs.existsSync(nodeModulesPath)) {
  console.log('\n📦 Installing dependencies...');
  console.log('Please run: npm install');
} else {
  console.log('✅ Dependencies already installed');
}

console.log('\n🚀 Setup Complete!');
console.log('\nNext steps:');
console.log('1. Edit .env file with your configuration');
console.log('2. Start MongoDB (local or cloud)');
console.log('3. Run: npm install (if not done already)');
console.log('4. Run: npm run dev (for development)');
console.log('5. Run: npm test (to test the API)');
console.log('\n📚 For more information, see README.md'); 