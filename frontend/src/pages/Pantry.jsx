import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Package, Star } from 'lucide-react';
import HoloCard from '../components/HoloCard';
import { useWallet } from '../context/WalletContext';

export default function Pantry() {
  const { account, isConnected } = useWallet();
  const [pantryItems, setPantryItems] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    if (isConnected) {
      // Mock data - in production, fetch from blockchain
      setPantryItems([
        { id: 1, name: 'Tomato', category: 'vegetable', rarity: 2, quantity: 5, calories: 22 },
        { id: 2, name: 'Truffle', category: 'other', rarity: 5, quantity: 1, calories: 50 },
        { id: 3, name: 'Chicken Breast', category: 'protein', rarity: 3, quantity: 3, calories: 165 },
        { id: 4, name: 'Olive Oil', category: 'other', rarity: 2, quantity: 10, calories: 120 },
        { id: 5, name: 'Saffron', category: 'spice', rarity: 5, quantity: 1, calories: 6 },
        { id: 6, name: 'Garlic', category: 'vegetable', rarity: 3, quantity: 8, calories: 4 },
      ]);
    }
  }, [isConnected]);

  const rarityColors = {
    1: 'from-gray-500 to-gray-600',
    2: 'from-green-500 to-green-600',
    3: 'from-blue-500 to-blue-600',
    4: 'from-purple-500 to-purple-600',
    5: 'from-yellow-500 to-orange-500'
  };

  const rarityLabels = {
    1: 'Common',
    2: 'Uncommon',
    3: 'Rare',
    4: 'Epic',
    5: 'Legendary'
  };

  const filteredItems = filter === 'all' 
    ? pantryItems 
    : pantryItems.filter(item => item.category === filter);

  if (!isConnected) {
    return (
      <div className="container mx-auto px-4 py-12">
        <HoloCard className="max-w-2xl mx-auto text-center p-12">
          <Package className="w-24 h-24 text-cyber-pink mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Connect Your Wallet</h2>
          <p className="text-gray-400">
            Connect your wallet to view your Cyber-Pantry inventory
          </p>
        </HoloCard>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-7xl mx-auto"
      >
        <h1 className="text-5xl font-bold mb-8 text-center cyber-glow">
          Cyber-Pantry
        </h1>

        {/* Filters */}
        <div className="flex justify-center gap-4 mb-8 flex-wrap">
          {['all', 'vegetable', 'protein', 'spice', 'other'].map(cat => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-lg border-2 transition-all capitalize ${
                filter === cat
                  ? 'border-cyber-pink bg-cyber-pink bg-opacity-20 text-cyber-pink'
                  : 'border-gray-600 bg-cyber-dark bg-opacity-30 text-gray-400'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <HoloCard className="text-center">
            <div className="text-4xl font-bold text-cyber-pink">{pantryItems.length}</div>
            <div className="text-gray-400">Total Items</div>
          </HoloCard>
          <HoloCard className="text-center">
            <div className="text-4xl font-bold text-cyber-blue">
              {pantryItems.reduce((sum, item) => sum + item.quantity, 0)}
            </div>
            <div className="text-gray-400">Total Quantity</div>
          </HoloCard>
          <HoloCard className="text-center">
            <div className="text-4xl font-bold text-cyber-purple">
              {pantryItems.filter(item => item.rarity >= 4).length}
            </div>
            <div className="text-gray-400">Rare Items</div>
          </HoloCard>
          <HoloCard className="text-center">
            <div className="text-4xl font-bold neon-text">
              {Math.round(pantryItems.reduce((sum, item) => sum + item.calories * item.quantity, 0))}
            </div>
            <div className="text-gray-400">Total Calories</div>
          </HoloCard>
        </div>

        {/* Inventory Grid */}
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05, rotate: 2 }}
            >
              <HoloCard className="relative overflow-hidden">
                {/* Rarity badge */}
                <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-bold
                               bg-gradient-to-r ${rarityColors[item.rarity]}`}>
                  {rarityLabels[item.rarity]}
                </div>

                {/* Item image placeholder */}
                <div className={`w-full h-32 rounded-lg mb-4 bg-gradient-to-br ${rarityColors[item.rarity]}
                               flex items-center justify-center text-5xl`}>
                  🥘
                </div>

                {/* Item details */}
                <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                <div className="flex justify-between text-sm text-gray-400 mb-2">
                  <span className="capitalize">{item.category}</span>
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                    {item.rarity}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="glass-panel p-2 text-center">
                    <div className="font-bold text-cyber-pink">{item.quantity}</div>
                    <div className="text-xs text-gray-400">Qty</div>
                  </div>
                  <div className="glass-panel p-2 text-center">
                    <div className="font-bold text-cyber-blue">{item.calories}</div>
                    <div className="text-xs text-gray-400">Cal</div>
                  </div>
                </div>
              </HoloCard>
            </motion.div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-xl">No items found in this category</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
