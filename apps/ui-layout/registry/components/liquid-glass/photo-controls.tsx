'use client';

import { useRef, useState, type CSSProperties } from 'react';
import { LiquidGlass } from '@/components/ui/liquid-glass';

const photos = [
  { src: '/image-effects/pager-01.webp', alt: 'Looking down an orange spiral staircase' },
  {
    src: '/image-effects/tide-study.webp',
    alt: 'White surf breaking over a dark sand shore',
  },
  {
    src: '/image-effects/meadow-stream.webp',
    alt: 'A stream winding through sunlit green hills',
  },
];

const button: CSSProperties = {
  display: 'grid',
  placeItems: 'center',
  width: 'clamp(64px, 17vw, 86px)',
  height: 'clamp(64px, 17vw, 86px)',
  padding: 0,
  borderRadius: '50%',
  border: 0,
  color: 'inherit',
  textShadow: 'inherit',
  filter: 'drop-shadow(0 1px 2px #1119)',
  cursor: 'pointer',
};

function Chevron({ previous = false }: { previous?: boolean }) {
  return (
    <svg aria-hidden='true' width='36' height='36' viewBox='0 0 24 24' fill='none'>
      <path
        d={previous ? 'M15 5 8 12l7 7' : 'm9 5 7 7-7 7'}
        stroke='currentColor'
        strokeWidth='2.25'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}

export default function PhotoControls() {
  const stage = useRef<HTMLElement>(null);
  const dragged = useRef(false);
  const photo = useRef<HTMLImageElement>(null);
  const [index, setIndex] = useState(0);
  const change = (offset: number) => setIndex((i) => (i + offset + photos.length) % photos.length);

  return (
    <figure
      ref={stage}
      aria-label='Photo gallery'
      style={{
        position: 'relative',
        width: '100%',
        height: '100svh',
        margin: 0,
        overflow: 'hidden',
      }}
    >
      <img
        ref={photo}
        src={photos[index].src}
        alt={photos[index].alt}
        draggable={false}
        style={{ height: '100%', width: '100%', objectFit: 'cover', display: 'block' }}
      />
      <div
        style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
      >
        <LiquidGlass
          role='group'
          aria-label='Photo controls'
          backdropImage={photo}
          dragWithin={stage}
          dragSnapToOrigin
          dragTransition={{ bounceStiffness: 390, bounceDamping: 31 }}
          onPointerDownCapture={() => { dragged.current = false; }}
          onDragStart={() => { dragged.current = true; }}
          onClickCapture={(event) => {
            if (dragged.current && event.detail > 0) event.stopPropagation();
          }}
          onKeyDown={(event) => {
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
            event.preventDefault();
            change(event.key === 'ArrowLeft' ? -1 : 1);
          }}
          borderRadius='999px'
          frost={0}
          bevel={0.22}
          refraction={1.4}
          glowIntensity='sm'
          shadowIntensity='sm'
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '4px 8px',
            userSelect: 'none',
            color: 'white',
            textShadow: '0 1px 4px #111',
          }}
        >
          <button
            type='button'
            aria-label='Previous photo'
            className='hover:bg-white/15 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white'
            style={button}
            onClick={() => change(-1)}
          >
            <Chevron previous />
          </button>
          <output
            aria-live='polite'
            style={{
              font: '700 clamp(22px, 5vw, 30px) system-ui',
              minWidth: 76,
              textAlign: 'center',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {index + 1} / {photos.length}
          </output>
          <button
            type='button'
            aria-label='Next photo'
            className='hover:bg-white/15 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white'
            style={button}
            onClick={() => change(1)}
          >
            <Chevron />
          </button>
        </LiquidGlass>
      </div>
    </figure>
  );
}
