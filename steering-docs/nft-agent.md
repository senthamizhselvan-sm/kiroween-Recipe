# NFT Metadata Agent

## Purpose
Generate NFT metadata for ingredients and recipes, prepare for IPFS upload and blockchain minting.

## Ingredient NFT Metadata

### Structure
```json
{
  "name": "Ingredient Name",
  "description": "Amount and description",
  "image": "ipfs://hash or URL",
  "attributes": [
    { "trait_type": "Category", "value": "vegetable" },
    { "trait_type": "Rarity", "value": 3 },
    { "trait_type": "Calories", "value": 50 },
    { "trait_type": "Protein", "value": 2 },
    { "trait_type": "Carbs", "value": 10 },
    { "trait_type": "Fat", "value": 0 }
  ],
  "properties": {
    "amount": "100",
    "unit": "grams",
    "timestamp": 1234567890
  }
}
```

### Token Standard
- ERC-1155 (Multi-token)
- Allows multiple quantities of same ingredient
- Efficient batch minting

## Recipe NFT Metadata

### Structure
```json
{
  "name": "Recipe Title",
  "description": "Cuisine and serving info",
  "image": "ipfs://hash",
  "attributes": [
    { "trait_type": "Cuisine", "value": "Italian" },
    { "trait_type": "Difficulty", "value": "Medium" },
    { "trait_type": "Servings", "value": 4 },
    { "trait_type": "Total Time", "value": 45 },
    { "trait_type": "Health Score", "value": 85 },
    { "trait_type": "Calories", "value": 450 }
  ],
  "properties": {
    "ingredients": [],
    "instructions": [],
    "ingredientTokenIds": [],
    "tags": []
  }
}
```

### Token Standard
- ERC-721 (Unique token)
- Each recipe is one-of-a-kind
- Contains references to ingredient NFTs

## IPFS Upload Process
1. Generate metadata JSON
2. Upload to IPFS via Infura/Pinata
3. Receive IPFS hash (CID)
4. Store hash on-chain
5. Full URI: `ipfs://{hash}`

## Image Generation
For demo purposes, use:
- DiceBear API for placeholder images
- Seed with ingredient/recipe name
- Cyberpunk color schemes

Production:
- AI-generated images (DALL-E, Midjourney)
- Custom illustrations
- Food photography

## Rarity Distribution
- Common (1): 50%
- Uncommon (2): 30%
- Rare (3): 15%
- Epic (4): 4%
- Legendary (5): 1%

## Metadata Validation
Before minting:
1. Validate JSON structure
2. Ensure all required fields present
3. Check attribute value types
4. Verify IPFS hash format
5. Confirm image accessibility
