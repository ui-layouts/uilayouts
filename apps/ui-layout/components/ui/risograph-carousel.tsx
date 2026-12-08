'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useState, type ReactNode } from 'react';
import { MorphingLiquidGlass } from './morphing-liquid-glass';

interface RisographSlide {
  src: string;
  title: string;
  alt?: string;
}

interface RisographCarouselProps {
  slides: readonly RisographSlide[];
  mark?: ReactNode;
  className?: string;
}

export function RisographCarousel({ slides, mark, className }: RisographCarouselProps) {
  const [index, setIndex] = useState(0);
  const slide = slides[index % slides.length];
  const [revealedImage, setRevealedImage] = useState(slides[0]?.src);
  const captionSlide = slides.find(item => item.src === revealedImage);
  const reduced = useReducedMotion();

  if (!slide) return null;
  const step = (direction: number) => setIndex(current => (current + direction + slides.length) % slides.length);
  const iconButton = 'grid size-12 shrink-0 cursor-pointer border border-current/15 disabled:cursor-default place-items-center rounded-full bg-white text-[#27241e] hover:bg-[#faf9f7] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40';

  return (
    <section aria-label='Morphing icon carousel' className={className}
      onKeyDown={event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        step(event.key === 'ArrowLeft' ? -1 : 1);
      }}>
      <div className='relative flex aspect-square min-h-[280px] flex-col justify-between p-5 text-foreground sm:p-7'>
        <div className='grid min-h-11 place-items-center'>
          <span className='text-center text-[11px] font-semibold tracking-[.16em] uppercase text-[#766554]'>{mark}</span>
        </div>
        <MorphingLiquidGlass src={slide.src} alt={slide.alt ?? slide.title} onImageReveal={setRevealedImage} className='mx-auto w-[min(90%,390px)] shrink-0' />
        <div className='flex justify-center'>
          <div className='inline-flex min-w-0 items-center gap-2 rounded-full p-1'>
            <button type='button' aria-label='Previous icon' disabled={slides.length < 2} className={iconButton} onClick={() => step(-1)}>
              <svg width='20' height='20' viewBox='0 0 24 24' fill='none' aria-hidden='true'><path d='m14 6-6 6 6 6' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' /></svg>
            </button>
            <div aria-live='polite' className='min-w-0 flex-1 px-2 text-center text-xl font-semibold sm:min-w-40 sm:text-2xl'>
              <motion.span
                key={revealedImage}
                initial={reduced ? false : { opacity: 0, filter: 'blur(6px)' }}
                animate={{ opacity: revealedImage === slide.src ? 1 : 0, filter: revealedImage === slide.src ? 'blur(0px)' : 'blur(6px)' }}
                transition={{ duration: reduced ? 0 : .22, ease: 'easeOut' }}
                className='block truncate'
              >
                {captionSlide?.title}
              </motion.span>
            </div>
            <button type='button' aria-label='Next icon' disabled={slides.length < 2} className={iconButton} onClick={() => step(1)}>
              <svg width='20' height='20' viewBox='0 0 24 24' fill='none' aria-hidden='true'><path d='m10 6 6 6-6 6' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
