'use client';

import { useRef } from 'react';
import { LiquidGlass } from '@/components/ui/liquid-glass';

export default function TideCard({
  assetBase =
    'https://cdn.jsdelivr.net/gh/ui-layouts/uilayouts@ee79e4bacac38d4cad4a2aa9f1b5e3c43a5475ed/apps/ui-layout/public/image-effects',
}: { assetBase?: string }) {
  const stage = useRef<HTMLElement>(null);
  const shore = useRef<HTMLImageElement>(null);
  return (
    <figure
      ref={stage}
      aria-label='Tide study'
      style={{
        position: 'relative',
        isolation: 'isolate',
        width: '100%',
        height: '100svh',
        overflow: 'hidden',
        margin: 0,
        display: 'grid',
        placeItems: 'center',
      }}
    >
      <img
        crossOrigin='anonymous'
        ref={shore}
        src={`${assetBase}/tide-study.webp`}
        alt='White surf curling onto a black sand shore'
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />
      <LiquidGlass
        backdropImage={shore}
        dragWithin={stage}
        dragSnapToOrigin
        dragTransition={{ bounceStiffness: 420, bounceDamping: 34 }}
        role='group'
        aria-label='Tide card'
        title='Drag the card and release to return.'
        width='min(86%, 320px)'
        borderRadius='26px'
        bevel={0.12}
        frost={0}
        refraction={1.3}
        glowIntensity='md'
        style={{
          padding: 'clamp(16px, 5vw, 28px)',
          color: 'white',
          fontFamily: 'system-ui, sans-serif',
          overflow: 'hidden',
        }}
      >
        <div
          aria-hidden='true'
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(8,31,30,.56)',
            pointerEvents: 'none',
          }}
        />
        <div style={{ position: 'relative' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: 17,
              fontWeight: 530,
            }}
          >
            Tide height
            <svg
              aria-hidden='true'
              viewBox='0 0 20 16'
              width='19'
              fill='none'
              stroke='currentColor'
              strokeWidth='1.35'
            >
              <path d='M1 7Q4 3 7 6T13 6T19 6M1 12Q4 8 7 11T13 11T19 11' />
            </svg>
          </div>
          <div
            style={{
              margin: '18px 0 14px',
              fontSize: 'clamp(55px, 10vw, 76px)',
              lineHeight: 1,
              letterSpacing: '-.06em',
              fontWeight: 450,
            }}
          >
            1.8 <span style={{ fontSize: 24, letterSpacing: '-.05em' }}>m</span>
          </div>
          <svg
            role='img'
            aria-label='Illustrative tide trend rising toward high tide'
            viewBox='0 0 240 70'
            width='100%'
            fill='none'
            style={{ display: 'block', marginBottom: 8 }}
          >
            <path d='M2 20H238M2 43H238M2 66H238' stroke='currentColor' opacity='.24' />
            <path
              d='M2 58C36 58 52 54 75 42S115 15 148 15 198 35 238 46'
              stroke='currentColor'
              strokeWidth='2.5'
              strokeLinecap='round'
            />
            <path d='M108 25V66' stroke='currentColor' strokeDasharray='3 4' opacity='.6' />
            <circle cx='108' cy='25' r='4.5' fill='currentColor' />
          </svg>
          <span style={{ fontSize: 14, fontWeight: 600 }}>Rising tide</span>
        </div>
      </LiquidGlass>
    </figure>
  );
}
