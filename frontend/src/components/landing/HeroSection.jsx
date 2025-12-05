import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import HoloButton from '../HoloButton';
import { useWallet } from '../../context/WalletContext';

export default function HeroSection() {
  const { isConnected, connectWallet } = useWallet();

  const floatingIngredients = [
    { emoji: '🥑', x: '10%', y: '20%', delay: 0, duration: 3 },
    { emoji: '🍅', x: '80%', y: '15%', delay: 0.2, duration: 3.5 },
    { emoji: '🥕', x: '15%', y: '70%', delay: 0.4, duration: 4 },
    { emoji: '🌶️', x: '85%', y: '65%', delay: 0.6, duration: 3.2 },
    { emoji: '🧄', x: '50%', y: '80%', delay: 0.8, duration: 3.8 },
    { emoji: '🍄', x: '25%', y: '40%', delay: 1, duration: 3.3 },
    { emoji: '🌽', x: '75%', y: '45%', delay: 1.2, duration: 3.7 },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background gradient */}
      <motion.div
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(255, 0, 110, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 50%, rgba(0, 245, 255, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 50% 80%, rgba(131, 56, 236, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 50%, rgba(255, 0, 110, 0.1) 0%, transparent 50%)',
          ]
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute inset-0"
      />

      {/* Floating ingredients */}
      {floatingIngredients.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0.2, 0.4, 0.2],
            scale: 1,
            y: [0, -30, 0]
          }}
          transition={{ 
            opacity: { duration: item.duration, repeat: Infinity },
            y: { duration: item.duration, repeat: Infinity, ease: 'easeInOut' },
            scale: { delay: item.delay, duration: 1 }
          }}
          className="absolute text-6xl pointer-events-none"
          style={{ left: item.x, top: item.y }}
        >
          {item.emoji}
        </motion.div>
      ))}

      {/* Hero content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Main title with glitch effect */}
          <motion.h1
            className="text-7xl md:text-8xl font-bold mb-6 cyber-glow"
            animate={{
              textShadow: [
                '0 0 10px rgba(255, 0, 110, 0.8), 0 0 20px rgba(255, 0, 110, 0.6)',
                '0 0 20px rgba(255, 0, 110, 1), 0 0 40px rgba(255, 0, 110, 0.8)',
                '0 0 10px rgba(255, 0, 110, 0.8), 0 0 20px rgba(255, 0, 110, 0.6)',
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Crypto-Recipe Lab
          </motion.h1>

          {/* Animated tagline */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-8"
          >
            <motion.p
              className="text-3xl md:text-4xl mb-4 neon-text"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Where Blockchain Meets Culinary Art
            </motion.p>
            <p className="text-xl text-gray-400">
              AI-Powered Recipes • NFT Ingredients • Cyber-Pantry
            </p>
          </motion.div>

          {/* Animated stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex justify-center gap-8 mb-12 flex-wrap"
          >
            {[
              { value: '10K+', label: 'Recipes Generated' },
              { value: '5K+', label: 'NFTs Minted' },
              { value: '99%', label: 'Satisfaction' }
            ].map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.1 }}
                className="glass-panel px-6 py-3"
              >
                <div className="text-2xl font-bold text-cyber-pink">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex gap-4 justify-center flex-wrap"
          >
            {isConnected ? (
              <Link to="/generate">
                <HoloButton className="text-xl px-10 py-4">
                  Start Cooking 🧪
                </HoloButton>
              </Link>
            ) : (
              <HoloButton onClick={connectWallet} className="text-xl px-10 py-4">
                Connect Wallet
              </HoloButton>
            )}
            <a href="#how-it-works">
              <button className="text-xl px-10 py-4 border-2 border-cyber-blue 
                               rounded-lg font-bold hover:bg-cyber-blue hover:bg-opacity-20 
                               transition-all">
                Learn More
              </button>
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 1.5, y: { duration: 2, repeat: Infinity } }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="text-cyber-pink text-sm mb-2">Scroll to explore</div>
          <div className="w-6 h-10 border-2 border-cyber-pink rounded-full mx-auto flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-cyber-pink rounded-full mt-2"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
