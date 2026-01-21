# 🕉️ Sanātana Dharma - Digital Museum of Hinduism

A breathtaking, fully interactive single-page application showcasing the cosmic hierarchy of Hindu deities. Experience the divine through a modern, cinematic lens that blends ancient wisdom with cutting-edge web design.

## ✨ Features

### **Cosmic Hierarchy UI**
- **Hero Section**: Sacred Om symbol with parallax cosmic background
- **Trimurti Section**: Three massive pillar cards for Brahma, Vishnu, and Shiva with hover-expand interactions
- **Tridevi Section**: Horizontal glassmorphism cards for the Divine Feminine trinity
- **Dashavatara Section**: Horizontal scroll carousel showcasing Vishnu's 10 incarnations
- **Vedic Deities Section**: Masonry grid with category filtering for gods and goddesses

### **Visual Design**
- 🌌 **Deep Cosmic Black** background with animated stars and nebulae
- ✨ **Shooting Stars** animation across the sky
- 💫 **Aurora Borealis** effects at the top
- 🎨 **Glassmorphism** cards with frosted glass aesthetics
- 🌟 **Sacred Typography** using Cinzel and Lato fonts
- 🔆 **Dynamic Glows** matching each deity's aura

### **Interactions**
- 🖱️ **Hover Expand**: Trimurti pillars expand to 60% width on hover
- 👆 **Click Details**: Opens comprehensive modals with deity information
- ⌨️ **Keyboard Navigation**: ESC key to close modals
- 📜 **Horizontal Scroll**: Smooth avatar carousel experience
- 🔍 **Category Filter**: Filter deities by Vedic Gods, Sons of Shiva, Planetary

## 🎭 Sections

### 1. Hero Section
Sacred Om symbol with animated cosmic background and "Sanātana Dharma: The Eternal Law" headline.

### 2. The Trimurti (Cosmic Trinity)
- **Brahma** (Pink) - The Creator
- **Vishnu** (Blue) - The Preserver  
- **Shiva** (Purple) - The Destroyer

### 3. The Tridevi (Divine Feminine)
- **Saraswati** (White) - Goddess of Wisdom 🦢
- **Lakshmi** (Gold) - Goddess of Wealth 🪷
- **Parvati** (Orange) - Goddess of Power 🦁

### 4. Dashavatara (Ten Incarnations of Vishnu)
1. Matsya (Fish) 🐟
2. Kurma (Tortoise) 🐢
3. Varaha (Boar) 🐗
4. Narasimha (Man-Lion) 🦁
5. Vamana (Dwarf) 👤
6. Parashurama (Warrior-Sage) 🪓
7. Rama (Perfect King) 🏹
8. Krishna (Divine Cowherd) 🪈
9. Buddha (Enlightened) ☸️
10. Kalki (Future Warrior) 🐴

### 5. Vedic & Puranic Deities
- Ganesha (Remover of Obstacles) 🐘
- Hanuman (Divine Servant) 🐒
- Indra (King of Gods) ⚡
- Agni (Fire God) 🔥
- Surya (Sun God) ☀️
- Kartikeya (God of War) 🗡️
- Yama (God of Death) ⚖️
- Varuna (God of Waters) 🌊

## 🛠️ Technologies

- **React 18** - Modern UI framework
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Advanced animations & transitions
- **Vite** - Lightning-fast build tool

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will start at `http://localhost:5173`

## 📂 Project Structure

```
src/
├── components/
│   ├── CosmicBackground.jsx      # Animated starfield with shooting stars
│   ├── HeroSection.jsx           # Sacred Om hero section
│   ├── TrimurtiSection.jsx       # 3-pillar expandable layout
│   ├── TrideviSection.jsx        # Feminine trinity cards
│   ├── DashavataraSection.jsx    # Avatar carousel
│   ├── VedicDeitiesSection.jsx   # Filterable deity grid
│   └── UniversalDeityModal.jsx   # Detailed deity information
├── data/
│   └── pantheonData.js           # Complete deity database
├── App.jsx                       # Main application
├── main.jsx                      # React entry point
└── index.css                     # Global styles
```

## 🎯 Key Design Patterns

### Trimurti Pillar Interaction
Using Framer Motion's `layout` prop, pillars smoothly expand from 33.3% to 60% width on hover, creating a cinematic split-screen effect.

### Horizontal Avatar Scroll
The Dashavatara section uses overflow-x with hidden scrollbar for a smooth, app-like carousel experience.

### Universal Modal System
A single modal component intelligently renders different layouts based on deity type (Trimurti/Tridevi/Avatar/Vedic).

### Category Filtering
AnimatePresence with layout animations creates smooth transitions when filtering the deity grid.

## 🌟 Advanced Features

- **Parallax Effects**: Background nebulae move at different speeds
- **Breathing Animations**: Sacred symbols pulse rhythmically
- **Staggered Entrances**: Elements fade in sequentially for drama
- **Responsive Typography**: Font sizes scale perfectly across devices
- **Accessibility**: Full keyboard navigation and focus states

## 📱 Responsive Design

- **Desktop**: Full pillar layout with hover effects
- **Tablet**: Stacked sections with maintained animations
- **Mobile**: Vertical card layouts with touch-optimized interactions

## 🙏 Cultural Accuracy

All content has been carefully researched to represent Hindu mythology accurately and respectfully, including:
- Correct Sanskrit names and spellings
- Authentic deity attributes and relationships
- Traditional symbols and associations

## 📝 License

This project is open source and available under the MIT License.

## 🌌 Inspiration

> "Whenever dharma declines and adharma rises, the Lord descends to restore balance."
> — Bhagavad Gita

---

✨ **Where Ancient Wisdom Meets Modern Design** ✨
