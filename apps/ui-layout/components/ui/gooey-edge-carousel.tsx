'use client';

import ArrowLeft01Icon from '@hugeicons/core-free-icons/ArrowLeft01Icon';
import ArrowRight01Icon from '@hugeicons/core-free-icons/ArrowRight01Icon';
import PauseIcon from '@hugeicons/core-free-icons/PauseIcon';
import PlayIcon from '@hugeicons/core-free-icons/PlayIcon';
import { HugeiconsIcon } from '@hugeicons/react';
import { animate } from 'motion/react';
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import styles from './gooey-edge-carousel.module.css';

export interface GooeyEdgeItem {
  label: string;
  content: ReactNode;
}

const wrap = (index: number, length: number) => ((index % length) + length) % length;
const clamp = (amount: number) => Math.max(0, Math.min(1, amount));

const smooth = (amount: number) => amount * amount * (3 - 2 * amount);

function gelMap(right: boolean) {
  const size = 80;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d');
  if (!context) return '';

  const map = context.createImageData(size, size);
  for (let row = 0; row < size; row++) {
    const y = row / (size - 1);
    for (let column = 0; column < size; column++) {
      const u = column / (size - 1);
      const x = right ? 1 - u : u;
      // Sample the same photo through a rolling fold. Different rows are
      // pulled different distances, so subjects bend inside the silhouette.
      const grip = (1 - x) ** 1.4;
      const phase = Math.PI * (2.8 * x + 0.55) + (y - 0.5) * 3.8;
      const verticalEnvelope = Math.sin(Math.PI * y) ** 0.48;
      const horizontal = grip * (72 + 34 * Math.cos(phase));
      const vertical = grip * (94 * Math.sin(phase) + 23 * (0.5 - y)) * verticalEnvelope;
      const offset = (row * size + column) * 4;
      map.data[offset] = 128 + (right ? -horizontal : horizontal);
      map.data[offset + 1] = 128 + vertical;
      map.data[offset + 3] = 255;
    }
  }
  context.putImageData(map, 0, 0);
  return canvas.toDataURL();
}

function flowingOutline(x: number, width: number, stageWidth: number, zone: number, pull: number) {
  const inset = 50 - 50 / (1 + 0.48 * pull);
  const top = Array.from({ length: 29 }, (_, index) => {
    const column = width * index / 28;
    const screenX = x + column;
    const distance = Math.min(screenX, stageWidth - screenX);
    const depth = smooth(clamp(1 - (distance - zone * 0.6) / (zone * 1.6)));
    return { x: column / width * 100, y: inset * (1 - depth) };
  });
  const outline = [...top, ...[...top].reverse().map(({ x, y }) => ({ x, y: 100 - y }))];
  return `polygon(${outline.map(({ x, y }) => `${x}% ${y}%`).join(', ')})`;
}

