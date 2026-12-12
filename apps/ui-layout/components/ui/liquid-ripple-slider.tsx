'use client';

import { useEffect, useRef, useState } from 'react';
import { LIQUID_GLASS_FRAME, LiquidGlass } from './liquid-glass';

export interface RippleSlide {
  src: string;
  alt: string;
  title?: string;
}

function cropPhoto(image: HTMLImageElement, width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const w = width / scale;
  const h = height / scale;
  ctx.drawImage(image, (image.naturalWidth - w) / 2, (image.naturalHeight - h) / 2, w, h, 0, 0, width, height);
  return canvas;
}

function paintWave(
  ctx: CanvasRenderingContext2D,
  outgoing: HTMLCanvasElement,
  incoming: HTMLCanvasElement,
  progress: number,
  direction: number,
) {
  const { width, height } = outgoing;
  const band = width * .16;
  const sweep = -band * 2 + (width + band * 4) * progress;
  const energy = Math.sin(Math.PI * progress);
  const rows = 36;
  const columns = 24;
  const clamp = (value: number, max: number) => Math.max(0, Math.min(max, value));

  const mirror = (x: number, w: number) => direction > 0 ? width - x - w : x;

  function piece(photo: HTMLCanvasElement, x: number, y: number, w: number, h: number, shift = 0) {
    if (w <= 0 || h <= 0) return;
    const source = clamp(x + shift, width - w);
    ctx.drawImage(photo, mirror(source, w), y, w, h, mirror(x, w), y, w, h);
  }

  for (let row = 0; row < rows; row++) {
    const y = Math.floor(row * height / rows);
    const h = Math.floor((row + 1) * height / rows) - y;
    const crest = sweep + energy * band * (.52 * Math.sin(row / rows * Math.PI * 2 - progress * 5));
    const left = Math.floor(clamp(crest - band * 1.65, width));
    const right = Math.ceil(clamp(crest + band * 1.65, width));
    piece(incoming, 0, y, left, h);
    piece(outgoing, right, y, width - right, h);
    for (let column = 0; column < columns; column++) {
      const x = Math.floor(left + (right - left) * column / columns);
      const w = Math.floor(left + (right - left) * (column + 1) / columns) - x;
      if (!w) continue;
      const phase = (x + w / 2 - crest) / band;
      const slope = phase * Math.exp(-phase * phase);
      const bend = slope * band * 1.12 * energy;
      const mix = clamp(.5 - phase * .9, 1);
      ctx.globalAlpha = 1;
      piece(outgoing, x, y, w, h, bend);
      ctx.globalAlpha = mix * mix * (3 - 2 * mix);
      piece(incoming, x, y, w, h, bend);
      ctx.globalAlpha = Math.max(0, slope) * energy * .38;
      ctx.fillStyle = '#e7f7ff';
      ctx.fillRect(mirror(x, w), y, w, h);
      ctx.globalAlpha = 1;
    }
  }
}

function Chevron({ previous = false }: { previous?: boolean }) {
  return (
    <svg aria-hidden='true' width='28' height='28' viewBox='0 0 24 24' fill='none'>
      <path d={previous ? 'm15 5-7 7 7 7' : 'm9 5 7 7-7 7'}
        stroke='currentColor' strokeWidth='2.3' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

export function LiquidRippleSlider({ slides, className }: {
  slides: readonly RippleSlide[];
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  const current = slides.length ? index % slides.length : 0;
  const slide = slides[current];
  const image = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const locked = useRef(false);
  const generation = useRef(0);
  const frame = useRef(0);

  useEffect(() => () => {
    generation.current++;
    cancelAnimationFrame(frame.current);
  }, []);

  async function step(direction: number) {
    if (locked.current || slides.length < 2) return;
    const before = image.current;
    const layer = canvas.current;
    if (!before || !layer) return;
    const next = (current + direction + slides.length) % slides.length;
    const after = new Image();
    after.src = slides[next].src;
    locked.current = true;
    setBusy(true);
    const request = ++generation.current;
    const release = (commit: boolean) => {
      if (request !== generation.current) return;
      if (commit) {
        before.src = after.src;
        setIndex(next);
      }
      layer.hidden = true;
      layer.dispatchEvent(new Event(LIQUID_GLASS_FRAME));
      locked.current = false;
      setBusy(false);
    };

    try {
      await Promise.all([before.decode(), after.decode()]);
    } catch {
      release(false);
      return;
    }
    if (request !== generation.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      release(true);
      return;
    }
    const box = layer.parentElement?.getBoundingClientRect();
    if (!box?.width || !box.height) {
      release(true);
      return;
    }
    const scale = Math.min(devicePixelRatio || 1, 1.5, 1200 / Math.max(box.width, box.height));
    layer.width = Math.max(1, Math.round(box.width * scale));
    layer.height = Math.max(1, Math.round(box.height * scale));
    const outgoing = cropPhoto(before, layer.width, layer.height);
    const incoming = cropPhoto(after, layer.width, layer.height);
    const ctx = layer.getContext('2d', { alpha: false });
    if (!ctx || !outgoing || !incoming) {
      release(true);
      return;
    }

    const start = performance.now();
    const tick = (now: number) => {
      if (request !== generation.current) return;
      const t = Math.min(1, (now - start) / 2050);
      paintWave(ctx, outgoing, incoming, t * t * (3 - 2 * t), direction);
      if (t >= 1) {
        release(true);
        return;
      }
      layer.hidden = false;
      layer.dispatchEvent(new Event(LIQUID_GLASS_FRAME));
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }

  if (!slide) return null;
  const glass = {
    backdropImage: image,
    backdropCanvas: canvas,
    borderRadius: '999px',
    refraction: 1.6,
    frost: 1.2,
    edgeHighlight: 0.18,
    glowIntensity: 'none',
    shadowIntensity: 'none',
  } as const;

  function arrow(direction: -1 | 1) {
    return (
      <div className='relative size-14' data-glass-control>
        <LiquidGlass {...glass} width='100%' height='100%' aria-hidden='true' />
        <button
          type='button'
          className='absolute inset-0 grid cursor-pointer place-items-center rounded-full bg-black/25 text-white hover:bg-black/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
          aria-label={direction < 0 ? 'Previous photo' : 'Next photo'}
          aria-disabled={busy || slides.length < 2}
          onClick={() => void step(direction)}
        >
          <Chevron previous={direction < 0} />
        </button>
      </div>
    );
  }

  return (
    <section aria-label='Liquid ripple photo slider' className={className}
      onKeyDown={event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        void step(event.key === 'ArrowLeft' ? -1 : 1);
      }}>
      <div className='relative aspect-square w-full overflow-hidden rounded-[24px] bg-[#152923]'>
        <img ref={image} src={slide.src} alt={slide.alt} draggable={false} className='block size-full object-cover' />
        <canvas ref={canvas} hidden aria-hidden className='pointer-events-none absolute inset-0 size-full' />
        <div className='absolute inset-x-4 bottom-4 mx-auto grid max-w-xs grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2'>
          {arrow(-1)}
          <div className='relative h-10 min-w-0' data-glass-control>
            <LiquidGlass {...glass} width='100%' height='100%' aria-hidden='true' />
            <output aria-live='polite' aria-atomic='true' className='absolute inset-0 truncate rounded-full bg-black/25 px-2 text-center text-sm leading-10 font-semibold text-white drop-shadow-sm sm:text-base'>
              {slide.title ?? slide.alt}
            </output>
          </div>
          {arrow(1)}
        </div>
      </div>
    </section>
  );
}
