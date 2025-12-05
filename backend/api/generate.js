import express from 'express';
import OpenAI from 'openai';

const router = express.Router();

// Lazy initialization of OpenAI client
function getOpenAIClient() {
  const apiKey = process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY;
  const baseURL = process.env.GROQ_API_KEY ? 'https://api.groq.com/openai/v1' : undefined;
  
  if (!apiKey) return null;
  
  return new OpenAI({ 
    apiKey: apiKey,
    baseURL: baseURL
  });
}

// Mock recipe generator for testing without API key
function generateMockRecipe(ingredients, dietaryPreferences, cuisine, servings) {
  const ingredientList = Array.isArray(ingredients) ? ingredients : ingredients.split(',').map(i => i.trim());
  
  return {
    title: `Delicious ${cuisine || 'Fusion'} ${ingredientList[0] || 'Special'} Dish`,
    cuisine: cuisine || 'Fusion',
    servings: servings || 4,
    prepTime: 15,
    cookTime: 30,
    difficulty: 'medium',
    ingredients: ingredientList.map((ing, i) => ({
      name: ing,
      amount: i === 0 ? '200' : ['2', '3', '1', '100'][i % 4],
      unit: i === 0 ? 'g' : ['pieces', 'cloves', 'cup', 'ml'][i % 4],
      category: ['protein', 'vegetable', 'spice', 'other'][i % 4]
    })),
    instructions: [
      `Prepare all ingredients: ${ingredientList.slice(0, 3).join(', ')}`,
      'Heat oil in a large pan over medium heat',
      `Add ${ingredientList[0] || 'main ingredient'} and cook for 5-7 minutes`,
      `Add remaining ingredients and stir well`,
      'Season with salt and pepper to taste',
      'Cook for another 15-20 minutes until done',
      'Serve hot and enjoy!'
    ],
    tags: [...(dietaryPreferences || []), cuisine || 'fusion', 'homemade'],
    tips: 'Adjust seasoning to your taste. Can be stored in refrigerator for up to 3 days.'
  };
}

router.post('/', async (req, res) => {
  try {
    const { dietaryPreferences, ingredients, cuisine, servings } = req.body;
    
    // Get OpenAI client (lazy initialization)
    const openai = getOpenAIClient();
    
    // Use mock recipe if API is not configured
    if (!openai) {
      console.log('⚠️  Using mock recipe generator (No API key configured)');
      const recipe = generateMockRecipe(ingredients, dietaryPreferences, cuisine, servings);
      return res.json({
        success: true,
        recipe,
        timestamp: new Date().toISOString(),
        mock: true
      });
    }
    
    console.log('✅ Using real AI:', process.env.GROQ_API_KEY ? 'Groq' : 'OpenAI');

    const prompt = `You are a master chef AI. Generate a detailed recipe based on:
- Dietary Preferences: ${dietaryPreferences.join(', ')}
- Available Ingredients: ${ingredients.join(', ')}
- Cuisine Type: ${cuisine || 'Any'}
- Servings: ${servings || 4}

IMPORTANT: Return ONLY valid JSON. Use decimal numbers (0.5) NOT fractions (1/2).

Return a JSON object with this exact structure:
{
  "title": "Recipe Name",
  "cuisine": "Cuisine Type",
  "servings": 4,
  "prepTime": 15,
  "cookTime": 30,
  "ingredients": [
    {
      "name": "ingredient name",
      "amount": "2",
      "unit": "cups",
      "category": "protein"
    }
  ],
  "instructions": [
    "Step 1 description",
    "Step 2 description"
  ],
  "tags": ["tag1", "tag2"],
  "difficulty": "easy"
}

Rules:
- Use string values for "amount" field (e.g., "2", "0.5", "1.5")
- NO fractions like 1/2, use decimals like 0.5
- All fields are required
- Instructions must be clear and detailed`;

    // Use appropriate model based on API
    // Using llama-3.1-8b-instant (fast and available on free tier)
    const model = process.env.GROQ_API_KEY ? "llama-3.1-8b-instant" : "gpt-4-turbo-preview";
    
    const completionParams = {
      model: model,
      messages: [
        { role: "system", content: "You are a culinary expert that generates creative recipes. You MUST respond with valid JSON only, no other text." },
        { role: "user", content: prompt + "\n\nIMPORTANT: Return ONLY valid JSON, nothing else." }
      ],
      temperature: 0.8
    };
    
    // Only add response_format for OpenAI models
    if (!process.env.GROQ_API_KEY) {
      completionParams.response_format = { type: "json_object" };
    }
    
    const completion = await openai.chat.completions.create(completionParams);

    let content = completion.choices[0].message.content;
    
    // Extract JSON from markdown code blocks if present
    if (content.includes('```json')) {
      content = content.split('```json')[1].split('```')[0].trim();
    } else if (content.includes('```')) {
      content = content.split('```')[1].split('```')[0].trim();
    }
    
    // Clean up common JSON issues
    content = content
      .replace(/,(\s*[}\]])/g, '$1') // Remove trailing commas
      .replace(/:\s*(\d+)\/(\d+)/g, (match, num, denom) => `: ${num / denom}`) // Convert fractions to decimals
      .replace(/"\s*:\s*(\d+)\/(\d+)/g, (match, num, denom) => `": ${num / denom}`) // Handle quoted fractions
      .replace(/\n/g, ' ') // Remove newlines
      .replace(/\s+/g, ' ') // Normalize whitespace
      .trim();
    
    // Try to parse, if fails, use mock recipe
    let recipe;
    let usedMock = false;
    try {
      recipe = JSON.parse(content);
      console.log('✅ Successfully parsed AI recipe:', recipe.title);
    } catch (parseError) {
      console.error('❌ JSON parse error, using mock recipe:', parseError.message);
      console.log('Problematic content:', content.substring(0, 500));
      // Fallback to mock recipe
      recipe = generateMockRecipe(ingredients, dietaryPreferences, cuisine, servings);
      usedMock = true;
      console.log('⚠️  Serving mock recipe:', recipe.title);
    }
    
    res.json({
      success: true,
      recipe,
      timestamp: new Date().toISOString(),
      mock: usedMock
    });

  } catch (error) {
    console.error('Recipe generation error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

export default router;
