const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("🚀 Deploying Crypto-Recipe Lab contracts...");

  // Deploy IngredientNFT
  console.log("\n📦 Deploying IngredientNFT...");
  const IngredientNFT = await hre.ethers.getContractFactory("IngredientNFT");
  const ingredientNFT = await IngredientNFT.deploy();
  await ingredientNFT.waitForDeployment();
  const ingredientAddress = await ingredientNFT.getAddress();
  console.log("✅ IngredientNFT deployed to:", ingredientAddress);

  // Deploy RecipeNFT
  console.log("\n📦 Deploying RecipeNFT...");
  const RecipeNFT = await hre.ethers.getContractFactory("RecipeNFT");
  const recipeNFT = await RecipeNFT.deploy();
  await recipeNFT.waitForDeployment();
  const recipeAddress = await recipeNFT.getAddress();
  console.log("✅ RecipeNFT deployed to:", recipeAddress);

  // Deploy PantryRegistry
  console.log("\n📦 Deploying PantryRegistry...");
  const PantryRegistry = await hre.ethers.getContractFactory("PantryRegistry");
  const pantryRegistry = await PantryRegistry.deploy();
  await pantryRegistry.waitForDeployment();
  const pantryAddress = await pantryRegistry.getAddress();
  console.log("✅ PantryRegistry deployed to:", pantryAddress);

  // Save deployment addresses
  const deploymentInfo = {
    network: hre.network.name,
    ingredientNFT: ingredientAddress,
    recipeNFT: recipeAddress,
    pantryRegistry: pantryAddress,
    timestamp: new Date().toISOString()
  };

  const deploymentsDir = path.join(__dirname, "../deployments");
  if (!fs.existsSync(deploymentsDir)) {
    fs.mkdirSync(deploymentsDir, { recursive: true });
  }

  fs.writeFileSync(
    path.join(deploymentsDir, `${hre.network.name}.json`),
    JSON.stringify(deploymentInfo, null, 2)
  );

  console.log("\n✨ Deployment complete!");
  console.log("📄 Addresses saved to deployments/" + hre.network.name + ".json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
