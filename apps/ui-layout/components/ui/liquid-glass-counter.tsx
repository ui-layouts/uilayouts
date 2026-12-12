'use client';

import { animate, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { LIQUID_GLASS_FRAME, LiquidGlass } from './liquid-glass';

export interface LiquidGlassCounterProps {
  value: number;
  direction?: -1 | 1;
  className?: string;
  variant?: 'clear' | 'prismatic';
  refraction?: number;
  digitSpacing?: number;
  edgeDepth?: number;
  edgeLiquid?: number;
  scale?: number;
}

function drawPrismaticFlow(context: CanvasRenderingContext2D, size: number, strength: number, time: number, bend = 0) {
  const center = size / 2;
  const light = context.createRadialGradient(center, center, size * 0.25, center, center, size * 0.51);
  light.addColorStop(0, '#112ad300');
  light.addColorStop(0.27, '#172dc5bd');
  light.addColorStop(0.52, '#1684ff');
  light.addColorStop(0.73, '#bafaff');
  light.addColorStop(0.87, '#ffe1c6');
  light.addColorStop(1, '#ef7ca627');

  // A changing meniscus in the glass source shares the numeral's refraction.
  const boundary = Array.from({ length: 97 }, (_, index) => {
    const angle = (index / 96) * Math.PI * 2;
    const swell = (0.5 + 0.5 * Math.sin(angle * 2 - time * 0.72)) ** 2;
    const ripple = (0.016 + 0.009 * bend) * Math.sin(angle * 5 + time) + 0.013 * Math.cos(angle * 3 - time * 0.54);
    return {
      angle,
      outer: 0.49 + ripple * 0.18,
      inner: 0.458 - (0.037 + 0.115 * swell) * strength + ripple * strength,
    };
  });

  context.save();
  context.globalAlpha = strength * 0.89;
  context.fillStyle = light;
  context.filter = `blur(${Math.max(1, size * 0.014)}px)`;
  context.beginPath();
  for (const [index, { angle, outer }] of boundary.entries()) {
    const x = center + size * Math.cos(angle) * outer;
    const y = center + size * Math.sin(angle) * outer;
    if (index === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  }
  for (const { angle, inner } of boundary.reverse()) {
    context.lineTo(center + size * Math.cos(angle) * inner, center + size * Math.sin(angle) * inner);
  }
  context.closePath();
  context.fill();
  context.restore();
}

function drawEdgeLiquid(context: CanvasRenderingContext2D, size: number, strength: number, dark: boolean) {
  if (strength <= 0) return;

  const highlight = context.createLinearGradient(0, 0, size, size);
  highlight.addColorStop(0, dark ? '#107cff' : '#91afdb');
  highlight.addColorStop(0.35, dark ? '#e2f7ff' : '#d3e4f5');
  highlight.addColorStop(0.65, dark ? '#178af3' : '#779acc');
  highlight.addColorStop(1, dark ? '#ffd8a2' : '#ecbfad');
  const arcs = [
    { start: -2.86, sweep: 1.96, width: 0.105 },
    { start: -0.45, sweep: 1.46, width: 0.076 },
    { start: 1.18, sweep: 1.36, width: 0.103 },
  ];

  context.save();
  context.globalAlpha = Math.min(1, strength);
  context.fillStyle = highlight;
  for (const { start, sweep, width } of arcs) {
    const samples = Array.from({ length: 30 }, (_, index) => {
      const progress = index / 29;
      const angle = start + sweep * progress;
      const radius = 0.425 + 0.021 * Math.sin(progress * Math.PI * 2 + start);
      const half = width * Math.sin(progress * Math.PI) ** 0.82;
      return { angle, outer: radius + half * 0.34, inner: radius - half };
    });
    context.beginPath();
    for (const [index, { angle, outer }] of samples.entries()) {
      const x = size * (0.5 + Math.cos(angle) * outer);
      const y = size * (0.5 + Math.sin(angle) * outer);
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    for (const { angle, inner } of samples.reverse()) {
      context.lineTo(size * (0.5 + Math.cos(angle) * inner), size * (0.5 + Math.sin(angle) * inner));
    }
    context.closePath();
    context.fill();
  }
  context.restore();
}

function drawDigits(canvas: HTMLCanvasElement, from: number, to: number, progress: number, direction: number, spacing: number, dark: boolean, edgeLiquid: number, time: number) {
  const size = Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2));
  if (!size) return;
  if (canvas.width !== size || canvas.height !== size) {
    canvas.width = size;
    canvas.height = size;
  }
  const context = canvas.getContext('2d');
  if (!context) return;

  context.clearRect(0, 0, size, size);
  if (!dark) {
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, size, size);
  }
  if (dark && edgeLiquid > 0) drawPrismaticFlow(context, size, edgeLiquid, time);
  else drawEdgeLiquid(context, size, edgeLiquid, false);
  context.fillStyle = '#111827';
  context.textAlign = 'center';
  context.textBaseline = 'middle';

  function draw(value: number, offset: number, scale: number, opacity: number) {
    const glyph = String(value);
    context!.globalAlpha = opacity;
    context!.font = `650 ${size * Math.min(0.66, 1.2 / glyph.length) * scale}px system-ui, sans-serif`;
    if (!spacing || glyph.length < 2) {
      context!.fillText(glyph, size * (0.5 + offset), size * 0.53, size * 0.72);
      return;
    }

    const gap = size * spacing * scale;
    const widths = [...glyph].map((digit) => context!.measureText(digit).width);
    const total = widths.reduce((sum, width) => sum + width, 0) + gap * (glyph.length - 1);
    context!.save();
    context!.translate(size * (0.5 + offset), size * 0.53);
    context!.scale(Math.min(1, size * 0.78 / total), 1);
    context!.textAlign = 'left';
    let x = -total / 2;
    [...glyph].forEach((digit, index) => {
      context!.fillText(digit, x, 0);
      x += widths[index]! + gap;
    });
    context!.restore();
  }

  if (progress < 1) draw(from, -direction * progress * 0.53, 1 - progress * 0.47, 1 - progress);
  if (progress > 0) draw(to, direction * (1 - progress) * 0.53, 0.53 + progress * 0.47, progress);
  context.globalAlpha = 1;
  canvas.dispatchEvent(new Event(LIQUID_GLASS_FRAME));
}

