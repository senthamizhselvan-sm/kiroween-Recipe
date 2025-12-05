import { useState } from 'react';
import { motion } from 'framer-motion';
import { soundManager } from '../../utils/sounds';
import HoloCard from '../HoloCard';

const cuisines = {
  Italian: ['🍅', '🧄', '🧀', '🍝'],
  Mexican: ['🌮', '🌶️', '🥑', '🌽'],
  Japanese: ['🍣', '🍱', '🍜', '🥢'],
  Indian: ['🍛', '🫓', '🌶️', '🧅']
};

export default function IngredientMatchGame() {
  const [score, setScore] = useState(0);
  const [draggedItem, setDraggedItem] = useState(null);
  const [matched, setMatched] = useState([]);
  const [gameOver, setGameOver] = useState(false);

  // Shuffle ingredients
  const allIngredients = Object.values(cuisines).flat();
  const [ingredients] = useState(() => 
    [...allIngredients].sort(() => Math.random() - 0.5).slice(0, 8)
  );

  const handleDragStart = (ingredient) => {
    setDraggedItem(ingredient);
    soundManager.toggle();
  };

  const handleDrop = (cuisine) => {
    if (!draggedItem) return;

    const isCorrect = cuisines[cuisine].includes(draggedItem);
    
    if (isCorrect && !matched.includes(draggedItem)) {
      setScore(prev => prev + 10);
      setMatched(prev => [...prev, draggedItem]);
      soundManager.success();
      
      if (matched.length + 1 === ingredients.length) {
        setGameOver(true);
      }
    } else {
      soundManager.error();
    }
    
    setDraggedItem(null);
  };

  const handleReset = () => {
    setScore(0);
    setMatched([]);
    setGameOver(false);
    soundManager.click();
  };

  return (
    <HoloCard className="max-w-4xl mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold mb-2 cyber-glow">
          Ingredient Match Quest
        </h2>
        <p className="text-gray-400 mb-4">
          Drag ingredients to their correct cuisine!
        </p>
        <div className="text-2xl font-bold text-cyber-pink">
          Score: {score}
        </div>
      </div>

      {gameOver ? (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-center py-12"
        >
          <div className="text-6xl mb-4">🎉</div>
          <h3 className="text-3xl font-bold cyber-glow mb-4">
            Perfect Match!
          </h3>
          <p className="text-xl text-gray-400 mb-6">
            Final Score: {score}
          </p>
          <button
            onClick={handleReset}
            className="cyber-button text-lg px-8 py-3"
          >
            Play Again
          </button>
        </motion.div>
      ) : (
        <>
          {/* Ingredients to drag */}
          <div className="mb-8">
            <h3 className="text-xl font-bold neon-text mb-4">Ingredients</h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {ingredients.map((ingredient, i) => (
                <motion.div
                  key={i}
                  draggable={!matched.includes(ingredient)}
                  onDragStart={() => handleDragStart(ingredient)}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-16 h-16 rounded-lg flex items-center justify-center 
                             text-3xl cursor-move transition-all ${
                    matched.includes(ingredient)
                      ? 'bg-green-500 bg-opacity-20 opacity-50'
                      : 'glass-panel hover:border-cyber-pink hover:border-2'
                  }`}
                >
                  {ingredient}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Cuisine drop zones */}
          <div className="grid md:grid-cols-4 gap-4">
            {Object.keys(cuisines).map((cuisine) => (
              <motion.div
                key={cuisine}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleDrop(cuisine)}
                whileHover={{ scale: 1.05 }}
                className="glass-panel p-4 text-center border-2 border-dashed 
                           border-cyber-blue border-opacity-30 hover:border-opacity-100
                           transition-all min-h-32"
              >
                <h4 className="font-bold text-cyber-blue mb-2">{cuisine}</h4>
                <div className="text-xs text-gray-400">Drop here</div>
              </motion.div>
            ))}
          </div>
        </>
      )}
    </HoloCard>
  );
}
