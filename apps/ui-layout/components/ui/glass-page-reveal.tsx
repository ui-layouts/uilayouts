'use client';

import ArrowLeft01Icon from '@hugeicons/core-free-icons/ArrowLeft01Icon';
import ArrowRight01Icon from '@hugeicons/core-free-icons/ArrowRight01Icon';
import PauseIcon from '@hugeicons/core-free-icons/PauseIcon';
import PlayIcon from '@hugeicons/core-free-icons/PlayIcon';
import { HugeiconsIcon } from '@hugeicons/react';
import { animate, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import styles from './glass-page-reveal.module.css';

export interface GlassRevealScene {
  title: string;
  label?: string;
  image: string;
}

const ease = [0.6, 0, 0.24, 1] as const;

function RevealControl({ side, onClick }: { side: 'left' | 'right'; onClick: () => void }) {
  const reduced = useReducedMotion();
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const x = useSpring(targetX, { stiffness: 240, damping: 21 });
  const y = useSpring(targetY, { stiffness: 240, damping: 21 });

  function pull(event: PointerEvent<HTMLButtonElement>) {
    if (reduced || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    targetX.set((event.clientX - rect.left - rect.width / 2) * 0.22);
    targetY.set((event.clientY - rect.top - rect.height / 2) * 0.22);
  }

  return (
    <button
      type='button'
      className={styles.control}
      aria-label={side === 'left' ? 'Previous scene' : 'Next scene'}
      onClick={onClick}
      onPointerMove={pull}
      onPointerLeave={() => {
        targetX.set(0);
        targetY.set(0);
      }}
    >
      <motion.span className={styles.controlFace} style={{ x, y }} aria-hidden='true'>
        <HugeiconsIcon icon={side === 'left' ? ArrowLeft01Icon : ArrowRight01Icon} size={23} aria-hidden='true' />
      </motion.span>
    </button>
  );
}

const wrap = (index: number, length: number) => ((index % length) + length) % length;

type EdgeColor = [number, number, number];

function sampleEdgeColor(image: HTMLImageElement): EdgeColor | undefined {
  const sample = document.createElement('canvas');
  sample.width = 16;
  sample.height = 16;
  const context = sample.getContext('2d');
  if (!context) return;

  context.drawImage(image, 0, 0, 16, 16);
  let pixels: Uint8ClampedArray;
  try {
    pixels = context.getImageData(0, 0, 16, 16).data;
  } catch {
    // Cross-origin photos can still be drawn even when pixel access is unavailable.
    return;
  }

  const color: EdgeColor = [0, 0, 0];
  let total = 0;
  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i]!;
    const g = pixels[i + 1]!;
    const b = pixels[i + 2]!;
    const chroma = Math.max(r, g, b) - Math.min(r, g, b);
    const weight = (chroma / 255) ** 2 * (pixels[i + 3]! / 255);
    color[0] += r * weight;
    color[1] += g * weight;
    color[2] += b * weight;
    total += weight;
  }
  if (total) return [color[0] / total, color[1] / total, color[2] / total];
}

