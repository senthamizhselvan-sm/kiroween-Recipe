import { motion } from 'framer-motion';
import { Brain, Coins, Sparkles } from 'lucide-react';

export default function WhatWeDoSection() {
  const features = [
    {
      icon: Brain,
      title: 'AI Recipe Generation',
      description: 'Our advanced AI chef creates personalized recipes based on your ingredients, dietary preferences, and cuisine choices.',
      color: 'text-cyber-pink',
      gradient: 'from-cyber-pink to-pink-600'
    },
    {
      icon: Coins,
      title: 'NFT Minting',
      description: 'Transform your recipes and ingredients into unique NFTs on the blockchain, creating digital ownership of culinary creations.',
      color: 'text-cyber-blue',
      gradient: 'from-cyber-blue to-blue-600'
    },
    {
      icon: Sparkles,
      title: 'Cyber-Pantry',
      description: 'Manage your ingredient NFT collection in a futuristic digital pantry with rarity tracking and nutrition insights.',
      color: 'text-cyber-purple',
      gradient: 'from-cyber-purple to-purple-600'
    }
  ];

  return (
    <section id="what-we-do" className="min-h-screen flex items-center py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 cyber-glow">
            What We Do
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Combining cutting-edge AI technology with blockchain to revolutionize 
            how you create, own, and share recipes
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="hologram-card p-8 relative overflow-hidden group"
              >
                {/* Animated background */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 
                             group-hover:opacity-10 transition-opacity duration-500`}
                />

                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                  className="relative z-10"
                >
                  <Icon className={`w-16 h-16 ${feature.color} mx-auto mb-6`} />
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-bold mb-4 relative z-10">
                  {feature.title}
                </h3>
                <p className="text-gray-400 relative z-10">
                  {feature.description}
                </p>

                {/* Hover glow effect */}
                <motion.div
                  className={`absolute -inset-1 bg-gradient-to-r ${feature.gradient} 
                             rounded-2xl blur opacity-0 group-hover:opacity-20 
                             transition-opacity duration-500`}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: '100%', label: 'AI-Powered' },
            { value: 'ERC-721', label: 'NFT Standard' },
            { value: 'Instant', label: 'Generation' },
            { value: 'Unlimited', label: 'Recipes' }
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
