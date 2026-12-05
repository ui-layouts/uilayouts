'use client';
import { Camera } from 'lucide-react';
import { useRef } from 'react';
import { LiquidGlass } from '@/components/ui/liquid-glass';

function HomeIcon() {
  return (
    <svg viewBox='0 0 32 32' width='35%' fill='currentColor' aria-hidden='true'>
      <path d='m3 14 12-11a1.5 1.5 0 0 1 2 0l12 11v14a1 1 0 0 1-1 1h-8v-9h-8v9H4a1 1 0 0 1-1-1z' />
    </svg>
  );
}

function CameraIcon() {
  return <Camera aria-hidden='true' style={{ width: '35%', height: 'auto' }} strokeWidth={2.5} />;
}

export default function LandscapeIcons({
  assetBase =
    'https://cdn.jsdelivr.net/gh/ui-layouts/uilayouts@ee79e4bacac38d4cad4a2aa9f1b5e3c43a5475ed/apps/ui-layout/public/image-effects',
}: { assetBase?: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  return (
    <div
      ref={stage}
      role='group'
      aria-label='Clear glass Home and Camera icons'
      style={{
        position: 'relative',
        isolation: 'isolate',
        width: '100%',
        height: '100svh',
        containerType: 'inline-size',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'clamp(14px,8%,65px)',
      }}
    >
      <img
        crossOrigin='anonymous'
        ref={photo}
        src={`${assetBase}/meadow-stream.webp`}
        alt=''
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />
      {[
        { label: 'Home', Icon: HomeIcon },
        { label: 'Camera', Icon: CameraIcon },
      ].map(({ label, Icon }) => (
        <LiquidGlass
          key={label}
          dragWithin={stage}
          dragSnapToOrigin
          dragTransition={{ bounceStiffness: 420, bounceDamping: 34 }}
          role='group'
          aria-roledescription='movable lens'
          title='Drag and release to return. Use arrow keys to nudge or Home to reset.'
          backdropImage={photo}
          width='clamp(92px,34cqw,190px)'
          height='clamp(92px,34cqw,190px)'
          borderRadius='50%'
          bevel={0.17}
          refraction={1.1}
          frost={0}
          style={{
            flexShrink: 0,
            boxShadow: '0 3px 5px #192b2429, 0 7px 14px #1328221c',
          }}
          shadowIntensity='md'
          glowIntensity='lg'
          aria-label={label}
        >
          <span
            aria-hidden='true'
            style={{
              position: 'absolute',
              zIndex: 2,
              borderRadius: 'inherit',
              boxShadow: 'inset 0 0 0 1px #ffffffa6',
              inset: 0,
              display: 'grid',
              alignContent: 'center',
              justifyItems: 'center',
              gap: 5,
              color: '#fff',
              textShadow: '0 2px 9px #172b2355',
              font: '500 clamp(15px,3vw,21px)/1.2 system-ui',
            }}
          >
            <Icon />
            {label}
          </span>
        </LiquidGlass>
      ))}
    </div>
  );
}
