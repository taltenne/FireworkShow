import { Particle, Bounds } from './ParticleTypes';

export interface IRenderer {
  beginFrame(): void;
  drawParticle(particle: Particle): void;
  endFrame(): void;
  getBounds(): Bounds;
}
