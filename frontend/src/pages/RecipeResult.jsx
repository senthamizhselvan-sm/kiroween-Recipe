import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Clock, Users, Flame, Presentation, Download, Share2, Play, Pause, Volume2, X, Twitter, Instagram, Copy, Check } from 'lucide-react';
import HoloCard from '../components/HoloCard';
import HoloButton from '../components/HoloButton';
import NFTOrb from '../components/NFTOrb';
import { RadialBarChart, RadialBar, Legend, ResponsiveContainer } from 'recharts';
import { useSound } from '../context/SoundContext';
import html2canvas from 'html2canvas';

export default function RecipeResult() {
  const navigate = useNavigate();
  const { sounds } = useSound();
  const [recipeData, setRecipeData] = useState(null);
  const [minting, setMinting] = useState(false);
  const [presentationMode, setPresentationMode] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isNarrating, setIsNarrating] = useState(false);
  const [copied, setCopied] = useState(false);
  const recipeCardRef = useRef(null);

  useEffect(() => {
    const data = sessionStorage.getItem('currentRecipe');
    if (data) {
      setRecipeData(JSON.parse(data));
    } else {
      navigate('/generate');
    }
  }, [navigate]);

  if (!recipeData) return null;

  const { recipe, nutrition } = recipeData;

  const nutritionChartData = [
    { name: 'Protein', value: nutrition.macroRatio.protein, fill: '#ff006e' },
    { name: 'Carbs', value: nutrition.macroRatio.carbs, fill: '#8338ec' },
    { name: 'Fat', value: nutrition.macroRatio.fat, fill: '#00f5ff' }
  ];

  // Generate AI cover image (gradient-based mock)
  const coverImageGradient = `linear-gradient(135deg, 
    ${['#ff006e', '#8338ec', '#00f5ff'][Math.floor(Math.random() * 3)]}, 
    ${['#ff006e', '#8338ec', '#00f5ff'][Math.floor(Math.random() * 3)]})`;

  const handleMintNFT = async () => {
    setMinting(true);
    sounds.success();
    await new Promise(resolve => setTimeout(resolve, 3000));
    sounds.notification();
    alert('Recipe NFT minted successfully!');
    setMinting(false);
    navigate('/pantry');
  };

  const exportAsPNG = async () => {
    sounds.click();
    try {
      const element = recipeCardRef.current;
      const canvas = await html2canvas(element, {
        backgroundColor: '#050508',
        scale: 2
      });
      const data = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = data;
      link.download = `${recipe.title.replace(/\s+/g, '-')}.png`;
      link.click();
      sounds.success();
    } catch (error) {
      console.error('Export failed:', error);
      sounds.error();
    }
  };

  const shareRecipe = async (platform) => {
    sounds.click();
    const url = window.location.href;
    const text = `Check out this ${recipe.cuisine} recipe: ${recipe.title}!`;
    
    switch (platform) {
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'copy':
        await navigator.clipboard.writeText(url);
        setCopied(true);
        sounds.success();
        setTimeout(() => setCopied(false), 2000);
        break;
      default:
        break;
    }
  };

  const startNarration = () => {
    if ('speechSynthesis' in window) {
      setIsNarrating(true);
      sounds.click();
      
      const utterance = new SpeechSynthesisUtterance();
      utterance.text = `${recipe.title}. ${recipe.instructions.join('. ')}`;
      utterance.rate = 0.9;
      utterance.pitch = 1;
      
      utterance.onend = () => {
        setIsNarrating(false);
        sounds.notification();
      };
      
      window.speechSynthesis.speak(utterance);
    }
  };

  const stopNarration = () => {
    window.speechSynthesis.cancel();
    setIsNarrating(false);
    sounds.click();
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-6xl mx-auto"
        ref={recipeCardRef}
      >
        {/* Particle Effects */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                scale: 0
              }}
              animate={{
                y: [null, Math.random() * window.innerHeight],
                scale: [0, 1, 0],
                opacity: [0, 0.6, 0]
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
              className="absolute w-2 h-2 rounded-full bg-cyber-pink"
            />
          ))}
        </div>

        {/* AI Cover Image */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative h-64 rounded-2xl overflow-hidden mb-8"
          style={{ background: coverImageGradient }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="text-9xl"
            >
              🍽️
            </motion.div>
          </div>
          
          {/* Dish Logo Badge */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.5, type: 'spring' }}
            className="absolute top-4 right-4 w-20 h-20 rounded-full bg-gradient-to-br from-cyber-pink to-cyber-purple 
                       flex items-center justify-center border-4 border-white shadow-lg"
          >
            <span className="text-3xl">👨‍🍳</span>
          </motion.div>
        </motion.div>

        {/* Action Buttons */}
        <div className="flex gap-3 justify-center mb-6 flex-wrap">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setPresentationMode(true);
              sounds.click();
            }}
            className="flex items-center gap-2 glass-panel px-4 py-2 hover:border-cyber-pink hover:border"
          >
            <Presentation className="w-4 h-4" />
            Present
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={exportAsPNG}
            className="flex items-center gap-2 glass-panel px-4 py-2 hover:border-cyber-blue hover:border"
          >
            <Download className="w-4 h-4" />
            Export PNG
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => shareRecipe('twitter')}
            className="flex items-center gap-2 glass-panel px-4 py-2 hover:border-cyber-purple hover:border"
          >
            <Twitter className="w-4 h-4" />
            Share
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => shareRecipe('copy')}
            className="flex items-center gap-2 glass-panel px-4 py-2 hover:border-cyber-blue hover:border"
          >
            {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied!' : 'Copy Link'}
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={isNarrating ? stopNarration : startNarration}
            className="flex items-center gap-2 glass-panel px-4 py-2 hover:border-cyber-pink hover:border"
          >
            {isNarrating ? <Pause className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            {isNarrating ? 'Stop' : 'Narrate'}
          </motion.button>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-5xl md:text-6xl font-bold mb-4 cyber-glow"
          >
            {recipe.title}
          </motion.h1>
          <div className="flex justify-center gap-6 text-lg flex-wrap">
            <span className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-cyber-pink" />
              {recipe.prepTime + recipe.cookTime} min
            </span>
            <span className="flex items-center gap-2">
              <Users className="w-5 h-5 text-cyber-blue" />
              {recipe.servings} servings
            </span>
            <span className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-cyber-purple" />
              {recipe.difficulty}
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Ingredients */}
          <HoloCard>
            <h2 className="text-3xl font-bold mb-6 neon-text">Ingredients</h2>
            <div className="space-y-3">
              {recipe.ingredients.map((ing, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex justify-between items-center p-3 glass-panel"
                >
                  <span className="font-medium">{ing.name}</span>
                  <span className="text-cyber-pink">{ing.amount} {ing.unit}</span>
                </motion.div>
              ))}
            </div>
          </HoloCard>

          {/* Nutrition */}
          <HoloCard>
            <h2 className="text-3xl font-bold mb-6 neon-text">Nutrition</h2>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="glass-panel p-4 text-center">
                <div className="text-3xl font-bold text-cyber-pink">
                  {nutrition.totalNutrition.calories}
                </div>
                <div className="text-sm text-gray-400">Calories</div>
              </div>
              <div className="glass-panel p-4 text-center">
                <div className="text-3xl font-bold text-cyber-blue">
                  {nutrition.healthScore}
                </div>
                <div className="text-sm text-gray-400">Health Score</div>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={200}>
              <RadialBarChart
                innerRadius="10%"
                outerRadius="80%"
                data={nutritionChartData}
                startAngle={180}
                endAngle={0}
              >
                <RadialBar dataKey="value" />
                <Legend />
              </RadialBarChart>
            </ResponsiveContainer>

            <div className="grid grid-cols-3 gap-2 mt-4">
              <div className="text-center">
                <div className="font-bold text-cyber-pink">{nutrition.totalNutrition.protein}g</div>
                <div className="text-xs text-gray-400">Protein</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-cyber-purple">{nutrition.totalNutrition.carbs}g</div>
                <div className="text-xs text-gray-400">Carbs</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-cyber-blue">{nutrition.totalNutrition.fat}g</div>
                <div className="text-xs text-gray-400">Fat</div>
              </div>
            </div>
          </HoloCard>
        </div>

        {/* Instructions with Animation */}
        <HoloCard className="mb-8">
          <h2 className="text-3xl font-bold mb-6 neon-text">Instructions</h2>
          <div className="space-y-4">
            {recipe.instructions.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-cyber-pink to-cyber-purple 
                              flex items-center justify-center font-bold">
                  {i + 1}
                </div>
                <p className="flex-1 pt-1">{step}</p>
              </motion.div>
            ))}
          </div>
        </HoloCard>

        {/* Ingredient NFT Orbs */}
        <HoloCard className="mb-8">
          <h2 className="text-3xl font-bold mb-6 neon-text text-center">Ingredient NFTs</h2>
          <div className="flex flex-wrap justify-center gap-8 py-8">
            {recipe.ingredients.slice(0, 6).map((ing, i) => (
              <NFTOrb key={i} ingredient={ing} index={i} />
            ))}
          </div>
        </HoloCard>

        {/* Presentation Tips Sidebar */}
        <HoloCard className="mb-8">
          <h2 className="text-2xl font-bold mb-4 neon-text">Presentation Tips</h2>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>• Garnish with fresh herbs for visual appeal</li>
            <li>• Use white plates to make colors pop</li>
            <li>• Add a drizzle of sauce in a circular motion</li>
            <li>• Consider height when plating</li>
            <li>• Keep it simple and elegant</li>
          </ul>
        </HoloCard>

        {/* Mint Button */}
        <div className="text-center">
          <HoloButton
            onClick={handleMintNFT}
            disabled={minting}
            className="text-xl px-12 py-4"
          >
            {minting ? 'Minting NFT...' : 'Mint Recipe NFT 🎨'}
          </HoloButton>
        </div>
      </motion.div>

      {/* Presentation Mode */}
      <AnimatePresence>
        {presentationMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-cyber-darker flex items-center justify-center p-8"
          >
            <button
              onClick={() => {
                setPresentationMode(false);
                sounds.click();
              }}
              className="absolute top-4 right-4 text-4xl hover:text-cyber-pink transition-colors"
            >
              <X />
            </button>
            
            <div className="max-w-6xl w-full">
              <motion.h1
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-6xl md:text-8xl font-bold text-center mb-8 cyber-glow"
              >
                {recipe.title}
              </motion.h1>
              
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3 }}
                className="text-9xl text-center mb-8"
              >
                🍽️
              </motion.div>
              
              <div className="grid grid-cols-3 gap-8 text-center">
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="glass-panel p-6"
                >
                  <div className="text-5xl font-bold text-cyber-pink mb-2">
                    {recipe.prepTime + recipe.cookTime}
                  </div>
                  <div className="text-xl">Minutes</div>
                </motion.div>
                
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="glass-panel p-6"
                >
                  <div className="text-5xl font-bold text-cyber-blue mb-2">
                    {recipe.servings}
                  </div>
                  <div className="text-xl">Servings</div>
                </motion.div>
                
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="glass-panel p-6"
                >
                  <div className="text-5xl font-bold text-cyber-purple mb-2">
                    {nutrition.healthScore}
                  </div>
                  <div className="text-xl">Health Score</div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
