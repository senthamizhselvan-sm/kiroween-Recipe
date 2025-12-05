import { motion } from 'framer-motion';
import { soundManager } from '../utils/sounds';

export default function SoundButton({ 
  children, 
  onClick, 
  className = '',
  soundType = 'click',
  ...props 
}) {
  const handleClick = (e) => {
    soundManager[soundType]?.();
    onClick?.(e);
  };

  const handleHover = () => {
    soundManager.hover();
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onMouseEnter={handleHover}
      onClick={handleClick}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  );
}
