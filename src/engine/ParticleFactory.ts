import { Particle, Firework, FireworkConfig } from './ParticleTypes';
import { FIREWORK_CONSTANTS } from './constants';
import { MathUtils } from './utils';

export class ParticleFactory {
  /**
   * Creates a complete firework with the specified parameters
   */
  static createFirework(centerX: number, centerY: number, config: FireworkConfig): Firework {
    const particles: Particle[] = [];

    for (let i = 0; i < config.particleCount; i++) {
      particles.push(this.createParticle(centerX, centerY, config));
    }

    return { particles };
  }

  /**
   * Creates a single particle with realistic 3D spherical distribution
   */
  private static createParticle(
    centerX: number,
    centerY: number,
    config: FireworkConfig,
  ): Particle {
    // Create 3D spherical distribution for more realistic firework behavior
    // Use spherical coordinates: theta (azimuthal) and phi (polar)
    const theta = Math.random() * Math.PI * 2; // 0 to 2π (full rotation)
    const phi = Math.acos(2 * Math.random() - 1); // 0 to π (uniform distribution on sphere)

    // Calculate velocity components
    const velocity = this.calculateParticleVelocity(theta, phi, config.durationSeconds);

    // Select random color from available options. Particles share the palette's color
    // objects (never mutated), which lets the renderer cache one glow sprite per color.
    const baseColor = config.colorOptions[MathUtils.randomInt(0, config.colorOptions.length - 1)];

    // Calculate max age with jitter to avoid synchronized disappearance
    const maxAgeSeconds = this.calculateMaxAge(config.durationSeconds);

    // Generate random particle size
    const radiusPx = MathUtils.randomFloat(
      FIREWORK_CONSTANTS.RADIUS_MIN,
      FIREWORK_CONSTANTS.RADIUS_MAX,
    );

    return {
      positionX: centerX,
      positionY: centerY,
      velocityX: velocity.x,
      velocityY: velocity.y,
      ageSeconds: 0,
      maxAgeSeconds,
      baseColor,
      alpha: 1.0,
      radiusPx,
      hasTouchedBoundary: false,
    };
  }

  /**
   * Calculates particle velocity using spherical coordinates with realistic physics
   */
  private static calculateParticleVelocity(theta: number, phi: number, durationSeconds: number) {
    // Random speed with variation
    const baseSpeed = MathUtils.randomFloat(
      FIREWORK_CONSTANTS.SPEED_MIN,
      FIREWORK_CONSTANTS.SPEED_MAX,
    );

    // Scale speed with duration to maintain consistent visual coverage
    const speed = baseSpeed * (durationSeconds / FIREWORK_CONSTANTS.DEFAULT_DURATION);

    // Add natural speed variation
    const speedVariation = MathUtils.randomFloat(
      FIREWORK_CONSTANTS.SPEED_VARIATION_MIN,
      FIREWORK_CONSTANTS.SPEED_VARIATION_MAX,
    );
    const finalSpeed = speed * speedVariation;

    // Convert spherical to cartesian coordinates
    const sphereX = Math.sin(phi) * Math.cos(theta);
    const sphereY = Math.cos(phi);

    // Project 3D to 2D and add upward bias for firework effect
    const velocityX = sphereX * finalSpeed;

    // Make particles tend to go upward initially (negative Y is up in canvas)
    const upwardBias = MathUtils.randomFloat(
      FIREWORK_CONSTANTS.UPWARD_BIAS_MIN,
      FIREWORK_CONSTANTS.UPWARD_BIAS_MAX,
    );
    const velocityY = (sphereY + upwardBias) * finalSpeed;

    return { x: velocityX, y: velocityY };
  }

  /**
   * Calculates max age with jitter to prevent synchronized disappearance
   */
  private static calculateMaxAge(durationSeconds: number): number {
    const maxAgeJitter = (Math.random() - 0.5) * FIREWORK_CONSTANTS.MAX_AGE_JITTER;
    return durationSeconds * (1 + maxAgeJitter);
  }
}
