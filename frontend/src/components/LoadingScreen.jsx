import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => onComplete?.(), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-cyber-darker flex items-center justify-center"
    >
      <div className="text-center">
        {/* Cyber Reactor Animation */}
        <div className="relative w-48 h-48 mx-auto mb-8">
          {/* Outer ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 border-4 border-cyber-pink border-t-transparent rounded-full"
          />
          
          {/* Middle ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-6 border-4 border-cyber-blue border-t-transparent rounded-full"
          />
          
          {/* Inner ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-12 border-4 border-cyber-purple border-t-transparent rounded-full"
          />
          
          {/* Core */}
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-16 bg-gradient-to-br from-cyber-pink to-cyber-blue rounded-full"
          />

          {/* Progress percentage */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl font-bold cyber-glow">{progress}%</span>
          </div>
        </div>

        {/* Loading text */}
        <motion.h2
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-2xl font-bold neon-text mb-4"
        >
          Initializing Cyber Kitchen
        </motion.h2>

        {/* Progress bar */}
        <div className="w-64 h-2 bg-cyber-dark rounded-full overflow-hidden mx-auto">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-gradient-to-r from-cyber-pink via-cyber-purple to-cyber-blue"
          />
        </div>

        {/* Loading messages */}
        <motion.p
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-sm text-gray-400 mt-4"
        >
          {progress < 30 && 'Loading AI Chef...'}
          {progress >= 30 && progress < 60 && 'Preparing Ingredients...'}
          {progress >= 60 && progress < 90 && 'Minting NFTs...'}
          {progress >= 90 && 'Almost Ready...'}
        </motion.p>
      </div>
    </motion.div>
  );
}
