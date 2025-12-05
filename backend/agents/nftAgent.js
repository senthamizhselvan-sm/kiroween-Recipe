export function calculateRarity(ingredient) {
  const rarityMap = {
    // Common (1-2)
    'salt': 1, 'pepper': 1, 'water': 1, 'oil': 1, 'flour': 1,
    'sugar': 1, 'butter': 2, 'egg': 2, 'milk': 2, 'onion': 2,
    
    // Uncommon (3)
    'garlic': 3, 'tomato': 3, 'chicken': 3, 'beef': 3, 'rice': 3,
    
    // Rare (4)
    'truffle': 5, 'saffron': 5, 'caviar': 5, 'wagyu': 5, 'lobster': 5,
    'foie gras': 5, 'matsutake': 5, 'vanilla bean': 4, 'kobe beef': 5
  };
  
  const name = ingredient.name.toLowerCase();
  
  // Check for exact matches
  for (const [key, value] of Object.entries(rarityMap)) {
    if (name.includes(key)) {
      return value;
    }
  }
  
  // Default rarity based on category
  const categoryRarity = {
    'spice': 3,
    'protein': 3,
    'vegetable': 2,
    'grain': 2,
    'dairy': 2,
    'other': 2
  };
  
  return categoryRarity[ingredient.category] || 2;
}

export function generateNFTMetadata(item, type = 'ingredient') {
  const timestamp = Date.now();
  
  if (type === 'ingredient') {
    return {
      name: item.name,
      description: `${item.amount} ${item.unit} of ${item.name} - A culinary NFT ingredient`,
      image: generateIngredientImage(item.name),
      attributes: [
        { trait_type: "Category", value: item.category },
        { trait_type: "Rarity", value: item.rarity },
        { trait_type: "Calories", value: item.calories },
        { trait_type: "Protein", value: item.protein },
        { trait_type: "Carbs", value: item.carbs },
        { trait_type: "Fat", value: item.fat }
      ],
      properties: {
        amount: item.amount,
        unit: item.unit,
        timestamp
      }
    };
  } else {
    return {
      name: item.title,
      description: `${item.cuisine} recipe - ${item.servings} servings`,
      image: generateRecipeImage(item.title),
      attributes: [
        { trait_type: "Cuisine", value: item.cuisine },
        { trait_type: "Difficulty", value: item.difficulty },
        { trait_type: "Servings", value: item.servings },
        { trait_type: "Total Time", value: item.prepTime + item.cookTime }
      ],
      properties: {
        ingredients: item.ingredients,
        instructions: item.instructions,
        timestamp
      }
    };
  }
}

function generateIngredientImage(name) {
  return `https://api.dicebear.com/7.x/shapes/svg?seed=${encodeURIComponent(name)}&backgroundColor=b6e3f4,c0aede,d1d4f9`;
}

function generateRecipeImage(title) {
  return `https://api.dicebear.com/7.x/shapes/svg?seed=${encodeURIComponent(title)}&backgroundColor=ffdfbf,ffd5dc,c0aede`;
}
