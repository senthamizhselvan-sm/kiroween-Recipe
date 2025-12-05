import { motion } from 'framer-motion';
import { useState } from 'react';

export default function NFTGallerySection() {
  const [hoveredNFT, setHoveredNFT] = useState(null);

  const nfts = [
    { id: 1, name: 'Golden Truffle', emoji: '🍄', rarity: 'Legendary', color: 'from-yellow-500 to-orange-500' },
    { id: 2, name: 'Dragon Fruit', emoji: '🐉', rarity: 'Epic', color: 'from-purple-500 to-pink-500' },
    { id: 3, name: 'Saffron Threads', emoji: '🌾', rarity: 'Legendary', color: 'from-amber-500 to-red-500' },
    { id: 4, name: 'Wagyu Beef', emoji: '🥩', rarity: 'Epic', color: 'from-red-500 to-pink-500' },
    { id: 5, name: 'Black Garlic', emoji: '🧄', rarity: 'Rare', color: 'from-gray-700 to-gray-900' },
    { id: 6, name: 'Yuzu Citrus', emoji: '🍋', rarity: 'Rare', color: 'from-yellow-400 to-green-400' },
  ];

  return (
    <section className="min-h-screen flex items-center py-20 px-4 bg-cyber-dark bg-opacity-30">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 cyber-glow">
            NFT Gallery
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Collect rare ingredient NFTs with unique properties and rarity levels
          </p>
        </motion.div>

        {/* NFT Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
          {nfts.map((nft, i) => (
            <motion.div
              key={nft.id}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05, rotateY: 10 }}
              onHoverStart={() => setHoveredNFT(nft.id)}
              onHoverEnd={() => setHoveredNFT(null)}
              className="relative"
              style={{ perspective: '1000px' }}
            >
              {/* Hologram card */}
              <div className="hologram-card p-6 relative overflow-hidden">
                {/* Rotating rings */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 border-2 border-cyber-pink border-opacity-20 rounded-full"
                  style={{ borderRadius: '50%' }}
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-4 border-2 border-cyber-blue border-opacity-20 rounded-full"
                  style={{ borderRadius: '50%' }}
                />

                {/* NFT content */}
                <div className="relative z-10">
                  {/* Rarity badge */}
                  <div className={`absolute top-0 right-0 px-2 py-1 rounded-full text-xs font-bold
                                 bg-gradient-to-r ${nft.color}`}>
                    {nft.rarity}
                  </div>

                  {/* NFT image */}
                  <motion.div
                    animate={hoveredNFT === nft.id ? { 
                      scale: [1, 1.2, 1],
                      rotate: [0, 10, -10, 0]
                    } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-7xl text-center mb-4"
                  >
                    {nft.emoji}
                  </motion.div>

                  {/* NFT name */}
                  <h3 className="text-lg font-bold text-center mb-2">
                    {nft.name}
                  </h3>

                  {/* Token ID */}
                  <p className="text-xs text-gray-400 text-center">
                    Token #{nft.id.toString().padStart(4, '0')}
                  </p>
                </div>

                {/* Hologram scan lines */}
                <motion.div
                  animate={{ y: ['0%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'linear-gradient(to bottom, transparent 0%, rgba(0, 245, 255, 0.1) 50%, transparent 100%)',
                    height: '20%'
                  }}
                />

                {/* Glow effect on hover */}
                {hoveredNFT === nft.id && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.3 }}
                    className={`absolute -inset-2 bg-gradient-to-r ${nft.color} rounded-2xl blur-xl`}
                  />
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { value: '5,000+', label: 'NFTs Minted' },
            { value: '500+', label: 'Unique Ingredients' },
            { value: '50+', label: 'Legendary Items' },
            { value: '∞', label: 'Possibilities' }
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="glass-panel p-4 text-center"
            >
              <div className="text-3xl font-bold text-cyber-pink mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
