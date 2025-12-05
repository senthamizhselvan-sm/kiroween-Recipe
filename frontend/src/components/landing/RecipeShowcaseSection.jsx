import { motion } from 'framer-motion';
import { useState } from 'react';
import { Clock, Users, Flame } from 'lucide-react';

export default function RecipeShowcaseSection() {
  const [activeRecipe, setActiveRecipe] = useState(0);

  const recipes = [
    {
      title: 'Spicy Thai Basil Chicken',
      cuisine: 'Thai',
      image: '🍛',
      prepTime: 15,
      cookTime: 20,
      servings: 4,
      difficulty: 'Medium',
      description: 'A vibrant and aromatic dish with fresh basil, chilies, and tender chicken',
      tags: ['Spicy', 'Asian', 'Quick'],
      color: 'from-red-500 to-orange-500'
    },
    {
      title: 'Mediterranean Quinoa Bowl',
      cuisine: 'Mediterranean',
      image: '🥗',
      prepTime: 10,
      cookTime: 15,
      servings: 2,
      difficulty: 'Easy',
      description: 'Healthy and colorful bowl with quinoa, vegetables, and feta cheese',
      tags: ['Healthy', 'Vegetarian', 'Fresh'],
      color: 'from-green-500 to-teal-500'
    },
    {
      title: 'Classic Italian Carbonara',
      cuisine: 'Italian',
      image: '🍝',
      prepTime: 10,
      cookTime: 15,
      servings: 4,
      difficulty: 'Medium',
      description: 'Creamy pasta with crispy pancetta, eggs, and parmesan',
      tags: ['Classic', 'Comfort', 'Italian'],
      color: 'from-yellow-500 to-amber-500'
    }
  ];

  const currentRecipe = recipes[activeRecipe];

  return (
    <section className="min-h-screen flex items-center py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 cyber-glow">
            AI-Generated Recipes
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            See what our AI chef can create for you
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Recipe display */}
          <motion.div
            key={activeRecipe}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="hologram-card p-8 relative overflow-hidden"
          >
            {/* Background gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${currentRecipe.color} opacity-10`} />

            {/* Recipe emoji */}
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="text-9xl text-center mb-6 relative z-10"
            >
              {currentRecipe.image}
            </motion.div>

            {/* Recipe info */}
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-2 neon-text">
                {currentRecipe.title}
              </h3>
              <p className="text-gray-400 mb-4">{currentRecipe.description}</p>

              {/* Meta info */}
              <div className="flex gap-4 mb-4 flex-wrap">
                <div className="flex items-center gap-2 glass-panel px-3 py-1">
                  <Clock className="w-4 h-4 text-cyber-pink" />
                  <span className="text-sm">{currentRecipe.prepTime + currentRecipe.cookTime} min</span>
                </div>
                <div className="flex items-center gap-2 glass-panel px-3 py-1">
                  <Users className="w-4 h-4 text-cyber-blue" />
                  <span className="text-sm">{currentRecipe.servings} servings</span>
                </div>
                <div className="flex items-center gap-2 glass-panel px-3 py-1">
                  <Flame className="w-4 h-4 text-cyber-purple" />
                  <span className="text-sm">{currentRecipe.difficulty}</span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex gap-2 flex-wrap">
                {currentRecipe.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-cyber-pink bg-opacity-20 rounded-full text-sm text-cyber-pink"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Recipe selector */}
          <div className="space-y-4">
            {recipes.map((recipe, i) => (
              <motion.button
                key={i}
                onClick={() => setActiveRecipe(i)}
                whileHover={{ scale: 1.02, x: 10 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full text-left p-6 rounded-lg border-2 transition-all ${
                  activeRecipe === i
                    ? 'border-cyber-pink bg-cyber-pink bg-opacity-10'
                    : 'border-gray-700 bg-cyber-dark bg-opacity-30 hover:border-cyber-blue'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="text-4xl">{recipe.image}</div>
                  <div className="flex-1">
                    <h4 className="font-bold text-lg mb-1">{recipe.title}</h4>
                    <p className="text-sm text-gray-400">{recipe.cuisine} • {recipe.difficulty}</p>
                  </div>
                  {activeRecipe === i && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-3 h-3 rounded-full bg-cyber-pink"
                    />
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-400 mb-4">Want to create your own?</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="cyber-button text-lg px-8 py-3"
          >
            Generate Your Recipe
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
