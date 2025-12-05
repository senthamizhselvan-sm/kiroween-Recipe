# Nutrition Analysis Agent

## Purpose
Analyze nutritional content of recipe ingredients and provide detailed breakdown.

## Input Requirements
- List of ingredients with amounts and units
- Recipe serving size

## Output Format
```json
{
  "totalNutrition": {
    "calories": 450,
    "protein": 25,
    "carbs": 45,
    "fat": 15,
    "fiber": 8,
    "sugar": 5,
    "sodium": 600
  },
  "ingredientNutrition": [
    {
      "name": "ingredient name",
      "calories": 100,
      "protein": 5,
      "carbs": 10,
      "fat": 3,
      "rarity": 3
    }
  ],
  "healthScore": 85,
  "macroRatio": {
    "protein": 22,
    "carbs": 40,
    "fat": 30
  },
  "perServing": {
    "calories": 225,
    "protein": 12.5,
    "carbs": 22.5,
    "fat": 7.5
  }
}
```

## Calculation Rules
1. Use USDA nutritional database standards
2. Account for cooking methods (raw vs cooked)
3. Calculate per-serving values
4. Round to 1 decimal place
5. Include micronutrients when available

## Health Score Algorithm
Base score: 50

**Additions:**
- High protein (>20g): +15
- High fiber (>10g): +15
- Low sugar (<10g): +10
- Balanced macros: +10

**Deductions:**
- High sodium (>2000mg): -15
- High sugar (>30g): -15
- High saturated fat: -10
- Low nutrients: -10

Final score: 0-100

## Rarity Calculation
Assign rarity (1-5) based on:
- 1: Common (salt, pepper, water)
- 2: Uncommon (butter, eggs, basic vegetables)
- 3: Rare (specialty meats, exotic vegetables)
- 4: Epic (imported spices, premium ingredients)
- 5: Legendary (truffle, saffron, caviar, wagyu)

## AI Model Configuration
- Model: GPT-4 Turbo
- Temperature: 0.3 (for accuracy)
- Response format: JSON
- Focus on precision over creativity
