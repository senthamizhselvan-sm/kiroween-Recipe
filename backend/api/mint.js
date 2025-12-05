import express from 'express';
import { create } from 'kubo-rpc-client';

const router = express.Router();

// IPFS client setup (optional)
const ipfsClient = (process.env.IPFS_PROJECT_ID && process.env.IPFS_PROJECT_SECRET) 
  ? create({
      host: 'ipfs.infura.io',
      port: 5001,
      protocol: 'https',
      headers: {
        authorization: `Basic ${Buffer.from(
          `${process.env.IPFS_PROJECT_ID}:${process.env.IPFS_PROJECT_SECRET}`
        ).toString('base64')}`
      }
    })
  : null;

// Upload to IPFS or generate mock hash
async function uploadToIPFS(data) {
  if (!ipfsClient) {
    // Generate mock IPFS hash for testing
    const mockHash = 'Qm' + Buffer.from(JSON.stringify(data)).toString('base64').substring(0, 44);
    console.log('⚠️  Using mock IPFS hash (IPFS not configured)');
    return mockHash;
  }
  
  try {
    const result = await ipfsClient.add(JSON.stringify(data));
    return result.path;
  } catch (error) {
    console.error('IPFS upload error:', error);
    // Fallback to mock hash
    const mockHash = 'Qm' + Buffer.from(JSON.stringify(data)).toString('base64').substring(0, 44);
    console.log('⚠️  IPFS failed, using mock hash');
    return mockHash;
  }
}

// Mint ingredient NFTs
router.post('/ingredients', async (req, res) => {
  try {
    const { ingredients, nutrition } = req.body;

    const metadataArray = [];

    for (let i = 0; i < ingredients.length; i++) {
      const ingredient = ingredients[i];
      const nutritionData = nutrition.ingredientNutrition[i];

      const metadata = {
        name: ingredient.name,
        description: `${ingredient.amount} ${ingredient.unit} of ${ingredient.name}`,
        image: `https://api.dicebear.com/7.x/shapes/svg?seed=${ingredient.name}`,
        attributes: [
          { trait_type: "Category", value: ingredient.category },
          { trait_type: "Amount", value: ingredient.amount },
          { trait_type: "Unit", value: ingredient.unit },
          { trait_type: "Calories", value: nutritionData.calories },
          { trait_type: "Protein", value: nutritionData.protein },
          { trait_type: "Carbs", value: nutritionData.carbs },
          { trait_type: "Fat", value: nutritionData.fat },
          { trait_type: "Rarity", value: nutritionData.rarity }
        ]
      };

      const ipfsHash = await uploadToIPFS(metadata);
      metadataArray.push({
        ...ingredient,
        ...nutritionData,
        ipfsHash,
        metadata
      });
    }

    res.json({
      success: true,
      ingredients: metadataArray,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Ingredient minting error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Mint recipe NFT
router.post('/recipe', async (req, res) => {
  try {
    const { recipe, nutrition, ingredientTokenIds } = req.body;

    const metadata = {
      name: recipe.title,
      description: `A delicious ${recipe.cuisine} recipe serving ${recipe.servings} people`,
      image: `https://api.dicebear.com/7.x/shapes/svg?seed=${recipe.title}`,
      attributes: [
        { trait_type: "Cuisine", value: recipe.cuisine },
        { trait_type: "Servings", value: recipe.servings },
        { trait_type: "Prep Time", value: `${recipe.prepTime} min` },
        { trait_type: "Cook Time", value: `${recipe.cookTime} min` },
        { trait_type: "Difficulty", value: recipe.difficulty },
        { trait_type: "Total Calories", value: nutrition.totalNutrition.calories },
        { trait_type: "Protein", value: `${nutrition.totalNutrition.protein}g` },
        { trait_type: "Carbs", value: `${nutrition.totalNutrition.carbs}g` },
        { trait_type: "Fat", value: `${nutrition.totalNutrition.fat}g` },
        { trait_type: "Health Score", value: nutrition.healthScore }
      ],
      properties: {
        ingredients: recipe.ingredients,
        instructions: recipe.instructions,
        ingredientTokenIds,
        tags: recipe.tags
      }
    };

    const ipfsHash = await uploadToIPFS(metadata);

    res.json({
      success: true,
      ipfsHash,
      metadata,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Recipe minting error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

export default router;
