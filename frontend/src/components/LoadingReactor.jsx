import { motion } from 'framer-motion';

export default function LoadingReactor({ message = 'Processing...' }) {
  return (
    <div className="flex flex-col items-center justify-center p-12">
      <div className="relative w-32 h-32">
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
          className="absolute inset-4 border-4 border-cyber-blue border-t-transparent rounded-full"
        />
        
        {/* Inner ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-8 border-4 border-cyber-purple border-t-transparent rounded-full"
        />
        
        {/* Core */}
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-12 bg-gradient-to-br from-cyber-pink to-cyber-blue rounded-full"
        />
      </div>
      
      <motion.p
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="mt-8 text-xl neon-text"
      >
        {message}
      </motion.p>
    </div>
  );
}
