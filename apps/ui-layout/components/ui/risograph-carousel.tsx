'use client';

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

  if (!slide) return null;
  const step = (direction: number) => setIndex(current => (current + direction + slides.length) % slides.length);
  const iconButton = 'grid size-10 shrink-0 place-items-center rounded-full bg-white text-[#27241e] hover:bg-[#faf9f7] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40';

  return (
    <section aria-label='Risograph icon carousel' className={className}
      onKeyDown={event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        step(event.key === 'ArrowLeft' ? -1 : 1);
      }}>
      <div className='relative flex aspect-square min-h-[280px] flex-col justify-between rounded-[30px] bg-[#f1f0ed] p-5 text-[#27241e] sm:p-7'>
        <div className='grid min-h-11 place-items-center'>
          <span className='text-center text-[11px] font-semibold tracking-[.16em] uppercase text-[#766554]'>{mark}</span>
        </div>
        <MorphingLiquidGlass src={slide.src} alt={slide.alt ?? slide.title} className='mx-auto w-[min(85%,360px)] shrink-0' />
        <div className='flex justify-center'>
          <div className='inline-flex min-w-0 items-center gap-2 rounded-full p-1'>
            <button type='button' aria-label='Previous icon' disabled={slides.length < 2} className={iconButton} onClick={() => step(-1)}>
              <svg width='16' height='16' viewBox='0 0 24 24' fill='none' aria-hidden='true'><path d='m14 6-6 6 6 6' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' /></svg>
            </button>
            <span aria-live='polite' className='min-w-32 truncate px-2 text-center text-lg font-semibold sm:min-w-40 sm:text-xl'>{slide.title}</span>
            <button type='button' aria-label='Next icon' disabled={slides.length < 2} className={iconButton} onClick={() => step(1)}>
              <svg width='16' height='16' viewBox='0 0 24 24' fill='none' aria-hidden='true'><path d='m10 6 6 6-6 6' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