export function LiquidGlassCounter({ value, direction = 1, className, variant = 'clear', refraction, digitSpacing = 0, edgeDepth, edgeLiquid = 0, scale = 1 }: LiquidGlassCounterProps) {
  const prismatic = variant === 'prismatic';
  const art = useRef<HTMLCanvasElement>(null);
  const flowArt = useRef<HTMLCanvasElement>(null);
  const latestStretch = useRef(refraction ?? 1.34);
  const repaint = useRef<() => void>(() => {});
  const previous = useRef(value);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = art.current;
    if (!canvas) return;
    const from = previous.current;
    previous.current = value;
    let progress = from === value || reduce ? 1 : 0;
    let time = 0;
    const flowing = prismatic && edgeLiquid > 0 && !reduce;
    const paint = () => {
      drawDigits(canvas, from, value, progress, direction, digitSpacing, prismatic, edgeLiquid, time);
      const foreground = flowArt.current;
      if (!foreground) return;
      if (foreground.width !== canvas.width || foreground.height !== canvas.height) {
        foreground.width = canvas.width;
        foreground.height = canvas.height;
      }
      const context = foreground.getContext('2d');
      if (!context) return;
      context.clearRect(0, 0, foreground.width, foreground.height);
      if (edgeLiquid > 0) {
        // Keep a translucent surface reflection visible if strong refraction
        // carries the sampled liquid out of the lens.
        drawPrismaticFlow(context, foreground.width, edgeLiquid * 0.7, time, latestStretch.current);
      }
    };
    repaint.current = paint;
    let frame = 0;
    let last = 0;
    const flow = (now: number) => {
      if (now - last >= 32) {
        time = now / 1000;
        last = now;
        paint();
      }
      frame = requestAnimationFrame(flow);
    };
    if (flowing) frame = requestAnimationFrame(flow);
    const resize = new ResizeObserver(paint);
    resize.observe(canvas);
    paint();

    const animation = progress === 0 ? animate(0, 1, {
      duration: 0.56,
      ease: [0.22, 0.76, 0.25, 1],
      onUpdate: (amount) => {
        progress = amount;
        if (!flowing) paint();
      },
    }) : undefined;

    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      animation?.stop();
      repaint.current = () => {};
    };
  }, [direction, digitSpacing, edgeLiquid, prismatic, reduce, value]);

  useEffect(() => {
    latestStretch.current = refraction ?? 1.34;
    repaint.current();
  }, [refraction]);

  return (
    <div
      className={className}
      style={{ position: 'relative', width: 'calc(clamp(164px, 49vw, 252px) * ' + scale + ')', aspectRatio: '1' }}
    >
      <canvas
        ref={art}
        data-counter-texture
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 size-full rounded-full'
        style={prismatic ? { opacity: 0 } : undefined}
      />
      <LiquidGlass
        width='100%'
        height='100%'
        borderRadius='50%'
        backdropCanvas={art}
        bevel={edgeDepth ?? (prismatic ? 0.28 : 0.19)}
        refraction={refraction ?? (prismatic ? 1.34 : 1.1)}
        frost={0}
        edgeHighlight={prismatic ? 0.8 : 0.57}
        glowIntensity='none'
        shadowIntensity='none'
      >
        <span
          aria-hidden='true'
          data-counter-rim={variant}
          className='pointer-events-none absolute inset-0 rounded-full'
          style={prismatic ? {
            background: 'radial-gradient(circle closest-side, transparent 87%, #1166ff55 89%, #65dfffbc 91%, #eef4fcbf 93%, #ffc376b5 95%, #f46a7777 96%, transparent 99%)',
          } : {
            boxShadow: 'inset 0 0 0 1px #61758d44, inset 0 1px 3px #ffffffc4, 0 2px 8px #52657920',
          }}
        />
      </LiquidGlass>
      {prismatic && (
        <canvas
          ref={flowArt}
          data-prismatic-liquid
          aria-hidden='true'
          className='pointer-events-none absolute inset-0 size-full rounded-full'
        />
      )}
      <output className='sr-only' aria-live='polite' aria-atomic='true' aria-label='Count'>{value}</output>
    </div>
  );
}
