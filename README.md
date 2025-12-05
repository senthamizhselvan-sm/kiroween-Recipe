# 🧪 Crypto-Recipe Lab

> **A futuristic cyberpunk web3 application where blockchain meets culinary arts**

Generate AI-powered recipes, mint ingredients as NFTs, and build your Cyber-Pantry in a stunning neon-lit interface.

[![Built with Kiro](https://img.shields.io/badge/Built%20with-Kiro-blueviolet)](https://kiro.ai)
[![Solidity](https://img.shields.io/badge/Solidity-0.8.20-blue)](https://soliditylang.org/)
[![React](https://img.shields.io/badge/React-18-61dafb)](https://reactjs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## ✨ Features

🤖 **AI-Powered Recipe Generation** - OpenAI GPT-4 creates personalized recipes  
📊 **Nutrition Analysis** - Detailed macro and micronutrient breakdown  
💎 **Ingredient NFTs** - ERC-1155 multi-tokens with rarity system  
🎨 **Recipe NFTs** - ERC-721 unique tokens for each creation  
🗄️ **Cyber-Pantry** - Manage your NFT ingredient inventory  
🌀 **3D Hologram Viewer** - Rotating NFT display with effects  
🎮 **Cyberpunk UI** - Neon aesthetics with smooth animations  
📱 **Fully Responsive** - Works on mobile, tablet, and desktop

## 🎯 Quick Start

### Prerequisites
- Node.js 18+
- MetaMask wallet
- Hardhat

### Installation

```bash
# Install dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..

# Install backend dependencies
cd backend
npm install
cd ..
```

### Deploy Smart Contracts

```bash
cd contracts
npx hardhat compile
npx hardhat run scripts/deploy.js --network localhost
```

### Run Backend

```bash
cd backend
npm run dev
```

### Run Frontend

```bash
cd frontend
npm run dev
```

## 📁 Project Structure

```
crypto-recipe-lab/
├── contracts/          # Smart contracts
├── frontend/          # React + Vite frontend
├── backend/           # Express API + AI agents
├── steering-docs/     # Kiro steering documentation
└── specs/            # Feature specifications
```

## 🎮 Usage

1. Connect your MetaMask wallet
2. Enter dietary preferences and ingredients
3. Generate AI recipe
4. View nutrition analysis
5. Mint ingredient NFTs
6. Mint recipe NFT
7. View in hologram viewer
8. Manage your Cyber-Pantry

## 🛠️ Tech Stack

- **Frontend**: React, Vite, Tailwind, Framer Motion, Ethers.js
- **Backend**: Node.js, Express, OpenAI
- **Blockchain**: Solidity, Hardhat, Ethers
- **Storage**: IPFS
- **AI**: OpenAI GPT-4

## 📜 License

MIT


## 📸 Screenshots

### Home Page
Cyberpunk landing page with floating ingredient orbs and neon gradients.

### Recipe Generation
AI-powered interface with dietary preferences and real-time loading animations.

### Recipe Result
Holographic recipe cards with nutrition charts and ingredient NFT orbs.

### Cyber-Pantry
Grid inventory system with rarity filters and glowing NFT cards.

### NFT Viewer
3D rotating hologram display with attribute breakdown.

## 🎨 Design System

- **Colors**: Neon pink (#ff006e), Cyber blue (#00f5ff), Purple (#8338ec)
- **Effects**: Glassmorphism, glow effects, floating animations
- **Typography**: Modern sans-serif with neon text shadows
- **Components**: HoloButton, HoloCard, NFTOrb, LoadingReactor

See [VISUAL_GUIDE.md](./VISUAL_GUIDE.md) for complete design reference.

## 🏗️ Architecture

```
┌─────────────┐
│   Frontend  │ React + Vite + Tailwind
│   (Port 3000)│
└──────┬──────┘
       │
   ┌───┴────┐
   │        │
   ▼        ▼
┌────────┐ ┌──────────┐
│Backend │ │Blockchain│
│API     │ │Ethereum  │
│(3001)  │ │Contracts │
└────────┘ └──────────┘
```

See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed system design.

## 📦 What's Included

### Smart Contracts (3 files)
- `IngredientNFT.sol` - ERC-1155 for ingredients
- `RecipeNFT.sol` - ERC-721 for recipes
- `PantryRegistry.sol` - Inventory management

### Backend API (8 files)
- Recipe generation endpoint
- Nutrition analysis endpoint
- NFT metadata preparation
- IPFS integration
- AI agents for processing

### Frontend (20+ files)
- 5 pages (Home, Generate, Result, Pantry, Viewer)
- 5 reusable components
- Wallet integration
- Contract interactions
- Cyberpunk styling

### Documentation (11 files)
- Setup guides
- Architecture docs
- Testing strategy
- Design system
- Feature roadmap

**Total: 54+ files, 5,800+ lines of code**

## 🔧 Configuration

### Environment Variables

**Backend** (`backend/.env`):
```env
OPENAI_API_KEY=your_key_here
IPFS_PROJECT_ID=your_infura_id
IPFS_PROJECT_SECRET=your_infura_secret
PORT=3001
```

**Frontend** (`frontend/.env`):
```env
VITE_API_URL=http://localhost:3001/api
VITE_INGREDIENT_NFT_ADDRESS=0x...
VITE_RECIPE_NFT_ADDRESS=0x...
VITE_PANTRY_REGISTRY_ADDRESS=0x...
```

**Contracts** (`contracts/.env`):
```env
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_KEY
PRIVATE_KEY=your_wallet_private_key
```

## 🧪 Testing

```bash
# Smart contract tests
cd contracts
npx hardhat test
npx hardhat coverage

# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

See [TESTING.md](./TESTING.md) for comprehensive testing guide.

## 🚢 Deployment

### Testnet (Sepolia)
```bash
cd contracts
npx hardhat run scripts/deploy.js --network sepolia
```

### Production
- **Backend**: Deploy to Railway, Render, or Heroku
- **Frontend**: Deploy to Vercel or Netlify
- **Contracts**: Deploy to Ethereum mainnet (after audit!)

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete deployment guide.

## 📚 Documentation

| File | Description |
|------|-------------|
| [START_HERE.txt](./START_HERE.txt) | Quick reference guide |
| [QUICKSTART.md](./QUICKSTART.md) | 5-minute setup |
| [DEPLOYMENT.md](./DEPLOYMENT.md) | Production deployment |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | System design |
| [TESTING.md](./TESTING.md) | Testing strategy |
| [VISUAL_GUIDE.md](./VISUAL_GUIDE.md) | Design reference |
| [FILE_STRUCTURE.md](./FILE_STRUCTURE.md) | Complete file tree |
| [PROJECT_COMPLETE.md](./PROJECT_COMPLETE.md) | Build summary |

## 🎓 Learning Resources

### For Developers
- Smart contract code in `/contracts`
- API endpoints in `/backend/api`
- React components in `/frontend/src`
- AI agents in `/backend/agents`

### For Designers
- Design system in `specs/design-system.md`
- Visual guide in `VISUAL_GUIDE.md`
- Component examples in `/frontend/src/components`

### For Product Managers
- Feature roadmap in `specs/feature-roadmap.md`
- Project overview in `specs/project-overview.md`

## 🤝 Contributing

This is a hackathon project built in ONE RUN. Feel free to:
- Fork and extend
- Add new features
- Improve the design
- Fix bugs
- Add tests

## 🔐 Security

- Smart contracts use OpenZeppelin standards
- Access control implemented (Ownable)
- Input validation on all endpoints
- Environment variables for secrets
- CORS configuration

⚠️ **Note**: Audit smart contracts before mainnet deployment!

## 🗺️ Roadmap

### Phase 1: MVP ✅
- AI recipe generation
- NFT minting
- Cyber-Pantry
- Cyberpunk UI

### Phase 2: Enhanced 🚧
- Recipe marketplace
- Social features
- Mobile app
- Layer 2 integration

See [specs/feature-roadmap.md](./specs/feature-roadmap.md) for full roadmap.

## 💡 Use Cases

1. **Home Cooks** - Generate recipes from available ingredients
2. **NFT Collectors** - Collect rare ingredient NFTs
3. **Health Enthusiasts** - Track nutrition with blockchain
4. **Chefs** - Create and mint signature recipes
5. **Gamers** - Complete cooking challenges and earn rewards

## 🏆 Built With

- [React](https://reactjs.org/) - UI framework
- [Vite](https://vitejs.dev/) - Build tool
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Framer Motion](https://www.framer.com/motion/) - Animations
- [Ethers.js](https://docs.ethers.org/) - Blockchain interaction
- [OpenAI](https://openai.com/) - AI recipe generation
- [Hardhat](https://hardhat.org/) - Smart contract development
- [OpenZeppelin](https://openzeppelin.com/) - Contract standards
- [IPFS](https://ipfs.tech/) - Decentralized storage

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Built with [Kiro AI](https://kiro.ai) in ONE RUN
- OpenZeppelin for secure contract standards
- OpenAI for GPT-4 API
- The Ethereum community

## 📞 Support

- 📖 Read the documentation
- 🐛 Report issues on GitHub
- 💬 Join the community
- 🌟 Star the repo if you like it!

---

**Ready to cook with blockchain? 🧪👨‍🍳🔗**

Start with [QUICKSTART.md](./QUICKSTART.md) or [START_HERE.txt](./START_HERE.txt)
