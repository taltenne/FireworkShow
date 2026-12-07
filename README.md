# 🎆 FireworkShow

A stunning desktop firework simulation application built with Electron, React, and TypeScript. Create mesmerizing firework displays with realistic physics, customizable colors, and interactive controls.

![FireworkShow Demo](https://img.shields.io/badge/status-stable-brightgreen.svg)
![Code Quality](https://img.shields.io/badge/code%20quality-A+-brightgreen.svg)
![Architecture](https://img.shields.io/badge/architecture-SOLID-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Electron](https://img.shields.io/badge/Electron-191970?logo=Electron&logoColor=white)

## ✨ Features

### 🎯 Interactive Fireworks

- **Click-to-Create**: Click anywhere on the canvas to launch fireworks at that location
- **Realistic Physics**: 3D spherical particle distribution with gravity and natural motion
- **Customizable Duration**: Adjust particle lifespan from 1 to 5 seconds

### 🎨 Color Customization

- **Color Picker**: Add custom colors using an intuitive color picker interface
- **Color Management**: Visual color chips with click-to-remove functionality
- **Palette Control**: Support for up to 10 custom colors simultaneously

### 🎉 Celebration Mode

- **Automatic Shows**: Continuous random fireworks across the screen
- **Smart Positioning**: Fireworks spawn at random locations with varied timing
- **Custom Colors**: Uses your selected color palette for celebration displays

### 🛠 Advanced Controls

- **Duration Slider**: Real-time adjustment of particle lifetime
- **Clear All Colors**: Quick reset of color palette
- **Toggle Controls**: Easy celebration mode on/off switching

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20.19+ or 22.12+
- npm

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/taltenne/FireworkShow.git
   cd FireworkShow
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Development Mode**

   ```bash
   # Starts the Vite dev server and launches Electron with hot reload
   npm run dev
   ```

4. **Production Build**

   ```bash
   npm run build   # Type-check and build into out/
   npm run dist    # Package installers into release/
   ```

## 🎮 Usage

### Basic Operations

1. **Launch Fireworks**: Click anywhere on the black canvas
2. **Add Colors**: Use the color picker in the bottom bar to add new colors
3. **Remove Colors**: Click on colored circles to remove them from the palette
4. **Adjust Duration**: Use the slider to change how long particles last
5. **Celebration Mode**: Click "Start Celebration" for continuous automatic fireworks

### Controls Reference

| Control                | Function                               |
| ---------------------- | -------------------------------------- |
| **Mouse Click**        | Launch firework at cursor position     |
| **Color Picker**       | Add new colors to the palette          |
| **Color Chips**        | Click to remove colors                 |
| **Duration Slider**    | Adjust particle lifespan (1-5 seconds) |
| **Clear All**          | Remove all custom colors               |
| **Celebration Button** | Toggle automatic firework mode         |

## 🏗 Architecture

### Clean Code Design

Built with **SOLID principles** and clean architecture patterns for maintainability, extensibility, and testability.

### Project Structure

```text
src/
├── engine/                    # Core firework engine (Clean Architecture)
│   ├── constants.ts           # 🎯 Centralized configuration
│   ├── utils.ts              # 🛠️ Shared utility functions
│   ├── ParticleFactory.ts    # 🏭 Particle creation (Factory pattern)
│   ├── ParticleTypes.ts      # 📋 Type definitions (Single source)
│   ├── Canvas2DRenderer.ts   # 🎨 Rendering system
│   ├── ParticleSystem.ts     # ⚡ Particle management
│   ├── PhysicsEngine.ts      # 🔬 Physics simulation
│   ├── TimeLoop.ts           # ⏱️ Animation loop
│   ├── FireworkController.ts # 🎆 Manual fireworks (42 lines)
│   └── CelebrationController.ts # 🎉 Auto fireworks (87 lines)
├── ui/                        # React components
│   └── BottomBar.tsx         # 🎛️ Control interface
├── styles/                    # CSS styling
└── App.tsx                   # Main application component
```

### Technical Highlights

- **3D Physics Simulation**: Spherical coordinate system for realistic particle distribution
- **Optimized Rendering**: Canvas 2D with pre-rendered per-color glow sprites
- **Real-time Performance**: Efficient particle system with automatic cleanup
- **Responsive Design**: Adaptive canvas sizing with device pixel ratio support
- **Modular Design**: Easy to test, maintain, and extend

## 🛠 Development

### Available Scripts

```bash
npm run dev        # Start Electron with the Vite dev server and hot reload
npm run typecheck  # Type-check main process and renderer
npm run build      # Type-check and build main process and renderer into out/
npm run preview    # Run the production build in Electron
npm run pack       # Build and package an unpacked app into release/
npm run dist       # Build and create distributable installers in release/
```

### Technology Stack

- **Frontend**: React 19, TypeScript 5.9
- **Desktop**: Electron 45
- **Build Tool**: electron-vite 6 (Vite 8)
- **Rendering**: HTML5 Canvas 2D API
- **Physics**: Custom particle physics engine

## 🎨 Customization

The application supports extensive customization through the UI controls and can be extended programmatically:

- **Particle Count**: 200-500 particles per firework (configurable via constants)
- **Physics Parameters**: Gravity, damping, and velocity settings (centralized in `constants.ts`)
- **Visual Effects**: Additive blending, alpha transparency, glow effects
- **Color Palettes**: Unlimited color combinations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Realistic firework physics inspired by real pyrotechnic behavior
- Canvas rendering optimizations for smooth 60fps performance
- Modern React patterns with TypeScript for type safety

---

**Enjoy creating beautiful firework displays!** ✨🎆✨
