import { motion } from 'framer-motion';
import { Sun, Moon, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useSound } from '../context/SoundContext';

export default function ThemeToggle() {
  const { currentTheme, toggleTheme } = useTheme();
  const { sounds } = useSound();

  const icons = {
    dark: Moon,
    light: Sun,
    synthwave: Zap
  };

  const Icon = icons[currentTheme];

  const handleToggle = () => {
    sounds.toggle();
    toggleTheme();
  };

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={handleToggle}
      className="p-3 rounded-lg glass-panel hover:border-cyber-pink hover:border-2 transition-all"
      title={`Current: ${currentTheme}`}
    >
      <Icon className="w-5 h-5 text-cyber-pink" />
    </motion.button>
  );
}
