import { motion } from 'framer-motion';

export default function NFTOrb({ ingredient, index }) {
  const colors = [
    'from-cyber-pink to-cyber-purple',
    'from-cyber-blue to-cyber-purple',
    'from-purple-500 to-pink-500',
    'from-cyan-500 to-blue-500'
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.1, rotate: 360 }}
      className="relative"
    >
      <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${colors[index % colors.length]} 
                      flex items-center justify-center shadow-lg animate-float`}
           style={{ animationDelay: `${index * 0.2}s` }}>
        <span className="text-2xl">{ingredient.emoji || '🥘'}</span>
      </div>
      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-center w-32">
        {ingredient.name}
      </div>
    </motion.div>
  );
}
