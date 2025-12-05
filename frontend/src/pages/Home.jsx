import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChefHat, Sparkles, Wallet, Brain, Coins, ArrowRight, Clock, Users, Flame } from 'lucide-react';
import { useState, useEffect } from 'react';
import HoloButton from '../components/HoloButton';
import { useWallet } from '../context/WalletContext';
import IngredientMatchGame from '../components/games/IngredientMatchGame';
import CatchIngredientGame from '../components/games/CatchIngredientGame';

export default function Home() {
  const { isConnected, connectWallet } = useWallet();
  const [activeRecipe, setActiveRecipe] = useState(0);
  const [hoveredNFT, setHoveredNFT] = useState(null);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  const floatingIngredients = [
    { emoji: '🥑', x: '10%', y: '20%', delay: 0, duration: 3 },
    { emoji: '🍅', x: '80%', y: '15%', delay: 0.2, duration: 3.5 },
    { emoji: '🥕', x: '15%', y: '70%', delay: 0.4, duration: 4 },
    { emoji: '🌶️', x: '85%', y: '65%', delay: 0.6, duration: 3.2 },
    { emoji: '🧄', x: '50%', y: '80%', delay: 0.8, duration: 3.8 },
    { emoji: '🍄', x: '25%', y: '40%', delay: 1, duration: 3.3 },
  ];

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
    }
  ];

  const nfts = [
    { id: 1, name: 'Golden Truffle', emoji: '🍄', rarity: 'Legendary', color: 'from-yellow-500 to-orange-500' },
    { id: 2, name: 'Dragon Fruit', emoji: '🐉', rarity: 'Epic', color: 'from-purple-500 to-pink-500' },
    { id: 3, name: 'Saffron Threads', emoji: '🌾', rarity: 'Legendary', color: 'from-amber-500 to-red-500' },
    { id: 4, name: 'Wagyu Beef', emoji: '🥩', rarity: 'Epic', color: 'from-red-500 to-pink-500' },
    { id: 5, name: 'Black Garlic', emoji: '🧄', rarity: 'Rare', color: 'from-gray-700 to-gray-900' },
    { id: 6, name: 'Yuzu Citrus', emoji: '🍋', rarity: 'Rare', color: 'from-yellow-400 to-green-400' },
  ];

  return (
    <div className="overflow-x-hidden">
      {/* SECTION 1: HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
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

        <div className="relative z-10 text-center max-w-5xl mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-bold mb-6 cyber-glow"
          >
            Crypto-Recipe Lab
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-2xl md:text-4xl mb-4 neon-text"
          >
            Where Blockchain Meets Culinary Art
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg md:text-xl text-gray-400 mb-12"
          >
            AI-Powered Recipes • NFT Ingredients • Cyber-Pantry
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex gap-4 justify-center flex-wrap mb-12"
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

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 10, 0] }}
            transition={{ delay: 1, y: { duration: 2, repeat: Infinity } }}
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

      {/* SECTION 2: WHAT WE DO */}
      <section id="what-we-do" className="min-h-screen flex items-center py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 cyber-glow">
              What We Do
            </h2>
            <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
              Combining cutting-edge AI technology with blockchain to revolutionize 
              how you create, own, and share recipes
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                title: 'AI Recipe Generation',
                description: 'Our advanced AI chef creates personalized recipes based on your ingredients, dietary preferences, and cuisine choices.',
                color: 'text-cyber-pink',
              },
              {
                icon: Coins,
                title: 'NFT Minting',
                description: 'Transform your recipes and ingredients into unique NFTs on the blockchain, creating digital ownership of culinary creations.',
                color: 'text-cyber-blue',
              },
              {
                icon: Sparkles,
                title: 'Cyber-Pantry',
                description: 'Manage your ingredient NFT collection in a futuristic digital pantry with rarity tracking and nutrition insights.',
                color: 'text-cyber-purple',
              }
            ].map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="hologram-card p-8"
                >
                  <Icon className={`w-16 h-16 ${feature.color} mx-auto mb-6`} />
                  <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: HOW IT WORKS */}
      <section id="how-it-works" className="min-h-screen flex items-center py-20 px-4 bg-cyber-dark bg-opacity-30">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 cyber-glow">
              How It Works
            </h2>
            <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
              Three simple steps to create, mint, and own your culinary masterpieces
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-4 text-left">
            {[
              { step: 1, title: 'Connect Wallet', desc: 'Link your MetaMask', icon: Wallet },
              { step: 2, title: 'Generate Recipe', desc: 'AI creates your dish', icon: ChefHat },
              { step: 3, title: 'Mint NFTs', desc: 'Ingredients become tokens', icon: Sparkles },
              { step: 4, title: 'View & Collect', desc: 'Manage your pantry', icon: Wallet }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: item.step * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="glass-panel p-6 text-center"
                >
                  <div className="text-3xl font-bold text-cyber-pink mb-2">
                    {item.step}
                  </div>
                  <Icon className="w-10 h-10 text-cyber-blue mx-auto mb-3" />
                  <h4 className="font-bold mb-1">{item.title}</h4>
                  <p className="text-sm text-gray-400">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: RECIPE SHOWCASE */}
      <section className="min-h-screen flex items-center py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 cyber-glow">
              AI-Generated Recipes
            </h2>
            <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
              See what our AI chef can create for you
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <motion.div
              key={activeRecipe}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="hologram-card p-8"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="text-9xl text-center mb-6"
              >
                {recipes[activeRecipe].image}
              </motion.div>

              <h3 className="text-3xl font-bold mb-2 neon-text">
                {recipes[activeRecipe].title}
              </h3>
              <p className="text-gray-400 mb-4">{recipes[activeRecipe].description}</p>

              <div className="flex gap-4 mb-4 flex-wrap">
                <div className="flex items-center gap-2 glass-panel px-3 py-1">
                  <Clock className="w-4 h-4 text-cyber-pink" />
                  <span className="text-sm">{recipes[activeRecipe].prepTime + recipes[activeRecipe].cookTime} min</span>
                </div>
                <div className="flex items-center gap-2 glass-panel px-3 py-1">
                  <Users className="w-4 h-4 text-cyber-blue" />
                  <span className="text-sm">{recipes[activeRecipe].servings} servings</span>
                </div>
                <div className="flex items-center gap-2 glass-panel px-3 py-1">
                  <Flame className="w-4 h-4 text-cyber-purple" />
                  <span className="text-sm">{recipes[activeRecipe].difficulty}</span>
                </div>
              </div>

              <div className="flex gap-2 flex-wrap">
                {recipes[activeRecipe].tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-cyber-pink bg-opacity-20 rounded-full text-sm text-cyber-pink"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            <div className="space-y-4">
              {recipes.map((recipe, i) => (
                <motion.button
                  key={i}
                  onClick={() => setActiveRecipe(i)}
                  whileHover={{ scale: 1.02, x: 10 }}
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
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: NFT GALLERY */}
      <section className="min-h-screen flex items-center py-20 px-4 bg-cyber-dark bg-opacity-30">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 cyber-glow">
              NFT Gallery
            </h2>
            <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
              Collect rare ingredient NFTs with unique properties
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
            {nfts.map((nft, i) => (
              <motion.div
                key={nft.id}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                onHoverStart={() => setHoveredNFT(nft.id)}
                onHoverEnd={() => setHoveredNFT(null)}
                className="hologram-card p-6 relative"
              >
                <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-bold
                               bg-gradient-to-r ${nft.color}`}>
                  {nft.rarity}
                </div>

                <motion.div
                  animate={hoveredNFT === nft.id ? { 
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, -10, 0]
                  } : {}}
                  className="text-7xl text-center mb-4"
                >
                  {nft.emoji}
                </motion.div>

                <h3 className="text-lg font-bold text-center mb-2">
                  {nft.name}
                </h3>
                <p className="text-xs text-gray-400 text-center">
                  Token #{nft.id.toString().padStart(4, '0')}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: MINI GAME 1 */}
      <section id="game-1" className="min-h-screen flex items-center py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 cyber-glow">
            Play & Learn
          </h2>
          <IngredientMatchGame />
        </div>
      </section>

      {/* SECTION 11: MINI GAME 2 */}
      <section id="game-2" className="min-h-screen flex items-center py-20 px-4 bg-cyber-dark bg-opacity-30">
        <div className="container mx-auto">
          <CatchIngredientGame />
        </div>
      </section>

      {/* SECTION 12: FOOTER */}
      <footer className="py-12 px-4 border-t border-cyber-pink border-opacity-20">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4 neon-text">Crypto-Recipe Lab</h3>
              <p className="text-sm text-gray-400">
                Where blockchain meets culinary art
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-3">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link to="/generate" className="hover:text-cyber-pink">Generate</Link></li>
                <li><Link to="/pantry" className="hover:text-cyber-pink">Pantry</Link></li>
                <li><a href="#game-1" className="hover:text-cyber-pink">Games</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3">Community</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-cyber-pink">Discord</a></li>
                <li><a href="#" className="hover:text-cyber-pink">Twitter</a></li>
                <li><a href="#" className="hover:text-cyber-pink">GitHub</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-cyber-pink">Privacy</a></li>
                <li><a href="#" className="hover:text-cyber-pink">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="text-center text-sm text-gray-400 pt-8 border-t border-gray-800">
            © 2025 Crypto-Recipe Lab. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
