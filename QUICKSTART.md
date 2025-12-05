# ⚡ Quick Start Guide - Crypto-Recipe Lab

Get up and running in 5 minutes!

## Prerequisites

- Node.js 18+ ([Download](https://nodejs.org/))
- MetaMask browser extension ([Install](https://metamask.io/))
- Git

## 1. Clone & Install (2 minutes)

```bash
# Clone the repository
git clone <your-repo-url>
cd crypto-recipe-lab

# Install all dependencies
npm run install-all
```

## 2. Configure Environment (1 minute)

### Get OpenAI API Key
1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Create account / Sign in
3. Generate API key

### Setup Backend
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```env
OPENAI_API_KEY=sk-your-key-here
PORT=3001
```

### Setup Frontend
```bash
cd frontend
cp .env.example .env
```

Keep default values for local development.

## 3. Deploy Contracts (1 minute)

```bash
# Terminal 1 - Start local blockchain
cd contracts
npx hardhat node
```

Keep this terminal running!

```bash
# Terminal 2 - Deploy contracts
cd contracts
npx hardhat run scripts/deploy.js --network localhost
```

Copy the contract addresses from output.

## 4. Update Frontend Config (30 seconds)

Edit `frontend/.env` with deployed addresses:
```env
VITE_INGREDIENT_NFT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
VITE_RECIPE_NFT_ADDRESS=0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
VITE_PANTRY_REGISTRY_ADDRESS=0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0
```

## 5. Start Application (30 seconds)

```bash
# From root directory
npm run dev
```

This starts both backend and frontend!

## 6. Configure MetaMask (1 minute)

1. Open MetaMask
2. Click network dropdown → "Add Network"
3. Add custom network:
   - **Network Name**: Hardhat Local
   - **RPC URL**: http://127.0.0.1:8545
   - **Chain ID**: 1337
   - **Currency Symbol**: ETH

4. Import test account:
   - Copy private key from Hardhat node terminal
   - MetaMask → Import Account → Paste key

## 7. Use the App! 🎉

1. Open http://localhost:3000
2. Click "Connect Wallet"
3. Approve MetaMask connection
4. Click "Generate" in navbar
5. Enter ingredients: `chicken, tomatoes, garlic, olive oil`
6. Select preferences (optional)
7. Click "Generate Recipe"
8. Wait for AI magic ✨
9. View your recipe!
10. Click "Mint Recipe NFT"
11. Approve transaction in MetaMask
12. Check your Cyber-Pantry!

## Troubleshooting

### "Cannot connect to backend"
- Ensure backend is running on port 3001
- Check `backend/.env` has correct PORT

### "Contract not deployed"
- Verify Hardhat node is running
- Re-run deployment script
- Update contract addresses in `frontend/.env`

### "MetaMask transaction failed"
- Ensure you're on Hardhat Local network (Chain ID 1337)
- Check you have test ETH
- Try resetting MetaMask account (Settings → Advanced → Reset Account)

### "OpenAI API error"
- Verify API key is correct
- Check you have credits in OpenAI account
- Ensure no extra spaces in `.env` file

## What's Next?

- Read [ARCHITECTURE.md](./ARCHITECTURE.md) to understand the system
- Check [DEPLOYMENT.md](./DEPLOYMENT.md) for production deployment
- Review [TESTING.md](./TESTING.md) for testing guide
- Explore [specs/](./specs/) for detailed documentation

## Common Commands

```bash
# Start everything
npm run dev

# Start backend only
cd backend && npm run dev

# Start frontend only
cd frontend && npm run dev

# Compile contracts
cd contracts && npx hardhat compile

# Run tests
cd contracts && npx hardhat test

# Deploy to testnet
cd contracts && npx hardhat run scripts/deploy.js --network sepolia
```

## Need Help?

- Check documentation in `/specs` and `/steering-docs`
- Review contract code in `/contracts`
- Inspect API routes in `/backend/api`
- Examine components in `/frontend/src`

## Demo Credentials

For testing, use these sample inputs:

**Ingredients:**
- `chicken breast, tomatoes, garlic, olive oil, basil`
- `salmon, lemon, dill, butter, asparagus`
- `tofu, soy sauce, ginger, sesame oil, broccoli`

**Dietary Preferences:**
- Vegetarian, Gluten-Free
- Keto, High-Protein
- Vegan, Low-Carb

**Cuisines:**
- Italian, Mexican, Thai, Japanese, Indian

Enjoy building with Crypto-Recipe Lab! 🧪👨‍🍳🔗
