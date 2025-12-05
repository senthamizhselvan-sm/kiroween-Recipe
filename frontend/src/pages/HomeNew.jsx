import { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChefHat, Sparkles, Wallet, Zap, Shield, TrendingUp, Gamepad2 } from 'lucide-react';
import HoloButton from '../components/HoloButton';
import { useWallet } from '../context/WalletContext';
import { soundManager } from '../utils/sounds';
import IngredientMatchGame from '../components/games/IngredientMatchGame';
import CatchIngredientGame from '../components/games/CatchIngredientGame';

export default function HomeNew() {
  const { isConnected, connectWallet } = useWallet();
  const [showMatchGame, setShowMatchGame] = useState(false);
  const [showCatchGame, setShowCatchGame] = useState(false);
  const { scrollYProgress } = useScroll();

  return (
    <div className="relative">
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyber-pink via-cyber-purple to-cyber-blue z-50"
        style={{ scaleX: scrollYProgress, transformOrigin: '0%' }}
      />

      {/* Section 1: Hero */}
      <HeroSection isConnected={isConnected} connectWallet={connectWallet} />

      {/* Section 2: What This App Does */}
      <WhatSection />

      {/* Section 3: How It Works */}
      <HowItWorksSection />

      {/* Section 4: Showcase AI Recipes */}
      <ShowcaseSection />

      {/* Section 5: NFT Gallery */}
      <NFTGallerySection />

      {/* Section 6: Nutrition Intelligence */}
      <NutritionSection />

      {/* Section 7: Why Blockchain */}
      <BlockchainSection />

      {/* Section 8: Fun Facts */}
      <FunFactsSection />

      {/* Section 9: Testimonials */}
      <TestimonialsSection />

      {/* Section 10: Match Game */}
      <GameSection1 onPlay={() => setShowMatchGame(true)} />

      {/* Section 11: Catch Game */}
      <GameSection2 onPlay={() => setShowCatchGame(true)} />

      {/* Section 12: Footer */}
      <FooterSection />

      {/* Game Modals */}
      {showMatchGame && <IngredientMatchGame onClose={() => setShowMatchGame(false)} />}
      {showCatchGame && <CatchIngredientGame onClose={() => setShowCatchGame(false)} />}
    </div>
  );
}

