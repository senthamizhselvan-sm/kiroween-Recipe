import { ethers } from 'ethers';

// Contract ABIs (simplified for demo)
export const INGREDIENT_NFT_ABI = [
  "function mintIngredient(address to, string name, string category, uint256 calories, uint256 protein, uint256 carbs, uint256 fat, uint256 rarity, string ipfsHash, uint256 amount) returns (uint256)",
  "function getIngredient(uint256 tokenId) view returns (tuple(string name, string category, uint256 calories, uint256 protein, uint256 carbs, uint256 fat, uint256 rarity, string ipfsHash))",
  "function getUserIngredients(address user) view returns (uint256[])"
];

export const RECIPE_NFT_ABI = [
  "function mintRecipe(address to, string title, string cuisine, uint256[] ingredientTokenIds, string instructions, uint256 totalCalories, uint256 totalProtein, uint256 totalCarbs, uint256 totalFat, uint256 servings, uint256 prepTime, uint256 cookTime, string ipfsHash) returns (uint256)",
  "function getRecipe(uint256 tokenId) view returns (tuple(string title, string cuisine, uint256[] ingredientTokenIds, string instructions, uint256 totalCalories, uint256 totalProtein, uint256 totalCarbs, uint256 totalFat, uint256 servings, uint256 prepTime, uint256 cookTime, string ipfsHash, uint256 timestamp))",
  "function getUserRecipes(address user) view returns (uint256[])"
];

export const PANTRY_REGISTRY_ABI = [
  "function addToPantry(uint256 tokenId, uint256 quantity)",
  "function getUserPantryTokenIds(address user) view returns (uint256[])",
  "function getActivePantryItems(address user) view returns (tuple(uint256 ingredientTokenId, uint256 quantity, uint256 addedTimestamp, bool isActive)[])"
];

// Load contract addresses from deployment
export function getContractAddresses() {
  // In production, load from deployment files
  return {
    ingredientNFT: process.env.VITE_INGREDIENT_NFT_ADDRESS || '0x0000000000000000000000000000000000000000',
    recipeNFT: process.env.VITE_RECIPE_NFT_ADDRESS || '0x0000000000000000000000000000000000000000',
    pantryRegistry: process.env.VITE_PANTRY_REGISTRY_ADDRESS || '0x0000000000000000000000000000000000000000'
  };
}

export function getIngredientNFTContract(signerOrProvider) {
  const addresses = getContractAddresses();
  return new ethers.Contract(addresses.ingredientNFT, INGREDIENT_NFT_ABI, signerOrProvider);
}

export function getRecipeNFTContract(signerOrProvider) {
  const addresses = getContractAddresses();
  return new ethers.Contract(addresses.recipeNFT, RECIPE_NFT_ABI, signerOrProvider);
}

export function getPantryRegistryContract(signerOrProvider) {
  const addresses = getContractAddresses();
  return new ethers.Contract(addresses.pantryRegistry, PANTRY_REGISTRY_ABI, signerOrProvider);
}
