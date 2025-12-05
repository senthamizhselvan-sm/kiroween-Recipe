import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import HoloButton from '../components/HoloButton';
import HoloCard from '../components/HoloCard';
import LoadingReactor from '../components/LoadingReactor';
import { useWallet } from '../context/WalletContext';

const API_URL = 'http://localhost:3001/api';

export default function Generate() {
  const navigate = useNavigate();
  const { isConnected } = useWallet();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState('input'); // input, generating, analyzing, minting
  
  const [formData, setFormData] = useState({
    ingredients: '',
    dietaryPreferences: [],
    cuisine: '',
    servings: 4
  });

  const dietaryOptions = [
    'Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 
    'Keto', 'Paleo', 'Low-Carb', 'High-Protein'
  ];

  const cuisineOptions = [
    'Italian', 'Mexican', 'Chinese', 'Japanese', 'Indian',
    'Thai', 'French', 'Mediterranean', 'American', 'Fusion'
  ];

  const handleDietaryToggle = (option) => {
    setFormData(prev => ({
      ...prev,
      dietaryPreferences: prev.dietaryPreferences.includes(option)
        ? prev.dietaryPreferences.filter(d => d !== option)
        : [...prev.dietaryPreferences, option]
    }));
  };

  const handleGenerate = async () => {
    if (!formData.ingredients.trim()) {
      alert('Please enter some ingredients!');
      return;
    }
    
    // Wallet connection is optional for recipe generation
    if (!isConnected) {
      console.log('⚠️ Generating recipe without wallet connection (NFT minting will require wallet)');
    }

    try {
      setLoading(true);
      setStep('generating');

      // Generate recipe
      const recipeResponse = await axios.post(`${API_URL}/generate`, {
        ingredients: formData.ingredients.split(',').map(i => i.trim()),
        dietaryPreferences: formData.dietaryPreferences,
        cuisine: formData.cuisine,
        servings: formData.servings
      });

      const recipe = recipeResponse.data.recipe;
      
      // Show warning if mock data was used
      if (recipeResponse.data.mock) {
        console.warn('⚠️ Using mock recipe data due to AI parsing error');
      }
      
      setStep('analyzing');
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Analyze nutrition
      const nutritionResponse = await axios.post(`${API_URL}/nutrition`, {
        ingredients: recipe.ingredients
      });

      const nutrition = nutritionResponse.data.nutrition;

      setStep('minting');
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Prepare mint data
      const mintResponse = await axios.post(`${API_URL}/mint/ingredients`, {
        ingredients: recipe.ingredients,
        nutrition
      });

      // Store in session storage for recipe result page
      sessionStorage.setItem('currentRecipe', JSON.stringify({
        recipe,
        nutrition,
        mintData: mintResponse.data
      }));

      navigate('/recipe/current');

    } catch (error) {
      console.error('Generation error:', error);
      const errorMessage = error.response?.data?.error || error.message || 'Failed to generate recipe';
      alert(`Error: ${errorMessage}\n\nTip: Make sure the backend is running and configured properly.`);
    } finally {
      setLoading(false);
      setStep('input');
    }
  };

  if (loading) {
    const messages = {
      generating: 'AI Chef is cooking up your recipe...',
      analyzing: 'Analyzing nutritional data...',
      minting: 'Preparing NFT metadata...'
    };

    return (
      <div className="container mx-auto px-4 py-12">
        <HoloCard className="max-w-2xl mx-auto">
          <LoadingReactor message={messages[step]} />
        </HoloCard>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="text-5xl font-bold mb-8 text-center cyber-glow">
          Generate Your Recipe
        </h1>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Left panel - Input */}
          <HoloCard>
            <h2 className="text-2xl font-bold mb-4 neon-text">Ingredients</h2>
            <textarea
              value={formData.ingredients}
              onChange={(e) => setFormData({ ...formData, ingredients: e.target.value })}
              placeholder="Enter ingredients separated by commas&#10;e.g., chicken, tomatoes, garlic, olive oil"
              className="w-full h-32 bg-cyber-dark bg-opacity-50 border border-cyber-pink border-opacity-30 
                       rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-pink"
              rows={4}
            />

            <h2 className="text-2xl font-bold mb-4 mt-6 neon-text">Cuisine Type</h2>
            <select
              value={formData.cuisine}
              onChange={(e) => setFormData({ ...formData, cuisine: e.target.value })}
              className="w-full bg-cyber-dark bg-opacity-50 border border-cyber-blue border-opacity-30 
                       rounded-lg p-3 text-white focus:outline-none focus:border-cyber-blue"
            >
              <option value="">Any Cuisine</option>
              {cuisineOptions.map(cuisine => (
                <option key={cuisine} value={cuisine}>{cuisine}</option>
              ))}
            </select>

            <h2 className="text-2xl font-bold mb-4 mt-6 neon-text">Servings</h2>
            <input
              type="number"
              value={formData.servings}
              onChange={(e) => setFormData({ ...formData, servings: parseInt(e.target.value) })}
              min="1"
              max="12"
              className="w-full bg-cyber-dark bg-opacity-50 border border-cyber-purple border-opacity-30 
                       rounded-lg p-3 text-white focus:outline-none focus:border-cyber-purple"
            />
          </HoloCard>

          {/* Right panel - Preferences */}
          <HoloCard>
            <h2 className="text-2xl font-bold mb-4 neon-text">Dietary Preferences</h2>
            <div className="grid grid-cols-2 gap-3">
              {dietaryOptions.map(option => (
                <motion.button
                  key={option}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleDietaryToggle(option)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    formData.dietaryPreferences.includes(option)
                      ? 'border-cyber-pink bg-cyber-pink bg-opacity-20 text-cyber-pink'
                      : 'border-gray-600 bg-cyber-dark bg-opacity-30 text-gray-400'
                  }`}
                >
                  {option}
                </motion.button>
              ))}
            </div>

            <div className="mt-8 p-4 glass-panel">
              <h3 className="font-bold mb-2">Selected Preferences:</h3>
              {formData.dietaryPreferences.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {formData.dietaryPreferences.map(pref => (
                    <span key={pref} className="px-3 py-1 bg-cyber-pink bg-opacity-20 rounded-full text-sm">
                      {pref}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">None selected</p>
              )}
            </div>
          </HoloCard>
        </div>

        <div className="mt-8 text-center">
          <HoloButton
            onClick={handleGenerate}
            disabled={!formData.ingredients.trim()}
            className="text-xl px-12 py-4"
          >
            Generate Recipe 🧪
          </HoloButton>
          {!isConnected && (
            <p className="mt-4 text-sm text-gray-400">
              💡 Tip: Connect wallet to mint NFTs after generating recipe
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
}
