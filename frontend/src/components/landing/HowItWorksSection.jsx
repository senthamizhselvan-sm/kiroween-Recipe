import { motion } from 'framer-motion';
import { ChefHat, Sparkles, Wallet, ArrowRight } from 'lucide-react';

export default function HowItWorksSection() {
  const steps = [
    {
      number: 1,
      icon: Wallet,
      title: 'Connect Wallet',
      description: 'Link your MetaMask wallet to get started with blockchain-powered cooking',
      color: 'text-cyber-pink',
      delay: 0
    },
    {
      number: 2,
      icon: ChefHat,
      title: 'Generate Recipe',
      description: 'Enter ingredients and preferences, let AI create your perfect dish',
      color: 'text-cyber-blue',
      delay: 0.2
    },
    {
      number: 3,
      icon: Sparkles,
      title: 'Mint NFTs',
      description: 'Transform ingredients and recipes into unique blockchain assets',
      color: 'text-cyber-purple',
      delay: 0.4
    }
  ];

  return (
    <section id="how-it-works" className="min-h-screen flex items-center py-20 px-4 bg-cyber-dark bg-opacity-30">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 cyber-glow">
            How It Works
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Three simple steps to create, mint, and own your culinary masterpieces
          </p>
        </motion.div>

        {/* Desktop flow */}
        <div className="hidden md:flex items-center justify-between mb-16">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} className="flex items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: step.delay, duration: 0.5 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="relative"
                >
                  {/* Step card */}
                  <div className="hologram-card p-8 w-64 text-center">
                    {/* Number badge */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                      className={`w-16 h-16 rounded-full bg-gradient-to-br from-cyber-pink to-cyber-purple 
                                 flex items-center justify-center text-2xl font-bold mx-auto mb-4`}
                    >
                      {step.number}
                    </motion.div>

                    {/* Icon */}
                    <Icon className={`w-12 h-12 ${step.color} mx-auto mb-4`} />

                    {/* Title */}
                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-400">{step.description}</p>
                  </div>

                  {/* Glow effect */}
                  <motion.div
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -inset-2 bg-gradient-to-r from-cyber-pink to-cyber-purple 
                             rounded-2xl blur-xl opacity-30"
                  />
                </motion.div>

                {/* Arrow between steps */}
                {i < steps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: step.delay + 0.3 }}
                    className="mx-4"
                  >
                    <ArrowRight className="w-8 h-8 text-cyber-blue" />
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile flow */}
        <div className="md:hidden space-y-8">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: step.delay }}
                className="hologram-card p-6"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br from-cyber-pink to-cyber-purple 
                                 flex items-center justify-center text-xl font-bold flex-shrink-0`}>
                    {step.number}
                  </div>
                  <div className="flex-1">
                    <Icon className={`w-10 h-10 ${step.color} mb-3`} />
                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-400">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive demo preview */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="glass-panel p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold neon-text mb-4">
              Ready to Start?
            </h3>
            <p className="text-gray-400 mb-6">
              Join thousands of users creating and minting recipes on the blockchain
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="cyber-button text-lg px-8 py-3"
            >
              Try It Now →
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
