# 🎨 Complete Style Guide - Crypto-Recipe Lab

## 📋 Table of Contents
1. [Color System](#color-system)
2. [Typography & Text Effects](#typography--text-effects)
3. [Component Styles](#component-styles)
4. [Page-by-Page Breakdown](#page-by-page-breakdown)
5. [Animations & Effects](#animations--effects)
6. [Utility Classes](#utility-classes)

---

## 🎨 Color System

### Primary Colors (Cyberpunk Theme)
```javascript
colors: {
  cyber: {
    pink: '#ff006e',      // Neon pink - primary accent
    blue: '#00f5ff',      // Cyan blue - secondary accent
    purple: '#8338ec',    // Electric purple - tertiary accent
    dark: '#0a0a0f',      // Dark background
    darker: '#050508',    // Darker background (body)
  }
}
```

### Usage Examples
- **Pink**: Primary buttons, highlights, important text
- **Blue**: Secondary elements, links, info displays
- **Purple**: Gradients, mixed accents, borders
- **Dark/Darker**: Backgrounds, panels, cards

---

## ✨ Typography & Text Effects

### 1. Cyber Glow (Main Headings)
```css
.cyber-glow {
  text-shadow: 
    0 0 10px rgba(255, 0, 110, 0.8),
    0 0 20px rgba(255, 0, 110, 0.6),
    0 0 30px rgba(255, 0, 110, 0.4);
}
```
**Used for**: Page titles, hero headings
**Example**: "Crypto-Recipe Lab", "Generate Your Recipe"

### 2. Neon Text (Subheadings)
```css
.neon-text {
  text-shadow: 
    0 0 5px rgba(0, 245, 255, 0.8),
    0 0 10px rgba(0, 245, 255, 0.6);
}
```
**Used for**: Section headings, card titles
**Example**: "Ingredients", "Nutrition", "Instructions"

---

## 🧩 Component Styles

### 1. Glass Panel
```css
.glass-panel {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
}
```
**Purpose**: Semi-transparent containers with blur effect
**Used in**: Stats cards, ingredient items, small info boxes

### 2. Hologram Card
```css
.hologram-card {
  /* Glass panel base */
  background: linear-gradient(135deg, 
    rgba(131, 56, 236, 0.1) 0%, 
    rgba(0, 245, 255, 0.1) 100%);
  position: relative;
  overflow: hidden;
}

.hologram-card::before {
  content: '';
  position: absolute;
  inset: 0;
  opacity: 0.2;
  background: linear-gradient(45deg, 
    transparent 30%, 
    rgba(255, 255, 255, 0.1) 50%, 
    transparent 70%);
  animation: shimmer 3s infinite;
}
```
**Purpose**: Main content containers with shimmer effect
**Used in**: Recipe cards, form panels, major sections

### 3. Cyber Button
```css
.cyber-button {
  padding: 0.75rem 1.5rem;
  background: linear-gradient(to right, #ff006e, #8338ec);
  border-radius: 0.5rem;
  font-weight: bold;
  transition: all 0.3s;
}

.cyber-button:hover {
  box-shadow: 0 0 20px rgba(255, 0, 110, 0.8);
  transform: scale(1.05);
}
```
**Purpose**: Primary action buttons with glow effect
**Used in**: Generate, Mint, Connect Wallet buttons

### 4. Neon Border
```css
.neon-border {
  border: 2px solid #ff006e;
  box-shadow: 0 0 15px rgba(255, 0, 110, 0.5);
}
```
**Purpose**: Highlighted borders with glow
**Used in**: Selected items, active states

---

## 📄 Page-by-Page Breakdown

### 🏠 HOME PAGE (`Home.jsx`)

#### Layout Structure
```
Container (mx-auto, px-4, py-12)
  └─ Floating Ingredients (absolute positioned)
  └─ Hero Section (max-w-4xl, mx-auto, text-center)
      ├─ Title (text-7xl, cyber-glow)
      ├─ Subtitle (text-2xl, neon-text)
      ├─ Feature Cards Grid (grid md:grid-cols-3)
      ├─ CTA Button (HoloButton)
      └─ Steps Grid (grid md:grid-cols-4)
```

#### Key Styles
```jsx
// Floating ingredients
<motion.div
  className="absolute text-6xl animate-float"
  style={{ left: '10%', top: '20%' }}
>
  🥑
</motion.div>

// Hero title
<h1 className="text-7xl font-bold mb-6 cyber-glow">
  Crypto-Recipe Lab
</h1>

// Feature cards
<div className="hologram-card p-6">
  <ChefHat className="w-12 h-12 text-cyber-pink mx-auto mb-4" />
  <h3 className="text-xl font-bold mb-2">AI Recipe Generation</h3>
  <p className="text-gray-400">Description...</p>
</div>

// Steps
<div className="glass-panel p-4">
  <div className="text-3xl font-bold text-cyber-pink mb-2">1</div>
  <h4 className="font-bold mb-1">Connect Wallet</h4>
  <p className="text-sm text-gray-400">Link your MetaMask</p>
</div>
```

#### Animations
- **Floating ingredients**: `animate-float` (3s ease-in-out infinite)
- **Hero fade-in**: `initial={{ opacity: 0, y: -50 }}` → `animate={{ opacity: 1, y: 0 }}`
- **Staggered cards**: Delay increases per card (0.5s, 0.8s, 1.2s)

---

### 🧪 GENERATE PAGE (`Generate.jsx`)

#### Layout Structure
```
Container
  └─ Form Grid (grid md:grid-cols-2)
      ├─ Left Panel (HoloCard)
      │   ├─ Ingredients Textarea
      │   ├─ Cuisine Select
      │   └─ Servings Input
      └─ Right Panel (HoloCard)
          ├─ Dietary Preferences Grid
          └─ Selected Preferences Display
  └─ Generate Button (center)
```

#### Key Styles
```jsx
// Ingredients textarea
<textarea
  className="w-full h-32 bg-cyber-dark bg-opacity-50 
             border border-cyber-pink border-opacity-30 
             rounded-lg p-4 text-white placeholder-gray-500 
             focus:outline-none focus:border-cyber-pink"
/>

// Dietary preference buttons
<motion.button
  className={`p-3 rounded-lg border-2 transition-all ${
    selected
      ? 'border-cyber-pink bg-cyber-pink bg-opacity-20 text-cyber-pink'
      : 'border-gray-600 bg-cyber-dark bg-opacity-30 text-gray-400'
  }`}
>
  Vegetarian
</motion.button>

// Selected tags
<span className="px-3 py-1 bg-cyber-pink bg-opacity-20 
                 rounded-full text-sm">
  Vegan
</span>
```

#### Loading States
```jsx
// Loading reactor display
<HoloCard className="max-w-2xl mx-auto">
  <LoadingReactor message="AI Chef is cooking up your recipe..." />
</HoloCard>
```

**Loading Messages**:
- `generating`: "AI Chef is cooking up your recipe..."
- `analyzing`: "Analyzing nutritional data..."
- `minting`: "Preparing NFT metadata..."

---

### 📊 RECIPE RESULT PAGE (`RecipeResult.jsx`)

#### Layout Structure
```
Container
  └─ Header (text-center)
      ├─ Recipe Title (text-6xl, cyber-glow)
      └─ Meta Info (Clock, Users, Flame icons)
  └─ Content Grid (grid md:grid-cols-2)
      ├─ Ingredients Card (HoloCard)
      └─ Nutrition Card (HoloCard + Chart)
  └─ Instructions Card (HoloCard)
  └─ Ingredient NFT Orbs (flex-wrap)
  └─ Mint Button (center)
```

#### Key Styles
```jsx
// Recipe title
<h1 className="text-6xl font-bold mb-4 cyber-glow">
  {recipe.title}
</h1>

// Meta info icons
<span className="flex items-center gap-2">
  <Clock className="w-5 h-5 text-cyber-pink" />
  {recipe.prepTime + recipe.cookTime} min
</span>

// Ingredient items (staggered animation)
<motion.div
  initial={{ opacity: 0, x: -20 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ delay: i * 0.1 }}
  className="flex justify-between items-center p-3 glass-panel"
>
  <span className="font-medium">{ing.name}</span>
  <span className="text-cyber-pink">{ing.amount} {ing.unit}</span>
</motion.div>

// Nutrition stats
<div className="glass-panel p-4 text-center">
  <div className="text-3xl font-bold text-cyber-pink">
    {nutrition.totalNutrition.calories}
  </div>
  <div className="text-sm text-gray-400">Calories</div>
</div>

// Instruction steps
<div className="flex gap-4">
  <div className="flex-shrink-0 w-8 h-8 rounded-full 
                  bg-gradient-to-br from-cyber-pink to-cyber-purple 
                  flex items-center justify-center font-bold">
    {i + 1}
  </div>
  <p className="flex-1 pt-1">{step}</p>
</div>
```

#### Chart Styling
```jsx
<ResponsiveContainer width="100%" height={200}>
  <RadialBarChart data={nutritionChartData}>
    <RadialBar dataKey="value" />
    <Legend />
  </RadialBarChart>
</ResponsiveContainer>

// Chart data colors
const nutritionChartData = [
  { name: 'Protein', value: 30, fill: '#ff006e' },  // cyber-pink
  { name: 'Carbs', value: 50, fill: '#8338ec' },    // cyber-purple
  { name: 'Fat', value: 20, fill: '#00f5ff' }       // cyber-blue
];
```

---

### 🗄️ PANTRY PAGE (`Pantry.jsx`)

#### Layout Structure
```
Container
  └─ Title (text-5xl, cyber-glow)
  └─ Filter Buttons (flex, gap-4)
  └─ Stats Grid (grid md:grid-cols-4)
  └─ Inventory Grid (grid md:grid-cols-3 lg:grid-cols-4)
```

#### Key Styles
```jsx
// Filter buttons
<motion.button
  className={`px-6 py-2 rounded-lg border-2 transition-all ${
    active
      ? 'border-cyber-pink bg-cyber-pink bg-opacity-20 text-cyber-pink'
      : 'border-gray-600 bg-cyber-dark bg-opacity-30 text-gray-400'
  }`}
>
  Vegetable
</motion.button>

// Stats cards
<HoloCard className="text-center">
  <div className="text-4xl font-bold text-cyber-pink">
    {pantryItems.length}
  </div>
  <div className="text-gray-400">Total Items</div>
</HoloCard>

// Inventory item card
<HoloCard className="relative overflow-hidden">
  {/* Rarity badge */}
  <div className="absolute top-2 right-2 px-2 py-1 rounded-full 
                  text-xs font-bold bg-gradient-to-r from-yellow-500 to-orange-500">
    Legendary
  </div>
  
  {/* Item image */}
  <div className="w-full h-32 rounded-lg mb-4 
                  bg-gradient-to-br from-yellow-500 to-orange-500
                  flex items-center justify-center text-5xl">
    🥘
  </div>
  
  {/* Details */}
  <h3 className="text-xl font-bold mb-2">{item.name}</h3>
  
  {/* Stats grid */}
  <div className="grid grid-cols-2 gap-2 text-sm">
    <div className="glass-panel p-2 text-center">
      <div className="font-bold text-cyber-pink">{item.quantity}</div>
      <div className="text-xs text-gray-400">Qty</div>
    </div>
  </div>
</HoloCard>
```

#### Rarity System
```javascript
const rarityColors = {
  1: 'from-gray-500 to-gray-600',      // Common
  2: 'from-green-500 to-green-600',    // Uncommon
  3: 'from-blue-500 to-blue-600',      // Rare
  4: 'from-purple-500 to-purple-600',  // Epic
  5: 'from-yellow-500 to-orange-500'   // Legendary
};

const rarityLabels = {
  1: 'Common',
  2: 'Uncommon',
  3: 'Rare',
  4: 'Epic',
  5: 'Legendary'
};
```

---

### 🎴 NFT VIEWER PAGE (`NFTViewer.jsx`)

#### Layout Structure
```
Container
  └─ Back Button
  └─ Grid (grid md:grid-cols-2)
      ├─ 3D NFT Card (interactive)
      └─ Details Panel
          ├─ Title & Token ID
          ├─ Attributes Card
          ├─ Contract Details Card
          └─ Action Buttons
```

#### Key Styles
```jsx
// 3D rotating card
<motion.div
  onMouseMove={handleMouseMove}
  onMouseLeave={handleMouseLeave}
  style={{
    transform: `perspective(1000px) 
                rotateX(${rotation.x}deg) 
                rotateY(${rotation.y}deg)`,
    transition: 'transform 0.1s ease-out'
  }}
>
  <HoloCard className="aspect-square">
    {/* Hologram layers */}
    <div className="absolute inset-0 
                    bg-gradient-to-br from-cyber-pink/20 
                    via-cyber-purple/20 to-cyber-blue/20 
                    animate-pulse-slow" />
    
    {/* Rotating rings */}
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 20, repeat: Infinity }}
      className="absolute inset-8 border-2 
                 border-cyber-pink/30 rounded-full"
    />
    
    {/* NFT image */}
    <div className="relative z-10 text-9xl animate-float">
      🍛
    </div>
    
    {/* Scan lines */}
    <div className="absolute inset-0 pointer-events-none">
      <div className="h-full w-full 
                      bg-gradient-to-b from-transparent 
                      via-cyber-pink/5 to-transparent 
                      animate-pulse-slow" />
    </div>
  </HoloCard>
</motion.div>

// Attributes list
<motion.div
  initial={{ opacity: 0, x: 20 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ delay: i * 0.1 }}
  className="flex justify-between items-center p-3 glass-panel"
>
  <span className="text-gray-400">{attr.trait}</span>
  <span className="font-bold text-cyber-pink">{attr.value}</span>
</motion.div>
```

#### 3D Interaction Logic
```javascript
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
```

---

## 🎬 Animations & Effects

### 1. Float Animation
```css
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}
```
**Used for**: Floating ingredients, NFT orbs, hologram elements

### 2. Glow Animation
```css
@keyframes glow {
  0% { box-shadow: 0 0 5px #ff006e, 0 0 10px #ff006e; }
  100% { box-shadow: 0 0 10px #ff006e, 0 0 20px #ff006e, 0 0 30px #ff006e; }
}

.animate-glow {
  animation: glow 2s ease-in-out infinite alternate;
}
```
**Used for**: Buttons, active elements, highlights

### 3. Shimmer Animation
```css
@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
```
**Used for**: Hologram card shine effect

### 4. Framer Motion Variants

#### Fade In Up
```javascript
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
```

#### Scale In
```javascript
initial={{ opacity: 0, scale: 0.8 }}
animate={{ opacity: 1, scale: 1 }}
transition={{ delay: index * 0.05 }}
```

#### Stagger Children
```javascript
{items.map((item, i) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: i * 0.1 }}
  >
    {item}
  </motion.div>
))}
```

#### Hover Effects
```javascript
whileHover={{ scale: 1.05, rotate: 2 }}
whileTap={{ scale: 0.95 }}
```

---

## 🛠️ Utility Classes Reference

### Spacing
- `container mx-auto px-4 py-12` - Standard page container
- `max-w-4xl mx-auto` - Centered content (medium)
- `max-w-6xl mx-auto` - Centered content (large)
- `gap-4`, `gap-6`, `gap-8` - Grid/flex gaps

### Grids
- `grid md:grid-cols-2` - 2 columns on medium+
- `grid md:grid-cols-3` - 3 columns on medium+
- `grid md:grid-cols-4` - 4 columns on medium+
- `grid md:grid-cols-3 lg:grid-cols-4` - Responsive grid

### Text Sizes
- `text-7xl` - Hero titles (72px)
- `text-6xl` - Page titles (60px)
- `text-5xl` - Section titles (48px)
- `text-3xl` - Card titles (30px)
- `text-2xl` - Subheadings (24px)
- `text-xl` - Large text (20px)

### Colors
- `text-cyber-pink` - Pink text
- `text-cyber-blue` - Blue text
- `text-cyber-purple` - Purple text
- `text-gray-400` - Muted text
- `bg-cyber-dark` - Dark background
- `bg-opacity-50` - 50% opacity

### Borders & Shadows
- `border border-cyber-pink` - Pink border
- `border-opacity-30` - 30% border opacity
- `rounded-lg` - Large border radius
- `rounded-full` - Fully rounded
- `shadow-lg` - Large shadow

### Gradients
- `bg-gradient-to-r from-cyber-pink to-cyber-purple` - Horizontal gradient
- `bg-gradient-to-br from-cyber-pink to-cyber-blue` - Diagonal gradient

---

## 📦 Component Props & Usage

### HoloButton
```jsx
<HoloButton 
  onClick={handleClick}
  disabled={false}
  className="text-xl px-12 py-4"
>
  Button Text
</HoloButton>
```

### HoloCard
```jsx
<HoloCard className="max-w-2xl mx-auto">
  <h2 className="text-2xl font-bold mb-4 neon-text">Title</h2>
  <p>Content...</p>
</HoloCard>
```

### LoadingReactor
```jsx
<LoadingReactor message="AI Chef is cooking..." />
```

### NFTOrb
```jsx
<NFTOrb 
  ingredient={{ name: 'Tomato', emoji: '🍅' }}
  index={0}
/>
```

---

## 🎯 Design Principles

### 1. Cyberpunk Aesthetic
- **Dark backgrounds** with neon accents
- **Glowing effects** on interactive elements
- **Glassmorphism** for depth and layering
- **Neon gradients** (pink → purple → blue)

### 2. Smooth Animations
- **Framer Motion** for all transitions
- **Staggered animations** for lists
- **Hover effects** on all interactive elements
- **Loading states** with reactor animation

### 3. Visual Hierarchy
- **Large glowing titles** for pages
- **Neon text** for section headings
- **Glass panels** for grouped content
- **Color coding** for different data types

### 4. Responsive Design
- **Mobile-first** approach
- **Grid layouts** that adapt to screen size
- **Flexible spacing** with Tailwind utilities
- **Touch-friendly** button sizes

---

## 🚀 Quick Reference

### Most Used Combinations

#### Page Title
```jsx
<h1 className="text-5xl font-bold mb-8 text-center cyber-glow">
  Page Title
</h1>
```

#### Section Heading
```jsx
<h2 className="text-2xl font-bold mb-4 neon-text">
  Section Title
</h2>
```

#### Primary Button
```jsx
<HoloButton className="text-xl px-12 py-4">
  Action Text
</HoloButton>
```

#### Content Card
```jsx
<HoloCard>
  <h2 className="text-2xl font-bold mb-4 neon-text">Title</h2>
  <div className="space-y-3">
    {/* Content */}
  </div>
</HoloCard>
```

#### Stat Display
```jsx
<div className="glass-panel p-4 text-center">
  <div className="text-3xl font-bold text-cyber-pink">42</div>
  <div className="text-sm text-gray-400">Label</div>
</div>
```

---

**Last Updated**: December 5, 2025  
**Framework**: React + Tailwind + Framer Motion  
**Theme**: Cyberpunk Neon
