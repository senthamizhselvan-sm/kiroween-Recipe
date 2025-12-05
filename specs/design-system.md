# Design System - Crypto-Recipe Lab

## Color Palette

### Primary Colors
```css
--cyber-pink: #ff006e
--cyber-blue: #00f5ff
--cyber-purple: #8338ec
--cyber-dark: #0a0a0f
--cyber-darker: #050508
```

### Gradients
```css
--neon-gradient: linear-gradient(90deg, #ff006e 0%, #8338ec 50%, #00f5ff 100%)
--cyber-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%)
```

### Rarity Colors
- Common: Gray (#6b7280)
- Uncommon: Green (#10b981)
- Rare: Blue (#3b82f6)
- Epic: Purple (#a855f7)
- Legendary: Gold (#f59e0b)

## Typography

### Font Family
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif
```

### Font Sizes
- Hero: 4rem (64px)
- H1: 3rem (48px)
- H2: 2rem (32px)
- H3: 1.5rem (24px)
- Body: 1rem (16px)
- Small: 0.875rem (14px)

### Font Weights
- Regular: 400
- Medium: 500
- Bold: 700

## Components

### Glass Panel
```css
.glass-panel {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
}
```

### Neon Border
```css
.neon-border {
  border: 2px solid #ff006e;
  box-shadow: 0 0 15px rgba(255, 0, 110, 0.5);
}
```

### Cyber Button
```css
.cyber-button {
  background: linear-gradient(to right, #ff006e, #8338ec);
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  font-weight: bold;
  transition: all 0.3s;
}

.cyber-button:hover {
  box-shadow: 0 0 20px rgba(255, 0, 110, 0.8);
  transform: scale(1.05);
}
```

### Hologram Card
```css
.hologram-card {
  background: linear-gradient(135deg, rgba(131, 56, 236, 0.1), rgba(0, 245, 255, 0.1));
  position: relative;
  overflow: hidden;
}

.hologram-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.1) 50%, transparent 70%);
  animation: shimmer 3s infinite;
}
```

## Animations

### Glow Effect
```css
@keyframes glow {
  0% { box-shadow: 0 0 5px #ff006e, 0 0 10px #ff006e; }
  100% { box-shadow: 0 0 10px #ff006e, 0 0 20px #ff006e, 0 0 30px #ff006e; }
}
```

### Float Effect
```css
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}
```

### Shimmer Effect
```css
@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
```

## Text Effects

### Cyber Glow
```css
.cyber-glow {
  text-shadow: 
    0 0 10px rgba(255, 0, 110, 0.8),
    0 0 20px rgba(255, 0, 110, 0.6),
    0 0 30px rgba(255, 0, 110, 0.4);
}
```

### Neon Text
```css
.neon-text {
  text-shadow: 
    0 0 5px rgba(0, 245, 255, 0.8),
    0 0 10px rgba(0, 245, 255, 0.6);
}
```

## Spacing Scale
- xs: 0.25rem (4px)
- sm: 0.5rem (8px)
- md: 1rem (16px)
- lg: 1.5rem (24px)
- xl: 2rem (32px)
- 2xl: 3rem (48px)

## Border Radius
- sm: 0.25rem (4px)
- md: 0.5rem (8px)
- lg: 1rem (16px)
- xl: 1.5rem (24px)
- full: 9999px

## Shadows
- sm: 0 1px 2px rgba(0, 0, 0, 0.05)
- md: 0 4px 6px rgba(0, 0, 0, 0.1)
- lg: 0 10px 15px rgba(0, 0, 0, 0.1)
- neon: 0 0 20px rgba(255, 0, 110, 0.5)

## Breakpoints
- sm: 640px
- md: 768px
- lg: 1024px
- xl: 1280px
- 2xl: 1536px

## Icons
- Library: Lucide React
- Size: 24px default
- Stroke width: 2px
- Color: Inherit from parent

## Loading States
- Reactor animation for AI processing
- Skeleton screens for data loading
- Pulse animation for placeholders
- Spinner for quick actions

## Accessibility
- Minimum contrast ratio: 4.5:1
- Focus indicators: 2px solid cyber-pink
- Keyboard navigation support
- ARIA labels on interactive elements
- Alt text for all images
