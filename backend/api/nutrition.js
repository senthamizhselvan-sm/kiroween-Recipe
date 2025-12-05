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

// Mock nutrition analyzer for testing without API key
function generateMockNutrition(ingredients) {
  const ingredientNutrition = ingredients.map((ing, i) => ({
    name: ing.name,
    calories: Math.floor(Math.random() * 150) + 50,
    protein: Math.floor(Math.random() * 20) + 2,
    carbs: Math.floor(Math.random() * 30) + 5,
    fat: Math.floor(Math.random() * 15) + 1,
    rarity: Math.floor(Math.random() * 3) + 2 // 2-4 rarity
  }));

  const totalNutrition = ingredientNutrition.reduce((acc, ing) => ({
    calories: acc.calories + ing.calories,
    protein: acc.protein + ing.protein,
    carbs: acc.carbs + ing.carbs,
    fat: acc.fat + ing.fat,
    fiber: acc.fiber + Math.floor(Math.random() * 5),
    sugar: acc.sugar + Math.floor(Math.random() * 10),
    sodium: acc.sodium + Math.floor(Math.random() * 300)
  }), { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sugar: 0, sodium: 0 });

  const totalMacros = totalNutrition.protein + totalNutrition.carbs + totalNutrition.fat;
  
  return {
    totalNutrition,
    ingredientNutrition,
    healthScore: Math.floor(Math.random() * 30) + 70, // 70-100
    macroRatio: {
      protein: Math.round((totalNutrition.protein / totalMacros) * 100),
      carbs: Math.round((totalNutrition.carbs / totalMacros) * 100),
      fat: Math.round((totalNutrition.fat / totalMacros) * 100)
    }
  };
}

router.post('/', async (req, res) => {
  try {
    const { ingredients } = req.body;
    
    // Get OpenAI client (lazy initialization)
    const openai = getOpenAIClient();
    
    // Use mock nutrition if API is not configured
    if (!openai) {
      console.log('⚠️  Using mock nutrition analyzer (No API key configured)');
      const nutrition = generateMockNutrition(ingredients);
      return res.json({
        success: true,
        nutrition,
        timestamp: new Date().toISOString(),
        mock: true
      });
    }
    
    console.log('✅ Using real AI nutrition:', process.env.GROQ_API_KEY ? 'Groq' : 'OpenAI');

    const prompt = `Analyze the nutritional content for these recipe ingredients:
${ingredients.map(ing => `- ${ing.amount} ${ing.unit} ${ing.name}`).join('\n')}

Return a JSON object with this structure:
{
  "totalNutrition": {
    "calories": number,
    "protein": number (grams),
    "carbs": number (grams),
    "fat": number (grams),
    "fiber": number (grams),
    "sugar": number (grams),
    "sodium": number (mg)
  },
  "ingredientNutrition": [
    {
      "name": "ingredient name",
      "calories": number,
      "protein": number,
      "carbs": number,
      "fat": number,
      "rarity": number (1-5, based on uniqueness/exotic nature)
    }
  ],
  "healthScore": number (1-100),
  "macroRatio": {
    "protein": number (percentage),
    "carbs": number (percentage),
    "fat": number (percentage)
  }
}`;

    // Use appropriate model based on API
    const model = process.env.GROQ_API_KEY ? "llama-3.1-8b-instant" : "gpt-4-turbo-preview";
    
    const completionParams = {
      model: model,
      messages: [
        { role: "system", content: "You are a nutrition expert that provides accurate nutritional analysis. You MUST respond with valid JSON only, no other text." },
        { role: "user", content: prompt + "\n\nIMPORTANT: Return ONLY valid JSON, nothing else." }
      ],
      temperature: 0.3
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
    
    const nutrition = JSON.parse(content);
    
    res.json({
      success: true,
      nutrition,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Nutrition analysis error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

export default router;
