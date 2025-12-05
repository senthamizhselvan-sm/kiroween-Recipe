# Crypto-Recipe Lab - Project Specification

## Overview
A cyberpunk-themed web3 application that combines AI recipe generation with NFT technology, creating a unique culinary blockchain experience.

## Core Features

### 1. AI Recipe Generation
- User inputs dietary preferences and available ingredients
- OpenAI GPT-4 generates personalized recipes
- Real-time nutrition analysis
- Multiple cuisine options

### 2. NFT System
- **Ingredient NFTs (ERC-1155)**
  - Multi-token standard for fungible ingredients
  - Rarity system (1-5 scale)
  - Nutritional attributes
  - Batch minting capability

- **Recipe NFTs (ERC-721)**
  - Unique tokens for each recipe
  - Contains ingredient token references
  - Full recipe data on-chain
  - Holographic visualization

### 3. Cyber-Pantry
- Inventory management for ingredient NFTs
- Filter by category and rarity
- Visual grid display
- Real-time balance updates

### 4. UI/UX Design
- Cyberpunk aesthetic (neon pink, blue, purple)
- Glassmorphism effects
- Framer Motion animations
- 3D hologram NFT viewer
- Parallax scrolling
- Floating ingredient orbs

## Technical Architecture

### Frontend
- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Web3**: Ethers.js v6
- **Routing**: React Router v6
- **Charts**: Recharts

### Backend
- **Runtime**: Node.js
- **Framework**: Express
- **AI**: OpenAI GPT-4 API
- **Storage**: IPFS (Infura)

### Blockchain
- **Network**: Ethereum (Sepolia testnet)
- **Contracts**: Solidity 0.8.20
- **Framework**: Hardhat
- **Standards**: ERC-721, ERC-1155

## User Flow

1. **Connect Wallet**
   - MetaMask integration
   - Account display
   - Network validation

2. **Generate Recipe**
   - Input ingredients
   - Select dietary preferences
   - Choose cuisine type
   - Set servings

3. **View Results**
   - AI-generated recipe
   - Nutrition breakdown
   - Ingredient list
   - Step-by-step instructions

4. **Mint NFTs**
   - Batch mint ingredient NFTs
   - Mint recipe NFT
   - Upload metadata to IPFS
   - Blockchain transaction

5. **Manage Pantry**
   - View all ingredient NFTs
   - Filter and sort
   - Check quantities
   - View rarity

6. **NFT Viewer**
   - 3D hologram display
   - Rotating card effect
   - Attribute display
   - Contract details

## Smart Contract Functions

### IngredientNFT
```solidity
mintIngredient(address, string, string, uint256, uint256, uint256, uint256, uint256, string, uint256)
batchMintIngredients(...)
getIngredient(uint256)
getUserIngredients(address)
```

### RecipeNFT
```solidity
mintRecipe(address, string, string, uint256[], string, uint256, uint256, uint256, uint256, uint256, uint256, uint256, string)
getRecipe(uint256)
getUserRecipes(address)
```

### PantryRegistry
```solidity
addToPantry(uint256, uint256)
removeFromPantry(uint256)
useIngredient(uint256, uint256)
getActivePantryItems(address)
```

## API Endpoints

- `POST /api/generate` - Generate recipe
- `POST /api/nutrition` - Analyze nutrition
- `POST /api/mint/ingredients` - Prepare ingredient NFT metadata
- `POST /api/mint/recipe` - Prepare recipe NFT metadata
- `GET /api/pantry/:wallet` - Get user pantry

## Environment Variables

### Backend
```
OPENAI_API_KEY
IPFS_PROJECT_ID
IPFS_PROJECT_SECRET
PORT
```

### Frontend
```
VITE_API_URL
VITE_INGREDIENT_NFT_ADDRESS
VITE_RECIPE_NFT_ADDRESS
VITE_PANTRY_REGISTRY_ADDRESS
```

## Deployment Checklist

- [ ] Deploy smart contracts to testnet
- [ ] Verify contracts on Etherscan
- [ ] Configure IPFS gateway
- [ ] Set up OpenAI API
- [ ] Deploy backend to cloud
- [ ] Deploy frontend to Vercel/Netlify
- [ ] Update contract addresses
- [ ] Test end-to-end flow
- [ ] Monitor gas costs
- [ ] Set up analytics

## Future Enhancements

1. **Social Features**
   - Share recipes
   - Recipe marketplace
   - Community voting

2. **Gamification**
   - Achievement system
   - Recipe challenges
   - Leaderboards

3. **Advanced AI**
   - Image recognition for ingredients
   - Voice input
   - Meal planning

4. **Cross-chain**
   - Multi-chain support
   - Bridge functionality
   - Layer 2 integration

5. **Mobile App**
   - React Native version
   - WalletConnect integration
   - Push notifications
