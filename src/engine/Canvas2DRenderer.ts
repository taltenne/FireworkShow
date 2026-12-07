import { IRenderer } from './Renderer';
import { Particle, Bounds, Rgb } from './ParticleTypes';
import { RENDERER_CONSTANTS } from './constants';
import { ColorUtils } from './utils';

export class Canvas2DRenderer implements IRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  // One pre-rendered glow per color object; particles share palette color objects
  private glowSprites = new WeakMap<Rgb, HTMLCanvasElement>();
  private resizeObserver: ResizeObserver;
  private bounds: Bounds = { width: 0, height: 0 };
  // Backing-store size waiting to be applied at the start of the next frame
  private pendingBackingSize: Bounds | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Failed to get 2D rendering context');
    }
    this.ctx = context;

    // Fires on any layout change (window resize, bottom bar growing) and on DPR
    // changes, reporting exact device pixels
    this.resizeObserver = new ResizeObserver(([entry]) => this.handleResize(entry));
    this.resizeObserver.observe(canvas, { box: 'device-pixel-content-box' });
  }

  dispose(): void {
    this.resizeObserver.disconnect();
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

  private handleResize(entry: ResizeObserverEntry): void {
    // Physics bounds update immediately, in CSS pixels
    this.bounds = { width: entry.contentRect.width, height: entry.contentRect.height };

    // Resizing the backing store clears it, and observers run after the frame was
    // drawn, so defer it to the next beginFrame instead of blanking this frame
    const [deviceSize] = entry.devicePixelContentBoxSize;
    this.pendingBackingSize = { width: deviceSize.inlineSize, height: deviceSize.blockSize };
  }

  beginFrame(): void {
    if (this.pendingBackingSize) {
      const { width, height } = this.pendingBackingSize;
      this.pendingBackingSize = null;
      this.canvas.width = width;
      this.canvas.height = height;
      // Draw in CSS pixels
      if (this.bounds.width > 0 && this.bounds.height > 0) {
        this.ctx.setTransform(width / this.bounds.width, 0, 0, height / this.bounds.height, 0, 0);
      }
    }

    // Create trail effect by overlaying a semi-transparent black rectangle
    this.ctx.globalCompositeOperation = 'source-over';
    this.ctx.fillStyle = `rgba(0, 0, 0, ${RENDERER_CONSTANTS.TRAIL_ALPHA})`;
    this.ctx.fillRect(0, 0, this.bounds.width, this.bounds.height);

    // Set additive blending for particles
    this.ctx.globalCompositeOperation = 'lighter';
  }

  drawParticle(particle: Particle): void {
    const { positionX, positionY, baseColor, alpha, radiusPx } = particle;
    const glowRadius = radiusPx * 2;

    this.ctx.globalAlpha = alpha;
    this.ctx.drawImage(
      this.getGlowSprite(baseColor),
      positionX - glowRadius,
      positionY - glowRadius,
      glowRadius * 2,
      glowRadius * 2,
    );
  }

  endFrame(): void {
    // Reset global alpha and composite operation
    this.ctx.globalAlpha = 1;
    this.ctx.globalCompositeOperation = 'source-over';
  }

  getBounds(): Bounds {
    return this.bounds;
  }
}
