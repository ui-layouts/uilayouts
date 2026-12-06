'use client';

import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type RefObject } from 'react';
import { LiquidGlass } from '@/components/ui/liquid-glass';

const accent = '#63bda8';
const rail = '#d6e7e3';
const surface = '#f3faf8';
const spring = { type: 'spring', stiffness: 490, damping: 30 } as const;

function usePress() {
  const [pressed, setPressed] = useState(false);
  useEffect(() => {
    if (!pressed) return;
    const release = () => setPressed(false);
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    window.addEventListener('blur', release);
    return () => {
      window.removeEventListener('pointerup', release);
      window.removeEventListener('pointercancel', release);
      window.removeEventListener('blur', release);
    };
  }, [pressed]);

  return {
    pressed,
    events: {
      onPointerDown: (event: PointerEvent) => {
        if (event.isPrimary && event.button === 0) setPressed(true);
      },
      onKeyDown: (event: KeyboardEvent) => {
        if (event.key === ' ' || event.key === 'Enter') setPressed(true);
      },
      onKeyUp: () => setPressed(false),
      onBlur: () => setPressed(false),
    },
  };
}

function Track({ image, width, height, children }: {
  image: RefObject<HTMLImageElement | null>;
  width: number;
  height: number;
  children: string;
}) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="${surface}"/>${children}</svg>`;
  return (
    <img
      ref={image}
      src={'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)}
      alt=''
      draggable={false}
      className='pointer-events-none absolute inset-0 size-full object-cover'
    />
  );
}

function Thumb({ image, left, pressed, follow = false, glide = false, width = '42px' }: {
  image: RefObject<HTMLImageElement | null>;
  left: string;
  pressed: boolean;
  follow?: boolean;
  glide?: boolean;
  width?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <LiquidGlass
      aria-hidden='true'
      backdropImage={image}
      borderRadius='999px'
      width={width}
      height='24px'
      frost={0}
      edgeHighlight={0.32}
      bevel={0.23}
      refraction={1.15}
      initial={false}
      animate={{
        left: glide && !reduced ? [null, '50%', '50%', left] : left,
        scaleX: pressed ? 1.25 : 1,
        scaleY: pressed ? 1.24 : 1,
      }}
      transition={reduced ? { duration: 0 } : {
        ...spring,
        left: glide
          ? { duration: .38, times: [0, .42, .56, 1], ease: 'easeInOut' }
          : follow ? { duration: 0 } : spring,
      }}
      style={{
        position: 'absolute',
        top: '50%',
        x: '-50%',
        y: '-50%',
        pointerEvents: 'none',
        boxShadow: '0 1px 5px #12363035',
      }}
    >
      <span
        data-glass-thumb={pressed ? 'pressed' : 'rest'}
        className='absolute inset-0 rounded-full bg-[#fafdfe] transition-opacity duration-150 motion-reduce:transition-none'
        style={{ opacity: pressed ? 0 : 1 }}
      />
    </LiquidGlass>
  );
}

export function GlassSlider({ label, value, onValueChange }: {
  label: string;
  value: number;
  onValueChange: (value: number) => void;
}) {
  const image = useRef<HTMLImageElement>(null);
  const { pressed, events } = usePress();
  const progress = Math.min(100, Math.max(0, value));
  const thumbX = 21 + 218 * progress / 100;

  return (
    <div className='relative h-12 w-full max-w-[260px]'>
      <Track image={image} width={260} height={48}>
        {`<rect x="21" y="21" width="218" height="6" rx="3" fill="${rail}"/><rect x="21" y="21" width="${thumbX - 21}" height="6" rx="3" fill="${accent}"/>`}
      </Track>
      <Thumb image={image} left={`${thumbX / 2.6}%`} pressed={pressed} follow={pressed} />
      <input
        {...events}
        aria-label={label}
        className='absolute inset-0 size-full cursor-ew-resize appearance-none rounded-full bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 [&::-moz-range-thumb]:w-[42px] [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-transparent [&::-webkit-slider-thumb]:w-[42px] [&::-webkit-slider-thumb]:appearance-none'
        type='range'
        min={0}
        max={100}
        value={progress}
        onChange={(event) => onValueChange(event.currentTarget.valueAsNumber)}
      />
    </div>
  );
}

export function GlassSwitch({ label, checked, onCheckedChange, disabled }: {
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
}) {
  const image = useRef<HTMLImageElement>(null);
  const { pressed, events } = usePress();

  return (
    <button
      {...events}
      type='button'
      role='switch'
      aria-label={label}
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      className='relative h-12 w-[104px] cursor-pointer overflow-visible rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 disabled:cursor-not-allowed disabled:opacity-50'
    >
      <Track image={image} width={104} height={48}>
        {`<rect x="3" y="8" width="98" height="32" rx="16" fill="${checked ? accent : rail}"/>`}
      </Track>
      <Thumb image={image} left={checked ? '72%' : '28%'} pressed={pressed} glide />
    </button>
  );
}
