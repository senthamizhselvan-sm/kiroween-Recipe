import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function analyzeNutrition(ingredients) {
  const prompt = `Analyze detailed nutrition for these ingredients:
${ingredients.map(ing => `${ing.amount} ${ing.unit} ${ing.name}`).join('\n')}

Provide:
1. Per-ingredient breakdown (calories, protein, carbs, fat)
2. Total nutrition
3. Macro ratios
4. Health score (1-100)
5. Rarity score for each ingredient (1-5)

Return as structured JSON.`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4-turbo-preview",
    messages: [
      { 
        role: "system", 
        content: "You are a nutrition expert providing accurate nutritional analysis." 
      },
      { role: "user", content: prompt }
    ],
    response_format: { type: "json_object" },
    temperature: 0.3
  });

  return JSON.parse(completion.choices[0].message.content);
}

export function calculateHealthScore(nutrition) {
  const { protein, carbs, fat, fiber, sugar, sodium } = nutrition;
  
  let score = 50; // Base score
  
  // Protein bonus
  if (protein > 20) score += 15;
  else if (protein > 10) score += 10;
  
  // Fiber bonus
  if (fiber > 10) score += 15;
  else if (fiber > 5) score += 10;
  
  // Sugar penalty
  if (sugar > 30) score -= 15;
  else if (sugar > 15) score -= 10;
  
  // Sodium penalty
  if (sodium > 2000) score -= 15;
  else if (sodium > 1000) score -= 10;
  
  // Fat balance
  if (fat > 50) score -= 10;
  
  return Math.max(0, Math.min(100, score));
}
