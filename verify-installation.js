#!/usr/bin/env node

/**
 * Crypto-Recipe Lab - Installation Verification Script
 * Run this to verify all files are in place
 */

const fs = require('fs');
const path = require('path');

const REQUIRED_FILES = [
  // Root files
  'README.md',
  'QUICKSTART.md',
  'DEPLOYMENT.md',
  'ARCHITECTURE.md',
  'TESTING.md',
  'VISUAL_GUIDE.md',
  'PROJECT_COMPLETE.md',
  'FILE_STRUCTURE.md',
  'package.json',
  '.gitignore',
  
  // Contracts
  'contracts/IngredientNFT.sol',
  'contracts/RecipeNFT.sol',
  'contracts/PantryRegistry.sol',
  'contracts/hardhat.config.js',
  'contracts/package.json',
  'contracts/scripts/deploy.js',
  'contracts/.env.example',
  
  // Backend
  'backend/server.js',
  'backend/package.json',
  'backend/.env.example',
  'backend/api/generate.js',
  'backend/api/nutrition.js',
  'backend/api/mint.js',
  'backend/api/pantry.js',
  'backend/agents/recipeAgent.js',
  'backend/agents/nutritionAgent.js',
  'backend/agents/nftAgent.js',
  
  // Frontend
  'frontend/index.html',
  'frontend/vite.config.js',
  'frontend/tailwind.config.js',
  'frontend/postcss.config.js',
  'frontend/package.json',
  'frontend/.env.example',
  'frontend/src/main.jsx',
  'frontend/src/App.jsx',
  'frontend/src/index.css',
  
  // Frontend Pages
  'frontend/src/pages/Home.jsx',
  'frontend/src/pages/Generate.jsx',
  'frontend/src/pages/RecipeResult.jsx',
  'frontend/src/pages/Pantry.jsx',
  'frontend/src/pages/NFTViewer.jsx',
  
  // Frontend Components
  'frontend/src/components/Navbar.jsx',
  'frontend/src/components/HoloButton.jsx',
  'frontend/src/components/HoloCard.jsx',
  'frontend/src/components/NFTOrb.jsx',
  'frontend/src/components/LoadingReactor.jsx',
  
  // Frontend Context & Hooks
  'frontend/src/context/WalletContext.jsx',
  'frontend/src/hooks/useContract.js',
  
  // Frontend Utils
  'frontend/src/utils/contracts.js',
  'frontend/src/utils/api.js',
  
  // Steering Docs
  'steering-docs/recipe-generator.md',
  'steering-docs/nutrition-agent.md',
  'steering-docs/nft-agent.md',
  
  // Specs
  'specs/project-overview.md',
  'specs/design-system.md',
  'specs/feature-roadmap.md',
  
  // Kiro
  '.kiro/steering/project-context.md',
  '.kiro/hooks/recipe-generation.json',
  '.kiro/hooks/nft-minting.json',
];

console.log('🔍 Verifying Crypto-Recipe Lab installation...\n');

let allPresent = true;
let missingFiles = [];

REQUIRED_FILES.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - MISSING`);
    allPresent = false;
    missingFiles.push(file);
  }
});

console.log('\n' + '='.repeat(60));

if (allPresent) {
  console.log('✅ All files present! Installation verified.');
  console.log('\n📊 Summary:');
  console.log(`   Total files checked: ${REQUIRED_FILES.length}`);
  console.log(`   Files present: ${REQUIRED_FILES.length}`);
  console.log(`   Files missing: 0`);
  console.log('\n🚀 Ready to start! Run: npm run install-all');
  process.exit(0);
} else {
  console.log('❌ Installation incomplete!');
  console.log('\n📊 Summary:');
  console.log(`   Total files checked: ${REQUIRED_FILES.length}`);
  console.log(`   Files present: ${REQUIRED_FILES.length - missingFiles.length}`);
  console.log(`   Files missing: ${missingFiles.length}`);
  console.log('\n❌ Missing files:');
  missingFiles.forEach(file => console.log(`   - ${file}`));
  process.exit(1);
}