export function GooeyEdgeCarousel({ items, autoplay = true }: {
  items: readonly [GooeyEdgeItem, GooeyEdgeItem, ...GooeyEdgeItem[]];
  autoplay?: boolean;
}) {
  const filterId = useId();
  const stage = useRef<HTMLElement>(null);
  const animation = useRef<ReturnType<typeof animate> | null>(null);
  const [width, setWidth] = useState(760);
  const [{ current, position }, setSlide] = useState({ current: 0, position: 0 });
  const [playing, setPlaying] = useState(false);
  const [maps, setMaps] = useState<readonly string[]>([]);
  const cardWidth = Math.min(248, width * 0.41);
  const zone = Math.min(190, width * 0.145, (width - cardWidth) * 0.21);
  const pitch = Math.max(cardWidth + width * 0.075, width * 0.325);
  const active = items[wrap(current, items.length)]!;
  const flex = Math.sin(Math.PI * Math.abs(position - current));

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    setMaps([gelMap(false), gelMap(true)]);
    const observer = new ResizeObserver(([entry]) => {
      if (entry && entry.contentRect.width > 0) setWidth(entry.contentRect.width);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      animation.current?.stop();
    };
  }, []);

  useEffect(() => {
    setPlaying(autoplay && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, [autoplay]);

  const step = useCallback((direction: -1 | 1) => {
    if (animation.current) return;
    const target = current + direction;
    const complete = () => {
      setSlide({ current: target, position: target });
      animation.current = null;
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      complete();
      return;
    }

    animation.current = animate(current, target, {
      duration: 1.25,
      ease: [0.42, 0, 0.22, 1],
      onUpdate: (position) => setSlide({ current, position }),
      onComplete: complete,
    });
  }, [current]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => step(1), 3000);
    return () => window.clearTimeout(timer);
  }, [playing, step]);

  const cards = Array.from({ length: 5 }, (_, offset) => {
    const slot = current + offset - 2;
    const x = width / 2 + (slot - position) * pitch - cardWidth / 2;
    return { slot, x, item: items[wrap(slot, items.length)]! };
  });

  return (
    <section
      ref={stage}
      className={styles.stage}
      aria-label='Gooey edge carousel'
      onKeyDown={(event) => {
        if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
        event.preventDefault();
        step(event.key === 'ArrowLeft' ? -1 : 1);
      }}
    >
      <div className={styles.track} data-card-track>
        {cards.map(({ slot, x, item }) => {
          const edge = Math.min(x, width - x - cardWidth);
          const pull = smooth(clamp(1 - (edge - zone * 0.6) / (zone * 1.6)));
          const right = x + cardWidth / 2 > width / 2;
          const bend = flex * Math.max(0, 1 - Math.abs(slot - position) * 0.52);
          const stretch = cardWidth * 0.54 * pull;
          const stretchedWidth = cardWidth + stretch;
          const left = x - (right ? 0 : stretch);
          const deformation = 92 * pull + 14 * bend;
          const map = maps[right ? 1 : 0];
          const overscan = map ? 1 + deformation * 0.0022 : 1;
          const surface = filterId + '-' + slot;
          return (
            <div
              key={slot}
              className={styles.card}
              data-gel-side={right ? 'right' : 'left'}
              data-flowing={pull > 0 ? 'true' : undefined}
              data-current-card={slot === current ? '' : undefined}
              aria-hidden={slot === current ? undefined : true}
              inert={slot !== current}
              style={{
                width: stretchedWidth,
                transform: `translate3d(${left}px, -50%, 0) scaleY(${1 + 0.48 * pull})`,
                clipPath: pull ? flowingOutline(left, stretchedWidth, width, zone, pull) : undefined,
              }}
            >
              {map && deformation > 0.2 && (
                <svg className={styles.filter} aria-hidden='true' focusable='false'>
                  <filter id={surface} x='-12%' y='-12%' width='124%' height='124%' colorInterpolationFilters='sRGB'>
                    <feImage href={map} preserveAspectRatio='none' result='flex-map' />
                    <feDisplacementMap in='SourceGraphic' in2='flex-map' scale={deformation} xChannelSelector='R' yChannelSelector='G' />
                  </filter>
                </svg>
              )}
              <div
                className={styles.surface}
                style={{
                  width: cardWidth,
                  filter: map && deformation > 0.2 ? `url(#${surface})` : undefined,
                  transform: `translateX(${stretch / 2}px) scale(${stretchedWidth / cardWidth * overscan}, ${overscan})`,
                }}
              >
                {item.content}
              </div>
            </div>
          );
        })}
      </div>
      <div className={styles.controls}>
        <button type='button' aria-label='Previous slide' onClick={() => step(-1)}><HugeiconsIcon icon={ArrowLeft01Icon} size={23} aria-hidden='true' /></button>
        <span aria-live={playing ? 'off' : 'polite'}>{active.label}</span>
        <button type='button' aria-label='Next slide' onClick={() => step(1)}><HugeiconsIcon icon={ArrowRight01Icon} size={23} aria-hidden='true' /></button>
      </div>
      {autoplay && (
        <button
          type='button'
          className={styles.playback}
          aria-label={playing ? 'Pause autoplay' : 'Start autoplay'}
          onClick={() => setPlaying((value) => !value)}
        >
          <HugeiconsIcon icon={playing ? PauseIcon : PlayIcon} size={20} aria-hidden='true' />
        </button>
      )}
    </section>
  );
}
