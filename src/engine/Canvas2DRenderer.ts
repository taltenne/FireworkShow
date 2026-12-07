import { IRenderer } from './Renderer';
import { Particle, Bounds, Rgb } from './ParticleTypes';
import { RENDERER_CONSTANTS } from './constants';
import { ColorUtils } from './utils';

export class Canvas2DRenderer implements IRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  // One pre-rendered glow per color object; particles share palette color objects
  private glowSprites = new WeakMap<Rgb, HTMLCanvasElement>();

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Failed to get 2D rendering context');
    }
    this.ctx = context;
    this.handleResize();
  }

  private getGlowSprite(color: Rgb): HTMLCanvasElement {
    let sprite = this.glowSprites.get(color);
    if (!sprite) {
      sprite = this.createGlowSprite(color);
      this.glowSprites.set(color, sprite);
    }
    return sprite;
  }

  private createGlowSprite(color: Rgb): HTMLCanvasElement {
    const size = RENDERER_CONSTANTS.GLOW_SPRITE_SIZE;
    const sprite = document.createElement('canvas');
    sprite.width = size;
    sprite.height = size;
    const spriteCtx = sprite.getContext('2d')!;

    const center = size / 2;
    const gradient = spriteCtx.createRadialGradient(center, center, 0, center, center, center);
    gradient.addColorStop(0, ColorUtils.rgbToRgbaString(color, 1));
    gradient.addColorStop(0.3, ColorUtils.rgbToRgbaString(color, 0.8));
    gradient.addColorStop(0.7, ColorUtils.rgbToRgbaString(color, 0.3));
    gradient.addColorStop(1, ColorUtils.rgbToRgbaString(color, 0));

    spriteCtx.fillStyle = gradient;
    spriteCtx.fillRect(0, 0, size, size);

    return sprite;
  }

  handleResize(): void {
    const dpr = window.devicePixelRatio || 1;
    const rect = this.canvas.getBoundingClientRect();
    
    this.canvas.width = rect.width * dpr;
    this.canvas.height = rect.height * dpr;
    this.canvas.style.width = rect.width + 'px';
    this.canvas.style.height = rect.height + 'px';
    
    this.ctx.scale(dpr, dpr);
  }

  beginFrame(): void {
    // Create trail effect by overlaying a semi-transparent black rectangle
    this.ctx.globalCompositeOperation = 'source-over';
    this.ctx.fillStyle = `rgba(0, 0, 0, ${RENDERER_CONSTANTS.TRAIL_ALPHA})`;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Set additive blending for particles
    this.ctx.globalCompositeOperation = 'lighter';
  }

  drawParticle(particle: Particle): void {
    const { positionX, positionY, baseColor, alpha, radiusPx } = particle;
    const glowRadius = radiusPx * 2;

    this.ctx.globalAlpha = alpha;
    this.ctx.drawImage(
      this.getGlowSprite(baseColor),
      positionX - glowRadius, positionY - glowRadius,
      glowRadius * 2, glowRadius * 2
    );
  }

  endFrame(): void {
    // Reset global alpha and composite operation
    this.ctx.globalAlpha = 1;
    this.ctx.globalCompositeOperation = 'source-over';
  }

  getBounds(): Bounds {
    const rect = this.canvas.getBoundingClientRect();
    return {
      width: rect.width,
      height: rect.height,
    };
  }

}
