'use client';

import { useEffect, useRef } from 'react';

// The bottom-up style transition from UI Icons.
const size = 192;
const resolution = 2;
const stripWidth = 8;
const band = 23;

function fitArtwork(image: HTMLImageElement): HTMLImageElement | HTMLCanvasElement {
  if (image.naturalWidth === image.naturalHeight) return image;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size * resolution;
  const context = canvas.getContext('2d');
  if (!context) return image;
  const scale = canvas.width / Math.max(image.naturalWidth, image.naturalHeight);
  const width = image.naturalWidth * scale, height = image.naturalHeight * scale;
  context.imageSmoothingQuality = 'high';
  context.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
  return canvas;
}

function paintLiquid(
  output: CanvasRenderingContext2D,
  buffer: CanvasRenderingContext2D,
  before: HTMLImageElement | HTMLCanvasElement,
  after: HTMLImageElement | HTMLCanvasElement,
  progress: number,
) {
  const strength = Math.sin(Math.PI * progress);
  const front = Array.from({ length: size / stripWidth }, (_, column) => {
    const x = (column + .5) * stripWidth / size;
    const swell = Math.sin(Math.PI * 2 * (x - 1.08 * progress));
    const ripple = Math.sin(Math.PI * 2 * (2.2 * x + 1.3 * progress));
    return size + band - (size + 2 * band) * progress + strength * (24 * swell + 8 * ripple);
  });

  output.clearRect(0, 0, size, size);
  function paintStyle(art: HTMLImageElement | HTMLCanvasElement, incoming: boolean) {
    const width = art instanceof HTMLImageElement ? art.naturalWidth : art.width;
    const height = art instanceof HTMLImageElement ? art.naturalHeight : art.height;
    buffer.globalCompositeOperation = 'source-over';
    buffer.clearRect(0, 0, size, size);
    front.forEach((crest, column) => {
      const x = column * stripWidth;
      const clamp = (y: number) => Math.max(0, Math.min(size, y));
      const top = clamp(crest - band), middle = clamp(crest), bottom = clamp(crest + band);
      const refracted = Math.min(bottom, Math.max(top, middle + (incoming ? -10 : 12) * strength));
      const from = [0, top, refracted, bottom, size];
      const to = [0, top, middle, bottom, size];
      for (let i = 0; i < 4; i++) {
        if (to[i + 1] <= to[i] || from[i + 1] <= from[i]) continue;
        buffer.drawImage(art,
          x * width / size, from[i] * height / size,
          stripWidth * width / size, (from[i + 1] - from[i]) * height / size,
          x, to[i], stripWidth, to[i + 1] - to[i]);
      }
    });

    // Complementary alpha ramps let the two materials blend across a band.
    buffer.globalCompositeOperation = 'destination-in';
    front.forEach((crest, column) => {
      const mask = buffer.createLinearGradient(0, crest - band, 0, crest + band);
      mask.addColorStop(0, incoming ? 'transparent' : '#000');
      mask.addColorStop(1, incoming ? '#000' : 'transparent');
      const x = column * stripWidth;
      buffer.save();
      buffer.beginPath();
      buffer.rect(x, 0, stripWidth, size);
      buffer.clip();
      buffer.fillStyle = mask;
      buffer.fillRect(x, 0, stripWidth, size);
      buffer.restore();
    });
    output.globalCompositeOperation = incoming ? 'lighter' : 'source-over';
    output.drawImage(buffer.canvas, 0, 0, size, size);
  }

  paintStyle(before, false);
  paintStyle(after, true);
  output.globalCompositeOperation = 'source-atop';
  front.forEach((crest, column) => {
    const light = output.createLinearGradient(0, crest - band, 0, crest + band);
    light.addColorStop(0, 'transparent');
    light.addColorStop(.34, 'rgba(255, 255, 255, ' + .5 * strength + ')');
    light.addColorStop(.64, 'rgba(28, 38, 60, ' + .24 * strength + ')');
    light.addColorStop(1, 'transparent');
    output.fillStyle = light;
    output.fillRect(column * stripWidth, Math.floor(crest - band), stripWidth, 2 * band + 1);
  });
  output.globalCompositeOperation = 'source-over';
}

interface MorphingLiquidGlassProps {
  src: string;
  alt: string;
  className?: string;
  duration?: number;
  onImageReveal?: (src: string) => void;
  onImageSettled?: (src: string) => void;
}

export function MorphingLiquidGlass({ src, alt, className, duration = 1350, onImageReveal, onImageSettled }: MorphingLiquidGlassProps) {
  const initialSource = useRef(src);
  const initialAlt = useRef(alt);
  const image = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const animationDuration = Number.isFinite(duration) ? Math.max(0, duration) : 1350;
  useEffect(() => {
    const current = image.current;
    const layer = canvas.current;
    if (!current || !layer || !src) return;
    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      onImageReveal?.(src);
    };
    if (current.getAttribute('src') === src) {
      current.alt = alt;
      reveal();
      onImageSettled?.(src);
      return;
    }
    if (!animationDuration || !current.complete || !current.naturalWidth || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      current.src = src;
      current.alt = alt;
      reveal();
      onImageSettled?.(src);
      return;
    }
    const output = layer.getContext('2d');
    const scratch = document.createElement('canvas');
    scratch.width = scratch.height = size * resolution;
    const buffer = scratch.getContext('2d');
    if (!output || !buffer) {
      current.src = src;
      current.alt = alt;
      reveal();
      onImageSettled?.(src);
      return;
    }
    output.setTransform(resolution, 0, 0, resolution, 0, 0);
    buffer.setTransform(resolution, 0, 0, resolution, 0, 0);
    output.imageSmoothingQuality = buffer.imageSmoothingQuality = 'high';
    const next = new Image();
    next.src = src;
    let frame = 0;
    let active = true;
    const restore = () => {
      layer.hidden = true;
      current.style.opacity = '';
    };
    const finish = () => {
      if (!active) return;
      current!.src = src;
      current!.alt = alt;
      restore();
      reveal();
      onImageSettled?.(src);
    };
    void next.decode().then(() => {
      if (!active) return;
      const before = fitArtwork(current), after = fitArtwork(next);
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / animationDuration);
        if (progress >= .24) reveal();
        paintLiquid(output, buffer, before, after, progress * progress * (3 - 2 * progress));
        layer.hidden = false;
        current.style.opacity = '0';
        if (progress === 1) finish();
        else frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, finish);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      restore();
    };
  }, [src, alt, animationDuration, onImageReveal, onImageSettled]);

  return (
    <div className={className} style={{ position: 'relative', aspectRatio: '1' }}>
      <img ref={image} src={initialSource.current} alt={initialAlt.current} draggable={false}
        style={{ display: 'block', width: '100%', height: '100%', objectFit: 'contain', imageRendering: '-webkit-optimize-contrast' }} />
      <canvas ref={canvas} width={size * resolution} height={size * resolution} hidden aria-hidden='true'
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} />
    </div>
  );
}
