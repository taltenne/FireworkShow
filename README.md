# Firework Show

A desktop firework simulator built with Electron, React and TypeScript.

## Features

- Click anywhere on the canvas to launch a firework.
- Pick up to 10 colors. Click a color chip to remove it, or use **Clear All**.
- Set particle lifetime from 1 to 5 seconds.
- Celebration mode launches fireworks automatically at random positions.

With no colors selected, manual fireworks use a default palette and celebration mode picks random colors.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Getting started

```bash
git clone https://github.com/taltenne/FireworkShow.git
cd FireworkShow
npm install
npm run dev
```

`npm run dev` starts the Vite dev server and opens the app in Electron with hot reload.

## Scripts

| Script              | Description                                        |
| ------------------- | -------------------------------------------------- |
| `npm run dev`       | Run the app with hot reload                        |
| `npm run build`     | Type-check, then build into `out/`                 |
| `npm run preview`   | Build, then run the production build in Electron   |
| `npm run pack`      | Build and create an unpacked app in `release/`     |
| `npm run dist`      | Build and create installers in `release/`          |
| `npm run typecheck` | Type-check the main process and the renderer       |
| `npm run lint`      | Lint with ESLint                                   |
| `npm run format`    | Format with Prettier (`format:check` only reports) |

## Project structure

```text
electron/
  main.ts                    Electron main process: creates the window
src/
  index.html                 Renderer entry, including the Content-Security-Policy
  main.tsx                   React entry
  App.tsx                    Wires the engine to the canvas and holds UI state
  ui/BottomBar.tsx           Duration slider, color picker and celebration toggle
  styles/app.css
  engine/
    TimeLoop.ts              requestAnimationFrame loop with a capped time step
    ParticleSystem.ts        Updates and draws all live fireworks
    PhysicsEngine.ts         Gravity, damping, boundary clamping and fading
    ParticleFactory.ts       Creates a firework's particles
    FireworkController.ts    Spawns fireworks on click
    CelebrationController.ts Spawns fireworks automatically in celebration mode
    Canvas2DRenderer.ts      Draws particles and tracks canvas size
    constants.ts             Tuning values for physics, spawning and rendering
electron.vite.config.ts      Build config for the main process and renderer
```

## How it works

- **Frame loop:** each frame updates physics, then runs celebration spawning, then draws.
- **Particles:** velocities are sampled on a 3D sphere, projected to 2D and given an upward bias. Damping and edge fading scale with frame time, so motion looks the same at any refresh rate.
- **Rendering:** each color has one cached glow sprite. Particles are drawn with additive blending, and a translucent fill each frame leaves trails.
- **Sizing:** a `ResizeObserver` tracks the canvas in device pixels, so it stays sharp on high-DPI displays and follows layout changes.

To tune the simulation, edit `src/engine/constants.ts`.

## Tech stack

Electron 45, React 19, TypeScript 5.9, electron-vite 6 (Vite 8), ESLint and Prettier.

## License

ISC
