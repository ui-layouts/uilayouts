'use client';

import { Aperture } from 'lucide-react';
import { useId, useRef, useState } from 'react';
import { Glassmorphism } from '@/components/ui/glassmorphism';
import { LiquidGlass } from '@/components/ui/liquid-glass';

const blurOptions = ['sm', 'md', 'lg', 'xl'] as const;
const edgeOptions = ['none', 'xs', 'sm', 'md', 'lg', 'xl'] as const;
const cardClass = 'grid h-32 w-40 place-items-center text-white';
const frostClass = 'bg-[#193349] supports-[backdrop-filter:blur(1px)]:bg-black/20';
const fieldClass = 'h-9 min-w-0 w-full rounded-md border border-input bg-background px-2 text-sm';

const finishes = {
  frosted: { label: 'Frosted', detail: 'Backdrop blur softens the shoreline under the panel.' },
  liquid: {
    label: 'Liquid glass',
    detail: 'Look for the shoreline bending where it crosses the rounded rim.',
  },
} as const;

export function LiquidGlassPlayground() {
  const finishGroup = useId();
  const photo = useRef<HTMLImageElement>(null);
  const [finish, setFinish] = useState<keyof typeof finishes>('liquid');
  const [blur, setBlur] = useState<(typeof blurOptions)[number]>('sm');
  const [edge, setEdge] = useState<(typeof edgeOptions)[number]>('sm');
  const [radius, setRadius] = useState(32);
  const [refraction, setRefraction] = useState(1.3);

  const borderRadius = `${radius}px`;
  const frostedClassName = `${cardClass} ${frostClass}`;
  const isLiquid = finish === 'liquid';
  const sample = (
    <span className='relative z-30 grid justify-items-center gap-1.5 text-sm font-medium drop-shadow-md'>
      <Aperture size={48} strokeWidth={1.35} aria-hidden='true' />
      Glass surface
    </span>
  );
  const code = isLiquid
    ? `<LiquidGlass
  backdropImage={photo}
  refraction={${refraction}}
  borderRadius="${borderRadius}"
  blurIntensity="${blur}"
  className="${cardClass}"
>
  <span>Glass surface</span>
</LiquidGlass>`
    : `<Glassmorphism
  draggable={false}
  blurIntensity="${blur}"
  shadowIntensity="${edge}"
  borderRadius="${borderRadius}"
  className="${frostedClassName}"
>
  <span className="relative z-30">
    Glass surface
  </span>
</Glassmorphism>`;

  return (
    <div className='not-prose my-5 overflow-hidden rounded-xl border border-border bg-card'>
      <fieldset className='flex flex-wrap items-center gap-2 px-4 pt-4'>
        <legend className='sr-only'>Surface finish</legend>
        {(Object.keys(finishes) as (keyof typeof finishes)[]).map((option) => (
          <label key={option} className='cursor-pointer'>
            <input
              type='radio'
              name={finishGroup}
              className='peer sr-only'
              checked={finish === option}
              onChange={() => setFinish(option)}
            />
            <span className='block rounded-md border border-border px-3 py-1.5 text-sm peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring'>
              {finishes[option].label}
            </span>
          </label>
        ))}
      </fieldset>
      <p className='px-4 pt-2 pb-3 text-sm text-muted-foreground' aria-live='polite'>
        {finishes[finish].detail}
      </p>
      <div className='grid border-y border-border sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]'>
        <div
          role='group'
          aria-label='Glass preview'
          className='relative isolate grid min-h-56 place-items-center overflow-hidden bg-[#102c43] p-4'
        >
          <img
            ref={photo}
            src='/image-effects/tide-study.webp'
            alt=''
            className='absolute inset-0 -z-10 size-full object-cover'
          />
          {isLiquid ? (
            <LiquidGlass
              backdropImage={photo}
              refraction={refraction}
              borderRadius={borderRadius}
              blurIntensity={blur}
              className={cardClass}
            >
              {sample}
            </LiquidGlass>
          ) : (
            <Glassmorphism
              draggable={false}
              borderRadius={borderRadius}
              blurIntensity={blur}
              shadowIntensity={edge}
              className={frostedClassName}
            >
              {sample}
            </Glassmorphism>
          )}
        </div>
        <div className='min-w-0 border-t border-border bg-muted/35 sm:border-t-0 sm:border-l'>
          <p className='border-b border-border px-4 py-2 text-xs font-medium text-muted-foreground'>
            JSX
          </p>
          <pre
            className='whitespace-pre-wrap break-words px-4 py-3 text-xs leading-5'
            aria-label='Live JSX example'
          >
            <code>{code}</code>
          </pre>
        </div>
      </div>
      <div className='grid gap-3 p-4 sm:grid-cols-3'>
        <label className='grid content-start gap-1.5 text-sm'>
          Blur intensity
          <select
            className={fieldClass}
            value={blur}
            onChange={(event) => setBlur(event.target.value as typeof blur)}
          >
            {blurOptions.map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
        {isLiquid ? (
          <label className='grid content-start gap-1.5 text-sm'>
            <span className='flex justify-between gap-2'>
              Refraction <span className='tabular-nums text-muted-foreground'>{refraction}</span>
            </span>
            <input
              type='range'
              min={0}
              max={3}
              step={0.1}
              value={refraction}
              onChange={(event) => setRefraction(event.target.valueAsNumber)}
              className='h-9 w-full accent-primary'
            />
          </label>
        ) : (
          <label className='grid content-start gap-1.5 text-sm'>
            Edge highlight
            <select
              className={fieldClass}
              value={edge}
              onChange={(event) => setEdge(event.target.value as typeof edge)}
            >
              {edgeOptions.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>
        )}
        <label className='grid content-start gap-1.5 text-sm'>
          <span className='flex justify-between gap-2'>
            Corner radius <span className='tabular-nums text-muted-foreground'>{borderRadius}</span>
          </span>
          <input
            type='range'
            min={4}
            max={64}
            step={2}
            value={radius}
            onChange={(event) => setRadius(event.target.valueAsNumber)}
            className='h-9 w-full accent-primary'
            aria-valuetext={borderRadius}
          />
        </label>
      </div>
    </div>
  );
}
