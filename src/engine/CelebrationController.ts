import { ParticleSystem } from './ParticleSystem';
import { FireworkConfig, AppState, Bounds } from './ParticleTypes';
import { ParticleFactory } from './ParticleFactory';
import { CELEBRATION_CONSTANTS, EXTENDED_COLORS, FIREWORK_CONSTANTS } from './constants';
import { MathUtils, ColorUtils } from './utils';

export class CelebrationController {
  private particleSystem: ParticleSystem;
  private appState: AppState;
  private secondsUntilNextSpawn = 0;

  constructor(particleSystem: ParticleSystem, appState: AppState) {
    this.particleSystem = particleSystem;
    this.appState = appState;
  }

  updateState(appState: AppState): void {
    this.appState = appState;
  }

  /**
   * Called every frame. Spawning runs on the frame clock, so it pauses whenever
   * rendering pauses (hidden window) and needs no timers to clean up.
   */
  update(deltaTime: number, bounds: Bounds): void {
    if (!this.appState.celebrationEnabled) {
      // The first firework spawns on the frame celebration is enabled
      this.secondsUntilNextSpawn = 0;
      return;
    }

    this.secondsUntilNextSpawn -= deltaTime;
    if (this.secondsUntilNextSpawn > 0) return;

    this.spawnFirework(bounds);
    this.secondsUntilNextSpawn = MathUtils.randomFloat(
      CELEBRATION_CONSTANTS.SPAWN_INTERVAL_MIN,
      CELEBRATION_CONSTANTS.SPAWN_INTERVAL_MAX
    );
  }

  private spawnFirework(bounds: Bounds): void {
    // Random position
    const x = Math.random() * bounds.width;
    const y = Math.random() * bounds.height;

    // Random configuration for celebration fireworks
    const config: FireworkConfig = {
      durationSeconds: MathUtils.randomFloat(
        CELEBRATION_CONSTANTS.DURATION_MIN, 
        CELEBRATION_CONSTANTS.DURATION_MAX
      ),
      colorOptions: this.getRandomColors(),
      particleCount: MathUtils.randomInt(
        FIREWORK_CONSTANTS.PARTICLE_COUNT_MIN,
        FIREWORK_CONSTANTS.PARTICLE_COUNT_MAX
      ),
    };

    this.particleSystem.addFirework(ParticleFactory.createFirework(x, y, config));
  }

  /**
   * Gets random colors for celebration fireworks
   * Uses user-selected colors if available, otherwise selects from extended palette
   */
  private getRandomColors() {
    // Use selected colors if available
    if (this.appState.selectedColors.length > 0) {
      return this.appState.selectedColors;
    }

    // Otherwise, select random colors from the extended palette
    const numColors = MathUtils.randomInt(
      CELEBRATION_CONSTANTS.RANDOM_COLORS_MIN, 
      CELEBRATION_CONSTANTS.RANDOM_COLORS_MAX
    );
    
    return ColorUtils.selectRandomColors(EXTENDED_COLORS, numColors);
  }
}
