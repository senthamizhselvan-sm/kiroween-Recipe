import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { soundManager } from '../../utils/sounds';
import HoloCard from '../HoloCard';

const ingredients = ['🍅', '🥑', '🥕', '🌶️', '🧄', '🧅', '🥔', '🍄', '🥦', '🌽'];

export default function CatchIngredientGame() {
  const [score, setScore] = useState(0);
  const [gameActive, setGameActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [fallingItems, setFallingItems] = useState([]);
  const [basketPosition, setBasketPosition] = useState(50);
  const gameRef = useRef(null);

  useEffect(() => {
    if (!gameActive) return;

    // Spawn falling ingredients
    const spawnInterval = setInterval(() => {
      const newItem = {
        id: Date.now(),
        emoji: ingredients[Math.floor(Math.random() * ingredients.length)],
        x: Math.random() * 90 + 5 // 5% to 95%
      };
      setFallingItems(prev => [...prev, newItem]);
    }, 800);

    // Timer
    const timerInterval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(spawnInterval);
      clearInterval(timerInterval);
    };
  }, [gameActive]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!gameRef.current || !gameActive) return;
      const rect = gameRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      setBasketPosition(Math.max(5, Math.min(95, x)));
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [gameActive]);

  const handleCatch = (itemId, itemX) => {
    const distance = Math.abs(itemX - basketPosition);
    if (distance < 8) {
      setScore(prev => prev + 10);
      soundManager.collect();
      setFallingItems(prev => prev.filter(item => item.id !== itemId));
    }
  };

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setFallingItems([]);
    setGameActive(true);
    soundManager.success();
  };

  return (
    <HoloCard className="max-w-4xl mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold mb-2 cyber-glow">
          Catch the Ingredient
        </h2>
        <p className="text-gray-400 mb-4">
          Move your mouse to catch falling ingredients!
        </p>
        <div className="flex justify-center gap-8 text-xl font-bold">
          <div className="text-cyber-pink">Score: {score}</div>
          <div className="text-cyber-blue">Time: {timeLeft}s</div>
        </div>
      </div>

      {!gameActive && timeLeft === 30 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🎮</div>
          <button
            onClick={startGame}
            className="cyber-button text-lg px-8 py-3"
          >
            Start Game
          </button>
        </div>
      ) : !gameActive && timeLeft === 0 ? (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-center py-12"
        >
          <div className="text-6xl mb-4">🏆</div>
          <h3 className="text-3xl font-bold cyber-glow mb-4">
            Game Over!
          </h3>
          <p className="text-xl text-gray-400 mb-6">
            Final Score: {score}
          </p>
          <button
            onClick={startGame}
            className="cyber-button text-lg px-8 py-3"
          >
            Play Again
          </button>
        </motion.div>
      ) : (
        <div
          ref={gameRef}
          className="relative h-96 bg-cyber-dark bg-opacity-30 rounded-lg overflow-hidden"
        >
          {/* Falling ingredients */}
          <AnimatePresence>
            {fallingItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ y: -50, x: `${item.x}%` }}
                animate={{ y: '100vh' }}
                exit={{ opacity: 0 }}
                transition={{ duration: 3, ease: 'linear' }}
                onAnimationComplete={() => {
                  setFallingItems(prev => prev.filter(i => i.id !== item.id));
                }}
                className="absolute text-4xl"
                style={{ left: `${item.x}%` }}
              >
                {item.emoji}
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Basket */}
          <motion.div
            animate={{ x: `${basketPosition}%` }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className="absolute bottom-4 text-5xl"
            style={{ transform: 'translateX(-50%)' }}
            onAnimationUpdate={() => {
              fallingItems.forEach(item => {
                const itemElement = document.querySelector(`[data-item-id="${item.id}"]`);
                if (itemElement) {
                  const rect = itemElement.getBoundingClientRect();
                  const gameRect = gameRef.current?.getBoundingClientRect();
                  if (gameRect && rect.bottom >= gameRect.bottom - 80) {
                    handleCatch(item.id, item.x);
                  }
                }
              });
            }}
          >
            🧺
          </motion.div>
        </div>
      )}
    </HoloCard>
  );
}
