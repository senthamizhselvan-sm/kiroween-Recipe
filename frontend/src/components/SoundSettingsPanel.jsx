import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Play } from 'lucide-react';
import { useState } from 'react';
import { useSound } from '../context/SoundContext';

export default function SoundSettingsPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const { settings, updateSettings, toggleSound, sounds } = useSound();

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => {
          sounds.click();
          setIsOpen(!isOpen);
        }}
        className="p-3 rounded-lg glass-panel hover:border-cyber-blue hover:border-2 transition-all"
      >
        {settings.enabled ? (
          <Volume2 className="w-5 h-5 text-cyber-blue" />
        ) : (
          <VolumeX className="w-5 h-5 text-gray-400" />
        )}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute right-0 mt-2 w-64 hologram-card p-4 z-50"
          >
            <h3 className="font-bold mb-4 neon-text">Sound Settings</h3>

            {/* Master Toggle */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm">Sound Effects</span>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  toggleSound();
                  sounds.toggle();
                }}
                className={`w-12 h-6 rounded-full transition-colors ${
                  settings.enabled ? 'bg-cyber-pink' : 'bg-gray-600'
                }`}
              >
                <motion.div
                  animate={{ x: settings.enabled ? 24 : 0 }}
                  className="w-6 h-6 bg-white rounded-full"
                />
              </motion.button>
            </div>

            {/* Volume Slider */}
            <div className="mb-4">
              <label className="text-sm block mb-2">
                Volume: {Math.round(settings.volume * 100)}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={settings.volume * 100}
                onChange={(e) => {
                  updateSettings({ volume: e.target.value / 100 });
                }}
                className="w-full accent-cyber-pink"
                disabled={!settings.enabled}
              />
            </div>

            {/* Hover Sounds */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm">Hover Sounds</span>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  updateSettings({ hoverEnabled: !settings.hoverEnabled });
                  sounds.toggle();
                }}
                className={`w-12 h-6 rounded-full transition-colors ${
                  settings.hoverEnabled ? 'bg-cyber-blue' : 'bg-gray-600'
                }`}
                disabled={!settings.enabled}
              >
                <motion.div
                  animate={{ x: settings.hoverEnabled ? 24 : 0 }}
                  className="w-6 h-6 bg-white rounded-full"
                />
              </motion.button>
            </div>

            {/* Click Sounds */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm">Click Sounds</span>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  updateSettings({ clickEnabled: !settings.clickEnabled });
                  sounds.toggle();
                }}
                className={`w-12 h-6 rounded-full transition-colors ${
                  settings.clickEnabled ? 'bg-cyber-purple' : 'bg-gray-600'
                }`}
                disabled={!settings.enabled}
              >
                <motion.div
                  animate={{ x: settings.clickEnabled ? 24 : 0 }}
                  className="w-6 h-6 bg-white rounded-full"
                />
              </motion.button>
            </div>

            {/* Preview Button */}
            <button
              onClick={() => sounds.notification()}
              disabled={!settings.enabled}
              className="w-full cyber-button py-2 text-sm flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4" />
              Preview Sound
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