// Section 1: Hero with floating ingredients
function HeroSection({ isConnected, connectWallet }) {
  const floatingIngredients = [
    { emoji: '🥑', x: '10%', y: '20%', delay: 0, duration: 3 },
    { emoji: '🍅', x: '80%', y: '15%', delay: 0.2, duration: 3.5 },
    { emoji: '🥕', x: '15%', y: '70%', delay: 0.4, duration: 4 },
    { emoji: '🌶️', x: '85%', y: '65%', delay: 0.6, duration: 3.2 },
    { emoji: '🧄', x: '50%', y: '80%', delay: 0.8, duration: 3.8 },
    { emoji: '🍄', x: '25%', y: '40%', delay: 1, duration: 3.3 },
    { emoji: '🥦', x: '75%', y: '45%', delay: 1.2, duration: 3.7 },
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
            opacity: 0.3, 
            scale: 1,
            y: [0, -30, 0]
          }}
          transition={{ 
            opacity: { delay: item.delay, duration: 1 },
            scale: { delay: item.delay, duration: 1 },
            y: { duration: item.duration, repeat: Infinity, ease: 'easeInOut' }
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
          <motion.h1 
            className="text-7xl md:text-9xl font-bold mb-6 cyber-glow"
            animate={{ 
              textShadow: [
                '0 0 10px rgba(255, 0, 110, 0.8)',
                '0 0 30px rgba(255, 0, 110, 1)',
                '0 0 10px rgba(255, 0, 110, 0.8)',
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Crypto-Recipe Lab
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-3xl mb-4 neon-text"
          >
            Where AI Meets Blockchain Cuisine
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto"
          >
            Generate personalized recipes with AI, mint ingredients as NFTs, 
            and build your digital pantry in the metaverse
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          {isConnected ? (
            <Link to="/generate">
              <HoloButton 
                className="text-xl px-12 py-4"
                onClick={() => soundManager.click()}
              >
                Start Cooking 🧪
              </HoloButton>
            </Link>
          ) : (
            <HoloButton 
              onClick={() => {
                soundManager.click();
                connectWallet();
              }} 
              className="text-xl px-12 py-4"
            >
              Connect Wallet to Begin
            </HoloButton>
          )}
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="glass-panel px-12 py-4 text-xl hover:border-cyber-blue transition-all"
            onClick={() => {
              soundManager.hover();
              document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Learn More
          </motion.button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="mt-20 text-cyber-pink"
        >
          <div className="text-sm mb-2">Scroll to explore</div>
          <div className="text-3xl">↓</div>
        </motion.div>
      </div>
    </section>
  );
}

// Section 2: What This App Does
function WhatSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    {
      icon: <ChefHat className="w-16 h-16" />,
      title: 'AI Recipe Generation',
      description: 'Advanced AI creates unique, personalized recipes based on your ingredients and preferences',
      color: 'text-cyber-pink'
    },
    {
      icon: <Sparkles className="w-16 h-16" />,
      title: 'NFT Minting',
      description: 'Transform ingredients and recipes into unique blockchain assets with rarity traits',
      color: 'text-cyber-blue'
    },
    {
      icon: <Wallet className="w-16 h-16" />,
      title: 'Digital Pantry',
      description: 'Manage your ingredient NFT collection in a futuristic cyber inventory system',
      color: 'text-cyber-purple'
    }
  ];

  return (
    <section ref={ref} className="min-h-screen flex items-center py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-6xl font-bold cyber-glow mb-6">What We Do</h2>
          <p className="text-2xl text-gray-400 max-w-3xl mx-auto">
            Combining cutting-edge AI with blockchain technology to revolutionize 
            how you discover, create, and own culinary experiences
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="hologram-card p-8 text-center"
            >
              <motion.div
                className={`${feature.color} mx-auto mb-6`}
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Section 3: How It Works
function HowItWorksSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const steps = [
    { number: 1, title: 'Connect Wallet', desc: 'Link your MetaMask or Web3 wallet', icon: '🔗' },
    { number: 2, title: 'Enter Ingredients', desc: 'Tell us what you have in your kitchen', icon: '🥘' },
    { number: 3, title: 'AI Generates Recipe', desc: 'Our AI creates a personalized recipe', icon: '🤖' },
    { number: 4, title: 'Mint as NFT', desc: 'Transform your recipe into a blockchain asset', icon: '💎' },
    { number: 5, title: 'Build Collection', desc: 'Grow your digital pantry inventory', icon: '📦' },
  ];

  return (
    <section id="how-it-works" ref={ref} className="min-h-screen flex items-center py-20 px-4 bg-cyber-dark bg-opacity-30">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-6xl font-bold cyber-glow mb-6">How It Works</h2>
          <p className="text-2xl text-gray-400">Simple steps to culinary blockchain magic</p>
        </motion.div>

        <div className="relative">
          {/* Connection line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-cyber-pink via-cyber-purple to-cyber-blue hidden md:block" />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              className={`flex items-center gap-8 mb-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="hologram-card p-6 inline-block"
                >
                  <h3 className="text-2xl font-bold mb-2">{step.title}</h3>
                  <p className="text-gray-400">{step.desc}</p>
                </motion.div>
              </div>

              <motion.div
                whileHover={{ scale: 1.2, rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="w-20 h-20 rounded-full bg-gradient-to-br from-cyber-pink to-cyber-purple flex items-center justify-center text-4xl font-bold z-10 flex-shrink-0"
              >
                {step.icon}
              </motion.div>

              <div className="flex-1 hidden md:block" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Continue in next part...

// Section 4: Showcase