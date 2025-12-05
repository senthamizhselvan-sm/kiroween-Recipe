import { createContext, useContext, useState, useEffect } from 'react';

const SoundContext = createContext();

export function SoundProvider({ children }) {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('soundSettings');
    return saved ? JSON.parse(saved) : {
      enabled: true,
      volume: 0.3,
      hoverEnabled: true,
      clickEnabled: true,
      backgroundMusic: false
    };
  });

  useEffect(() => {
    localStorage.setItem('soundSettings', JSON.stringify(settings));
  }, [settings]);

  const playSound = (frequency, duration, type = 'sine') => {
    if (!settings.enabled) return;
    
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = type;
      gainNode.gain.value = settings.volume;

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + duration);
    } catch (error) {
      console.warn('Audio not supported:', error);
    }
  };

  const sounds = {
    hover: () => settings.hoverEnabled && playSound(800, 0.05, 'sine'),
    click: () => settings.clickEnabled && playSound(1200, 0.08, 'square'),
    success: () => {
      playSound(1000, 0.1, 'sine');
      setTimeout(() => playSound(1200, 0.1, 'sine'), 100);
    },
    error: () => playSound(400, 0.15, 'sawtooth'),
    toggle: () => playSound(600, 0.05, 'triangle'),
    collect: () => playSound(1500, 0.05, 'sine'),
    notification: () => {
      playSound(800, 0.1, 'sine');
      setTimeout(() => playSound(1000, 0.1, 'sine'), 100);
      setTimeout(() => playSound(1200, 0.1, 'sine'), 200);
    }
  };

  const updateSettings = (newSettings) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const toggleSound = () => {
    setSettings(prev => ({ ...prev, enabled: !prev.enabled }));
  };

  return (
    <SoundContext.Provider value={{ settings, updateSettings, toggleSound, sounds }}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error('useSound must be used within SoundProvider');
  }
  return context;
}
