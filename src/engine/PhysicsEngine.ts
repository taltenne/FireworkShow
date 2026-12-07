import { Particle, Bounds } from './ParticleTypes';
import { PHYSICS_CONSTANTS } from './constants';

/**
 * Per-frame physics inputs. The multipliers are scaled to the frame's duration
 * so motion and fading look the same at any refresh rate.
 */
export interface PhysicsStep {
  deltaTime: number;
  bounds: Bounds;
  damping: number;
  boundaryFade: number;
}

export class PhysicsEngine {

  static createStep(deltaTime: number, bounds: Bounds): PhysicsStep {
    const referenceFrames = deltaTime * PHYSICS_CONSTANTS.REFERENCE_FPS;
    return {
      deltaTime,
      bounds,
      damping: Math.pow(PHYSICS_CONSTANTS.DAMPING, referenceFrames),
      boundaryFade: Math.pow(PHYSICS_CONSTANTS.BOUNDARY_FADE_MULTIPLIER, referenceFrames),
    };
  }

  static updateParticle(particle: Particle, step: PhysicsStep): boolean {
    const { deltaTime, bounds } = step;

    // Age the particle
    particle.ageSeconds += deltaTime;
    
    // Check if particle has exceeded its lifespan
    if (particle.ageSeconds >= particle.maxAgeSeconds) {
      return false; // Remove particle
    }

    // Apply gravity
    particle.velocityY += PHYSICS_CONSTANTS.GRAVITY * deltaTime;

    // Apply damping
    particle.velocityX *= step.damping;
    particle.velocityY *= step.damping;

    // Update position
    particle.positionX += particle.velocityX * deltaTime;
    particle.positionY += particle.velocityY * deltaTime;

    // Check boundaries and apply boundary rules
    this.handleBoundaryCollision(particle, bounds);

    // Update alpha based on age and boundary contact
    this.updateAlpha(particle, step.boundaryFade);

    // Remove particle if alpha is too low
    return particle.alpha >= PHYSICS_CONSTANTS.MIN_ALPHA;
  }

  private static handleBoundaryCollision(particle: Particle, bounds: Bounds): void {
    let boundaryHit = false;

    // Check left and right boundaries
    if (particle.positionX < 0) {
      particle.positionX = 0;
      boundaryHit = true;
    } else if (particle.positionX > bounds.width) {
      particle.positionX = bounds.width;
      boundaryHit = true;
    }

    // Check top and bottom boundaries
    if (particle.positionY < 0) {
      particle.positionY = 0;
      boundaryHit = true;
    } else if (particle.positionY > bounds.height) {
      particle.positionY = bounds.height;
      boundaryHit = true;
    }

    // Mark particle as having touched boundary on first contact
    if (boundaryHit && !particle.hasTouchedBoundary) {
      particle.hasTouchedBoundary = true;
      particle.alpha = Math.min(particle.alpha, PHYSICS_CONSTANTS.BOUNDARY_ALPHA_CAP);
    }
  }

  private static updateAlpha(particle: Particle, boundaryFade: number): void {
    // Natural fade based on age, accelerated once the particle has touched a boundary
    const ageAlpha = 1 - (particle.ageSeconds / particle.maxAgeSeconds);
    particle.alpha = particle.hasTouchedBoundary
      ? Math.min(ageAlpha, particle.alpha * boundaryFade)
      : ageAlpha;
  }
}