function paintCarousel(
  canvas: HTMLCanvasElement,
  images: HTMLImageElement[],
  colors: (EdgeColor | undefined)[],
  position: number,
  direction: number,
) {
  const context = canvas.getContext('2d');
  if (!context) return;

  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return;

  const pixelWidth = Math.round(width * pixelRatio);
  const pixelHeight = Math.round(height * pixelRatio);
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  context.clearRect(0, 0, width, height);

  const cardWidth = Math.min(width * 0.43, height * 0.405, 270);
  const cardHeight = cardWidth * 1.29;
  const spacing = Math.max(cardWidth + Math.min(width * 0.075, 80), width / 2 - cardWidth * 0.67);
  const centerY = height * 0.50;
  const lensWidth = (width - cardWidth) / 2;
  const edgeBand = Math.min(width * 0.13, 128);
  const radius = Math.min(12, cardWidth * 0.055);
  const tension = Math.sin(Math.PI * (position - Math.floor(position)));
  const departure = direction < 0 ? Math.ceil(position) : Math.floor(position);
  const arrival = departure + direction;
  const first = Math.floor(position - (width + cardWidth) / (2 * spacing));
  const last = Math.ceil(position + (width + cardWidth) / (2 * spacing));

  // Forecast slightly along the same position that drives the cards, keeping
  // their color visible in the edge glass through the gap before they arrive.
  for (const side of [-1, 1]) {
    const paletteIndex = position + side + direction * 0.3 * tension;
    const preceding = Math.floor(paletteIndex);
    const mix = paletteIndex - preceding;
    const firstColor = colors[wrap(preceding, colors.length)];
    const nextColor = colors[wrap(preceding + 1, colors.length)];
    const from = firstColor ?? nextColor;
    const to = nextColor ?? firstColor;
    if (!from || !to) continue;

    const rgb = from.map((channel, i) => Math.round(channel + (to[i]! - channel) * mix)).join(' ');
    context.save();
    context.translate(side < 0 ? -edgeBand * 0.18 : width + edgeBand * 0.18, centerY);
    context.scale(edgeBand * 1.32, height * 0.49);
    const light = context.createRadialGradient(0, 0, 0, 0, 0, 1);
    light.addColorStop(0, `rgb(${rgb} / 0.66)`);
    light.addColorStop(0.45, `rgb(${rgb} / 0.41)`);
    light.addColorStop(1, `rgb(${rgb} / 0)`);
    context.fillStyle = light;
    context.fillRect(-1, -1, 2, 2);
    context.restore();
  }

  for (let slot = first; slot <= last; slot++) {
    const image = images[wrap(slot, images.length)]!;
    if (!image.naturalWidth) continue;

    const departing = slot === departure;
    const arriving = slot === arrival;
    const gripSide = departing ? -direction : direction;
    const grip = (departing ? 0.74 : arriving ? 0.52 : 0) * tension;
    const drift = gripSide * cardWidth * 0.22 * grip;
    const left = width / 2 + (slot - position) * spacing - cardWidth / 2 + drift;

    // Project every column of the same photo through one continuous field.
    // The incoming tail stays in the glass while the leading edge unfurls.
    function project(x: number) {
      const side = Math.sign(x - width / 2);
      const edgeDistance = Math.min(x, width - x);
      const depth = Math.max(0, Math.min(1, 1 - edgeDistance / lensWidth));
      const local = Math.max(0, gripSide * (x - left - cardWidth / 2) / (cardWidth / 2));
      const clearance = Math.min(1, Math.abs(x - width / 2) / (cardWidth * 0.45));
      const anticipation = side === gripSide ? grip * local ** 1.8 * clearance * (0.48 + 0.52 * depth) : 0;
      const pull = 1 - (1 - depth ** 1.75) * (1 - anticipation);
      return { x: x + side * lensWidth * (0.39 + 0.14 * tension) * pull, pull };
    }

    if (project(left).x >= width || project(left + cardWidth).x <= 0) continue;

    const scale = Math.max(cardWidth / image.naturalWidth, cardHeight / image.naturalHeight);
    const sourceWidth = cardWidth / scale;
    const sourceHeight = cardHeight / scale;
    const sourceX = (image.naturalWidth - sourceWidth) / 2;
    const sourceY = (image.naturalHeight - sourceHeight) / 2;

    if (slot === position) {
      context.save();
      context.beginPath();
      context.roundRect(left, centerY - cardHeight / 2, cardWidth, cardHeight, radius);
      context.clip();
      context.drawImage(
        image, sourceX, sourceY, sourceWidth, sourceHeight,
        left, centerY - cardHeight / 2, cardWidth, cardHeight,
      );
      context.restore();
      continue;
    }

    const columns = Math.ceil(cardWidth / 1.4);
    const strip = cardWidth / columns;
    for (let column = 0; column < columns; column++) {
      const offset = column * strip;
      const start = project(left + offset);
      const end = project(left + offset + strip);
      if (end.x < 0 || start.x > width) continue;

      const midpoint = (start.x + end.x) / 2;
      const pull = (start.pull + end.pull) / 2;
      const edgeDistance = Math.min(midpoint, width - midpoint);
      const depth = Math.max(0, Math.min(1, 1 - edgeDistance / (edgeBand * 1.6)));
      const flare = Math.min(1, 0.42 * pull ** 1.55 + 0.76 * depth ** 2.2);
      const sourceMidpoint = offset + strip / 2;
      const corner = Math.max(0, radius - Math.min(sourceMidpoint, cardWidth - sourceMidpoint));
      const inset = radius - Math.sqrt(radius * radius - corner * corner);
      const sourceSpan = cardHeight - 2 * inset;
      const top = centerY - sourceSpan / 2;
      const bottom = centerY + sourceSpan / 2;
      const upper = top - (top - height * 0.07) * flare;
      const lower = bottom + (height * 0.93 - bottom) * flare;

      context.drawImage(
        image,
        sourceX + offset / scale, sourceY + inset / scale, strip / scale, sourceSpan / scale,
        start.x, upper, end.x - start.x + 0.45, lower - upper,
      );
    }
  }
}

