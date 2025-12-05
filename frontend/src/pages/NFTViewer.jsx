import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import HoloCard from '../components/HoloCard';

export default function NFTViewer() {
  const navigate = useNavigate();
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  // Mock NFT data
  const nft = {
    name: 'Spicy Thai Curry',
    tokenId: '42',
    image: '🍛',
    attributes: [
      { trait: 'Cuisine', value: 'Thai' },
      { trait: 'Difficulty', value: 'Medium' },
      { trait: 'Servings', value: '4' },
      { trait: 'Health Score', value: '85' },
      { trait: 'Calories', value: '450' }
    ]
  };

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-cyber-pink hover:text-cyber-blue transition-colors mb-8"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </button>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        {/* 3D NFT Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
            transition: 'transform 0.1s ease-out'
          }}
          className="relative"
        >
          <HoloCard className="aspect-square flex items-center justify-center relative overflow-hidden">
            {/* Hologram effect layers */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyber-pink/20 via-cyber-purple/20 to-cyber-blue/20 animate-pulse-slow" />
            
            {/* Rotating rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-8 border-2 border-cyber-pink/30 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-16 border-2 border-cyber-blue/30 rounded-full"
            />
            
            {/* NFT Image */}
            <div className="relative z-10 text-9xl animate-float">
              {nft.image}
            </div>

            {/* Scan lines effect */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="h-full w-full bg-gradient-to-b from-transparent via-cyber-pink/5 to-transparent 
                            animate-pulse-slow" />
            </div>
          </HoloCard>
        </motion.div>

        {/* NFT Details */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl font-bold mb-2 cyber-glow">{nft.name}</h1>
            <p className="text-gray-400">Token ID: #{nft.tokenId}</p>
          </motion.div>

          <HoloCard>
            <h2 className="text-2xl font-bold mb-4 neon-text">Attributes</h2>
            <div className="space-y-3">
              {nft.attributes.map((attr, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex justify-between items-center p-3 glass-panel"
                >
                  <span className="text-gray-400">{attr.trait}</span>
                  <span className="font-bold text-cyber-pink">{attr.value}</span>
                </motion.div>
              ))}
            </div>
          </HoloCard>

          <HoloCard>
            <h2 className="text-2xl font-bold mb-4 neon-text">Contract Details</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Contract Address:</span>
                <span className="font-mono text-cyber-blue">0x1234...5678</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Token Standard:</span>
                <span>ERC-721</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Blockchain:</span>
                <span>Ethereum</span>
              </div>
            </div>
          </HoloCard>

          <div className="flex gap-4">
            <button className="flex-1 cyber-button">
              View on Etherscan
            </button>
            <button className="flex-1 cyber-button">
              Share NFT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
