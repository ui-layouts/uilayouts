'use client';

import * as Tabs from '@radix-ui/react-tabs';
import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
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
      onPointerDown: (event: React.PointerEvent) => {
        if (event.isPrimary && event.button === 0) setPressed(true);
      },
      onKeyDown: (event: React.KeyboardEvent) => {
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

function Thumb({ image, left, pressed, follow = false, width = '36px' }: {
  image: RefObject<HTMLImageElement | null>;
  left: string;
  pressed: boolean;
  follow?: boolean;
  width?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <LiquidGlass
      aria-hidden='true'
      backdropImage={image}
      borderRadius='999px'
      width={width}
      height='22px'
      frost={0}
      bevel={0.23}
      refraction={1.15}
      initial={false}
      animate={{ left, scaleX: pressed ? 1.34 : 1, scaleY: pressed ? 1.38 : 1 }}
      transition={reduced ? { duration: 0 } : { ...spring, left: follow ? { duration: 0 } : spring }}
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
        className='absolute inset-0 rounded-full bg-white transition-opacity duration-150 motion-reduce:transition-none'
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
  const thumbX = 18 + 204 * progress / 100;

  return (
    <div className='relative h-11 w-full max-w-[240px]'>
      <Track image={image} width={240} height={44}>
        {`<rect x="18" y="19" width="204" height="6" rx="3" fill="${rail}"/><rect x="18" y="19" width="${thumbX - 18}" height="6" rx="3" fill="${accent}"/>`}
      </Track>
      <Thumb image={image} left={`${thumbX / 2.4}%`} pressed={pressed} follow={pressed} />
      <input
        {...events}
        aria-label={label}
        className='absolute inset-0 size-full cursor-ew-resize appearance-none rounded-full bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 [&::-moz-range-thumb]:w-9 [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-transparent [&::-webkit-slider-thumb]:w-9 [&::-webkit-slider-thumb]:appearance-none'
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
      className='relative h-11 w-[84px] cursor-pointer overflow-visible rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 disabled:cursor-not-allowed disabled:opacity-50'
    >
      <Track image={image} width={84} height={44}>
        {`<rect x="2" y="8" width="80" height="28" rx="14" fill="${checked ? accent : rail}"/>`}
      </Track>
      <Thumb image={image} left={checked ? '71%' : '29%'} pressed={pressed} />
    </button>
  );
}

export function GlassTabs({ label, value, onValueChange, items }: {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  items: { value: string; label: string; content: ReactNode }[];
}) {
  const image = useRef<HTMLImageElement>(null);
  const { pressed, events } = usePress();
  const selected = items.findIndex((item) => item.value === value);
  if (!items.length) return null;
  const segment = 100 / items.length;

  return (
    <Tabs.Root value={value} onValueChange={onValueChange} className='w-full'>
      <Tabs.List
        {...events}
        aria-label={label}
        className='relative isolate flex h-11 rounded-full'
      >
        <Track image={image} width={240} height={44}>
          {`<rect x="2" y="8" width="236" height="28" rx="14" fill="${rail}"/><path d="M4 26 Q64 14 120 23 T236 19" fill="none" stroke="${accent}" stroke-width="9"/>`}
        </Track>
        {selected >= 0 && (
          <Thumb image={image} width={`calc(${segment}% - 8px)`} left={`${(selected + .5) * segment}%`} pressed={pressed} />
        )}
        {items.map((item) => (
          <Tabs.Trigger
            key={item.value}
            value={item.value}
            className='relative z-10 min-w-0 flex-1 cursor-pointer truncate rounded-full px-1 text-xs font-semibold text-teal-950 focus-visible:outline-2 focus-visible:outline-teal-700'
          >
            {item.label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {items.map((item) => (
        <Tabs.Content key={item.value} value={item.value} className='mt-3 text-sm text-teal-950'>
          {item.content}
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
