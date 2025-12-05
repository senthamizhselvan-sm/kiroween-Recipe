// Sound feedback utility for cyber UI interactions

class SoundManager {
  constructor() {
    this.enabled = true;
    this.volume = 0.3;
  }

  // Create audio context for web audio API
  createBeep(frequency, duration, type = 'sine') {
    if (!this.enabled) return;
    
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = type;
      gainNode.gain.value = this.volume;

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + duration);
    } catch (error) {
      console.warn('Audio not supported:', error);
    }
  }

  hover() {
    this.createBeep(800, 0.05, 'sine');
  }

  click() {
    this.createBeep(1200, 0.08, 'square');
  }

  success() {
    this.createBeep(1000, 0.1, 'sine');
    setTimeout(() => this.createBeep(1200, 0.1, 'sine'), 100);
  }

  error() {
    this.createBeep(400, 0.15, 'sawtooth');
  }

  toggle() {
    this.createBeep(600, 0.05, 'triangle');
  }

  collect() {
    this.createBeep(1500, 0.05, 'sine');
  }

  setEnabled(enabled) {
    this.enabled = enabled;
  }

  setVolume(volume) {
    this.volume = Math.max(0, Math.min(1, volume));
  }
}

export const soundManager = new SoundManager();
