import { Firework, Bounds } from './ParticleTypes';
import { PhysicsEngine } from './PhysicsEngine';
import { IRenderer } from './Renderer';

export class ParticleSystem {
  private fireworks: Firework[] = [];

  addFirework(firework: Firework): void {
    this.fireworks.push(firework);
  }

  update(deltaTime: number, bounds: Bounds): void {
    const step = PhysicsEngine.createStep(deltaTime, bounds);

    // Compact in place so no new arrays are allocated per frame
    let liveFireworks = 0;
    for (const firework of this.fireworks) {
      const particles = firework.particles;
      let liveParticles = 0;
      for (const particle of particles) {
        if (PhysicsEngine.updateParticle(particle, step)) {
          particles[liveParticles++] = particle;
        }
      }
      particles.length = liveParticles;

      // Drop fireworks whose particles are all gone
      if (liveParticles > 0) {
        this.fireworks[liveFireworks++] = firework;
      }
    }
    this.fireworks.length = liveFireworks;
  }

  draw(renderer: IRenderer): void {
    for (const firework of this.fireworks) {
      for (const particle of firework.particles) {
        renderer.drawParticle(particle);
      }
    }
  }
}