export function GlassPageReveal({ scenes }: { scenes: readonly [GlassRevealScene, GlassRevealScene, ...GlassRevealScene[]] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const running = useRef<ReturnType<typeof animate> | null>(null);
  const position = useMotionValue(0);
  const travel = useRef(0);
  const active = scenes[index % scenes.length]!;

  useEffect(() => {
    const surface = canvas.current;
    if (!surface) return;

    const images = scenes.map(() => new Image());
    const colors: (EdgeColor | undefined)[] = images.map(() => undefined);
    const render = () => paintCarousel(surface, images, colors, position.get(), travel.current);
    const resize = new ResizeObserver(render);
    const unsubscribe = position.on('change', render);
    resize.observe(surface);
    images.forEach((image, i) => {
      image.onload = () => {
        colors[i] = sampleEdgeColor(image);
        render();
      };
      image.src = scenes[i]!.image;
    });

    return () => {
      running.current?.stop();
      running.current = null;
      resize.disconnect();
      unsubscribe();
      images.forEach((image) => { image.onload = null; });
    };
  }, [position, scenes]);

  const step = useCallback((direction: -1 | 1) => {
    if (running.current) return;
    travel.current = direction;
    const next = Math.round(position.get()) + direction;
    const settle = () => {
      const wrapped = wrap(next, scenes.length);
      position.set(wrapped);
      setIndex(wrapped);
      running.current = null;
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      settle();
      return;
    }

    running.current = animate(position, next, { duration: 0.92, ease, onComplete: settle });
  }, [position, scenes.length]);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePlayback = () => setPlaying(!preference.matches);
    updatePlayback();
    preference.addEventListener('change', updatePlayback);
    return () => preference.removeEventListener('change', updatePlayback);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) step(1);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [index, playing, step]);

  return (
    <section
      className={styles.stage}
      aria-label='Liquid glass carousel'
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          step(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
    >
      <canvas ref={canvas} className={styles.track} aria-hidden='true' />
      {(['left', 'right'] as const).map((side) => (
        <div key={side} className={styles.edgeBlur} data-side={side} aria-hidden='true'>
          <div />
          <div />
          <div />
          <div />
        </div>
      ))}
      <button
        type='button'
        className={styles.control + ' ' + styles.playback}
        aria-label={playing ? 'Pause autoplay' : 'Start autoplay'}
        onClick={() => setPlaying((current) => !current)}
      >
        <span className={styles.controlFace} aria-hidden='true'>
          <HugeiconsIcon icon={playing ? PauseIcon : PlayIcon} size={20} aria-hidden='true' />
        </span>
      </button>
      <div className={styles.footer}>
        <RevealControl side='left' onClick={() => step(-1)} />
        <div className={styles.caption} aria-live={playing ? 'off' : 'polite'} aria-atomic='true'>
          {active.label && <span>{active.label}</span>}
          <h2>{active.title}</h2>
        </div>
        <RevealControl side='right' onClick={() => step(1)} />
      </div>
    </section>
  );
}
