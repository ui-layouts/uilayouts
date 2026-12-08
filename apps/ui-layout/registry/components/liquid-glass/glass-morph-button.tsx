'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useRef, useState, type RefObject } from 'react';
import { LiquidGlass } from '@/components/ui/liquid-glass';

const searchGlyph = 'M 13 5 C 17.4 5 21 8.6 21 13 C 21 17.4 17.4 21 13 21 C 8.6 21 5 17.4 5 13 C 5 8.6 8.6 5 13 5 Z M 19 19 L 27 27';

export function GlassMorphButton({ backdropImage, label }: {
  backdropImage?: RefObject<HTMLImageElement | null>;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const width = reduced ? (open ? 282 : 76) : open ? [null, 76, 296, 282] : [null, 298, 67, 76];
  const height = reduced ? 76 : open ? [null, 84, 71, 76] : [null, 69, 83, 76];

  return (
    <motion.button
      type='button'
      aria-pressed={open}
      aria-label={label}
      onClick={() => setOpen(value => !value)}
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          event.preventDefault();
          setOpen(false);
        }
      }}
      initial={false}
      animate={{ width, height }}
      transition={reduced ? { duration: 0 } : {
        duration: .68,
        times: open ? [0, .25, .78, 1] : [0, .22, .82, 1],
        ease: [.27, .71, .26, 1],
      }}
      whileHover={reduced ? undefined : { scale: 1.045 }}
      whileTap={reduced ? undefined : { scale: .94 }}
      className='relative isolate block max-w-[calc(100vw-24px)] cursor-pointer overflow-hidden rounded-full text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'
    >
      <span aria-hidden className='pointer-events-none absolute inset-0' style={{ clipPath: 'inset(0 round 999px)' }}>
        <LiquidGlass
          aria-hidden
          backdropImage={backdropImage}
          width='100%'
          height='100%'
          borderRadius='999px'
          frost={0}
          bevel={0.21}
          refraction={1.22}
          edgeHighlight={0.46}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        />
        <span aria-hidden className='pointer-events-none absolute inset-0 rounded-full bg-[#071923]/10' />
        <motion.span
          aria-hidden
          data-glass-haze
          initial={false}
          animate={reduced
            ? { opacity: 0, scale: 1 }
            : {
                opacity: open ? [0, .9, .8, 0] : [0, .76, .63, 0],
                scale: open ? [.76, 1, 1.16, 1.27] : [1.27, 1.08, 1, .8],
              }}
          transition={reduced ? { duration: 0 } : { duration: .68, times: [0, .22, .55, 1], ease: 'easeInOut' }}
          className='pointer-events-none absolute inset-0 rounded-full'
          style={{
            background: 'radial-gradient(ellipse at 35% 45%, #eefef8a1, transparent 64%), radial-gradient(ellipse at 74% 56%, #e8f9fe94, transparent 60%)',
          }}
        />
        <motion.span
          aria-hidden
          data-glass-search
          initial={false}
          animate={open
            ? { opacity: 0, scale: 1.14, filter: 'blur(10px)' }
            : { opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={reduced ? { duration: 0 } : { duration: .31, delay: open ? 0 : .23, ease: 'easeInOut' }}
          className='pointer-events-none absolute inset-0 grid place-items-center'
        >
          <svg viewBox='0 0 32 32' width='32' height='32' fill='none'>
            <path d={searchGlyph} stroke='currentColor' strokeWidth='2.25' strokeLinecap='round' strokeLinejoin='round' />
          </svg>
        </motion.span>
        <motion.span
          aria-hidden
          data-glass-title
          initial={false}
          animate={open
            ? { opacity: 1, scaleX: 1, filter: 'blur(0px)' }
            : { opacity: 0, scaleX: .7, filter: 'blur(9px)' }}
          transition={reduced ? { duration: 0 } : { duration: open ? .35 : .24, delay: open ? .29 : 0, ease: 'easeInOut' }}
          className='pointer-events-none absolute inset-y-0 left-4 right-4 flex origin-left items-center gap-4 text-left'
        >
          <span className='grid size-11 shrink-0 place-items-center rounded-[16px] bg-[#d3fae9]/20 ring-1 ring-inset ring-white/30'>
            <svg viewBox='0 0 32 32' width='24' height='24' fill='none'>
              <path d='M 3 25 L 13 9 L 17 15 L 22 7 L 29 25 Z M 11 19 L 17 22'
                stroke='currentColor' strokeWidth='2.25' strokeLinecap='round' strokeLinejoin='round' />
            </svg>
          </span>
          <span className='min-w-0 truncate whitespace-nowrap text-[26px] font-semibold tracking-tight' style={{ textShadow: '0 1px 6px #071923' }}>
            {label}
          </span>
        </motion.span>
      </span>
    </motion.button>
  );
}

export default function GlassMorphButtonDemo() {
  const backdrop = useRef<HTMLImageElement>(null);
  return (
    <section className='relative isolate w-full overflow-hidden' aria-label='Morphing glass button example'>
      <img
        ref={backdrop}
        src='/image-effects/meadow-stream.webp'
        className='block h-screen w-full object-cover'
        alt=''
        draggable={false}
      />
      <div className='pointer-events-none absolute inset-0 grid place-items-center'>
        <div className='pointer-events-auto'>
          <GlassMorphButton backdropImage={backdrop} label='Field notes' />
        </div>
      </div>
    </section>
  );
}
