'use client';

import { useReducedMotion } from 'motion/react';
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type RefObject } from 'react';
import { LiquidGlass } from '@/components/ui/liquid-glass';

const accent = '#171717';
const rail = '#e7e7e7';
const switchOn = '#30ba72';
const thumbWidth = 60;
const controlHeight = 68;
const sliderMaxWidth = 380;
const switchWidth = 128;
const switchThumbWidth = 52;
const switchTravel = 0.28;
const switchRailInset = 3;
const switchThumbInset = switchRailInset + 5 + switchThumbWidth / 2;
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
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${children}</svg>`;
  return (
    <img
      ref={image}
      src={'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)}
      alt=''
      draggable={false}
      className='pointer-events-none absolute inset-0 size-full object-cover drop-shadow-[0_1px_2px_#00000026]'
    />
  );
}

function Thumb({ image, left, pressed, follow = false, glide = false, width = thumbWidth }: {
  image: RefObject<HTMLImageElement | null>;
  left: string;
  pressed: boolean;
  follow?: boolean;
  glide?: boolean;
  width?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <LiquidGlass
      aria-hidden='true'
      backdropImage={image}
      borderRadius='999px'
      width={`${width}px`}
      height='34px'
      frost={0}
      edgeHighlight={0.32}
      bevel={0.23}
      refraction={1.15}
      initial={false}
      animate={{
        left,
        scaleX: pressed ? (glide ? 1.28 : 1.25) : 1,
        scaleY: pressed ? (glide ? 1.54 : 1.24) : 1,
      }}
      transition={reduced ? { duration: 0 } : {
        ...spring,
        ...(glide && { scaleX: { duration: .12, ease: 'easeOut' }, scaleY: { duration: .12, ease: 'easeOut' } }),
        left: glide
          ? { type: 'tween', duration: switchTravel, ease: 'easeInOut' }
          : follow ? { duration: 0 } : spring,
      }}
      style={{
        position: 'absolute',
        top: '50%',
        x: '-50%',
        y: '-50%',
        pointerEvents: 'none',
        boxShadow: '0 1px 5px #00000026',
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
  const track = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(sliderMaxWidth);
  useEffect(() => {
    if (!track.current) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width > thumbWidth) setWidth(entry.contentRect.width);
    });
    observer.observe(track.current);
    return () => observer.disconnect();
  }, []);
  const { pressed, events } = usePress();
  const progress = Math.min(100, Math.max(0, value));
  const inset = thumbWidth / 2;
  const railWidth = width - thumbWidth;
  const filled = railWidth * progress / 100;

  return (
    <div ref={track} className='relative w-full' style={{ height: controlHeight, maxWidth: sliderMaxWidth }}>
      <Track image={image} width={width} height={controlHeight}>
        {`<rect x="${inset}" y="29" width="${railWidth}" height="10" rx="5" fill="${rail}"/><rect x="${inset}" y="29" width="${filled}" height="10" rx="5" fill="${accent}"/>`}
      </Track>
      <Thumb image={image} left={`${(inset + filled) / width * 100}%`} pressed={pressed} follow={pressed} />
      <input
        {...events}
        aria-label={label}
        className='absolute inset-0 size-full cursor-ew-resize appearance-none rounded-full bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current [&::-moz-range-thumb]:w-[60px] [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-transparent [&::-webkit-slider-thumb]:w-[60px] [&::-webkit-slider-thumb]:appearance-none'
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
  const reduced = useReducedMotion();
  const lastChecked = useRef(checked);
  const [traveling, setTraveling] = useState(false);

  useLayoutEffect(() => {
    const changed = lastChecked.current !== checked;
    lastChecked.current = checked;
    if (reduced || !changed) {
      setTraveling(false);
      return;
    }
    setTraveling(true);
    const reset = window.setTimeout(() => setTraveling(false), switchTravel * 1000);
    return () => window.clearTimeout(reset);
  }, [checked, reduced]);

  return (
    <button
      type='button'
      role='switch'
      aria-label={label}
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      style={{ width: switchWidth, height: controlHeight }}
      className='relative cursor-pointer overflow-visible rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-50'
    >
      <Track image={image} width={switchWidth} height={controlHeight}>
        {`<rect x="${switchRailInset}" y="12" width="${switchWidth - 2 * switchRailInset}" height="44" rx="22" fill="${checked ? switchOn : rail}"/>`}
      </Track>
      <Thumb image={image} left={`${checked ? switchWidth - switchThumbInset : switchThumbInset}px`} pressed={traveling} width={switchThumbWidth} glide />
    </button>
  );
}
