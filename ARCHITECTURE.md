# 🏗️ Architecture - Crypto-Recipe Lab

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                       │
│  (React + Vite + Tailwind + Framer Motion + Ethers.js)     │
└────────────────────┬────────────────────────────────────────┘
                     │
        ┌────────────┴────────────┐
        │                         │
        ▼                         ▼
┌──────────────┐          ┌──────────────┐
│   Backend    │          │  Blockchain  │
│   API        │          │  (Ethereum)  │
│              │          │              │
│ - Express    │          │ - Contracts  │
│ - OpenAI     │          │ - NFTs       │
│ - IPFS       │          │ - Registry   │
└──────────────┘          └──────────────┘
```

## Component Architecture

### Frontend Layer

```
src/
├── pages/              # Route components
│   ├── Home.jsx       # Landing page
│   ├── Generate.jsx   # Recipe generation
│   ├── RecipeResult.jsx
│   ├── Pantry.jsx     # NFT inventory
│   └── NFTViewer.jsx  # 3D NFT display
│
├── components/         # Reusable UI
│   ├── Navbar.jsx
│   ├── HoloButton.jsx
│   ├── HoloCard.jsx
│   ├── NFTOrb.jsx
│   └── LoadingReactor.jsx
│
├── context/           # State management
│   └── WalletContext.jsx
│
├── hooks/             # Custom hooks
│   └── useContract.js
│
└── utils/             # Helpers
    ├── contracts.js   # Contract ABIs
    └── api.js         # API client
```

### Backend Layer

```
backend/
├── server.js          # Express app
├── api/               # Route handlers
│   ├── generate.js    # Recipe generation
│   ├── nutrition.js   # Nutrition analysis
│   ├── mint.js        # NFT metadata
│   └── pantry.js      # Pantry queries
│
└── agents/            # AI agents
    ├── recipeAgent.js
    ├── nutritionAgent.js
    └── nftAgent.js
```

### Smart Contract Layer

```
contracts/
├── IngredientNFT.sol     # ERC-1155
├── RecipeNFT.sol         # ERC-721
├── PantryRegistry.sol    # Inventory
└── scripts/
    └── deploy.js
```

## Data Flow

### Recipe Generation Flow

```
1. User Input
   ↓
2. Frontend validates & sends to Backend
   ↓
3. Backend calls OpenAI API
   ↓
4. AI generates recipe JSON
   ↓
5. Backend analyzes nutrition
   ↓
6. Frontend displays results
   ↓
7. User clicks "Mint NFT"
   ↓
8. Backend uploads metadata to IPFS
   ↓
9. Frontend calls smart contract
   ↓
10. NFTs minted on blockchain
```

### NFT Minting Flow

```
┌──────────────┐
│   Recipe     │
│   Generated  │
└──────┬───────┘
       │
       ▼
┌──────────────────┐
│  Prepare         │
│  Metadata        │
│  (Backend)       │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│  Upload to       │
│  IPFS            │
│  (Get Hash)      │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│  Call Smart      │
│  Contract        │
│  (Frontend)      │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│  Mint NFT        │
│  (Blockchain)    │
└──────────────────┘
```

## State Management

### Wallet Context
- Connected account address
- Provider instance
- Signer instance
- Connection status

### Session Storage
- Current recipe data
- Nutrition analysis
- Mint preparation data

### Blockchain State
- Ingredient NFT balances
- Recipe NFT ownership
- Pantry registry entries

## API Endpoints

### POST /api/generate
**Request:**
```json
{
  "ingredients": ["chicken", "tomatoes"],
  "dietaryPreferences": ["gluten-free"],
  "cuisine": "Italian",
  "servings": 4
}
```

**Response:**
```json
{
  "success": true,
  "recipe": { ... },
  "timestamp": "2024-01-01T00:00:00Z"
}
```

### POST /api/nutrition
**Request:**
```json
{
  "ingredients": [
    { "name": "chicken", "amount": "200", "unit": "g" }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "nutrition": {
    "totalNutrition": { ... },
    "ingredientNutrition": [ ... ],
    "healthScore": 85
  }
}
```

### POST /api/mint/ingredients
**Request:**
```json
{
  "ingredients": [ ... ],
  "nutrition": { ... }
}
```

**Response:**
```json
{
  "success": true,
  "ingredients": [
    {
      "name": "chicken",
      "ipfsHash": "Qm...",
      "metadata": { ... }
    }
  ]
}
```

## Smart Contract Interactions

### Ingredient NFT (ERC-1155)

```javascript
// Mint single ingredient
await ingredientNFT.mintIngredient(
  userAddress,
  "Tomato",
  "vegetable",
  22, // calories
  1,  // protein
  5,  // carbs
  0,  // fat
  2,  // rarity
  "QmHash",
  5   // quantity
);

// Batch mint
await ingredientNFT.batchMintIngredients(
  userAddress,
  names,
  categories,
  caloriesArray,
  proteinArray,
  carbsArray,
  fatArray,
  rarityArray,
  ipfsHashes,
  amounts
);
```

### Recipe NFT (ERC-721)

```javascript
await recipeNFT.mintRecipe(
  userAddress,
  "Spicy Thai Curry",
  "Thai",
  [1, 2, 3], // ingredient token IDs
  "Step 1...",
  450, // total calories
  25,  // protein
  45,  // carbs
  15,  // fat
  4,   // servings
  15,  // prep time
  30,  // cook time
  "QmHash"
);
```

## Security Considerations

### Frontend
- Input validation
- XSS prevention
- CSRF protection
- Secure wallet connection

### Backend
- API rate limiting
- Input sanitization
- Environment variable protection
- CORS configuration

### Smart Contracts
- Access control (Ownable)
- Reentrancy protection
- Integer overflow checks (Solidity 0.8+)
- Gas optimization

## Performance Optimization

### Frontend
- Code splitting
- Lazy loading routes
- Image optimization
- Memoization of expensive computations

### Backend
- Response caching
- Connection pooling
- Async/await patterns
- Error handling

### Blockchain
- Batch operations
- Gas-efficient data structures
- Event indexing
- Off-chain metadata storage (IPFS)

## Scalability

### Horizontal Scaling
- Stateless backend API
- Load balancer ready
- Database replication (if added)

### Vertical Scaling
- Optimized contract code
- Efficient data structures
- Minimal on-chain storage

### Future Considerations
- Layer 2 integration (Polygon, Arbitrum)
- IPFS pinning service
- CDN for frontend assets
- Microservices architecture
