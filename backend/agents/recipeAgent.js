import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function generateRecipe(preferences) {
  const { dietaryPreferences, ingredients, cuisine, servings } = preferences;

  const systemPrompt = `You are an expert chef AI specializing in creative recipe generation.
You must create recipes that are:
- Delicious and well-balanced
- Appropriate for the dietary restrictions
- Creative but practical
- Nutritionally sound`;

  const userPrompt = `Create a recipe with:
Dietary Preferences: ${dietaryPreferences.join(', ')}
Ingredients: ${ingredients.join(', ')}
Cuisine: ${cuisine}
Servings: ${servings}

Return structured JSON with title, ingredients (with amounts), instructions, prep/cook time, and tags.`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4-turbo-preview",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt }
    ],
    response_format: { type: "json_object" },
    temperature: 0.8
  });

  return JSON.parse(completion.choices[0].message.content);
}

export async function enhanceRecipe(recipe) {
  const prompt = `Enhance this recipe with creative plating suggestions and chef tips:
${JSON.stringify(recipe, null, 2)}

Add "plating" and "chefTips" fields to the JSON.`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4-turbo-preview",
    messages: [{ role: "user", content: prompt }],
    response_format: { type: "json_object" },
    temperature: 0.7
  });

  return JSON.parse(completion.choices[0].message.content);
}
