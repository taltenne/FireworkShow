import React, { useRef, useEffect, useState } from 'react';
import BottomBar from './ui/BottomBar';
import { Canvas2DRenderer } from './engine/Canvas2DRenderer';
import { ParticleSystem } from './engine/ParticleSystem';
import { FireworkController } from './engine/FireworkController';
import { CelebrationController } from './engine/CelebrationController';
import { TimeLoop } from './engine/TimeLoop';
import { AppState, Rgb } from './engine/ParticleTypes';
import { DEFAULT_COLORS, FIREWORK_CONSTANTS } from './engine/constants';

const INITIAL_APP_STATE: AppState = {
  duration: FIREWORK_CONSTANTS.DEFAULT_DURATION,
  selectedColors: [...DEFAULT_COLORS],
  celebrationEnabled: false,
};

const App: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [appState, setAppState] = useState<AppState>(INITIAL_APP_STATE);

  const fireworkControllerRef = useRef<FireworkController | null>(null);
  const celebrationControllerRef = useRef<CelebrationController | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Initialize the engine components
    const renderer = new Canvas2DRenderer(canvas);
    const particleSystem = new ParticleSystem();
    // Later state changes reach the controllers through the effect below
    const fireworkController = new FireworkController(particleSystem, INITIAL_APP_STATE);
    const celebrationController = new CelebrationController(particleSystem, INITIAL_APP_STATE);
    
    // Store references
    fireworkControllerRef.current = fireworkController;
    celebrationControllerRef.current = celebrationController;

    // Set up the game loop
    const timeLoop = new TimeLoop((deltaTime: number) => {
      const bounds = renderer.getBounds();
      particleSystem.update(deltaTime, bounds);
      celebrationController.update(deltaTime, bounds);

      renderer.beginFrame();
      particleSystem.draw(renderer);
      renderer.endFrame();
    });

    timeLoop.start();

    return () => {
      timeLoop.stop();
      renderer.dispose();
    };
  }, []);

  // Update controllers when app state changes
  useEffect(() => {
    fireworkControllerRef.current?.updateState(appState);
    celebrationControllerRef.current?.updateState(appState);
  }, [appState]);

  const handleCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    if (appState.celebrationEnabled) return;

    if (!fireworkControllerRef.current) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    fireworkControllerRef.current.spawnAt(x, y);
  };

  const updateDuration = (duration: number) => {
    setAppState(prev => ({ ...prev, duration }));
  };

  const updateColors = (colors: Rgb[]) => {
    setAppState(prev => ({ ...prev, selectedColors: colors }));
  };

  const toggleCelebration = () => {
    setAppState(prev => ({ ...prev, celebrationEnabled: !prev.celebrationEnabled }));
  };

  return (
    <div className="app">
      <canvas
        ref={canvasRef}
        className="firework-canvas"
        onClick={handleCanvasClick}
      />
      <BottomBar
        duration={appState.duration}
        selectedColors={appState.selectedColors}
        celebrationEnabled={appState.celebrationEnabled}
        onDurationChange={updateDuration}
        onColorsChange={updateColors}
        onCelebrationToggle={toggleCelebration}
      />
    </div>
  );
};

export default App;
