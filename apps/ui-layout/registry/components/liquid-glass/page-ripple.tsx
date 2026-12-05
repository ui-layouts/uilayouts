'use client';

import { LiquidPageRipple } from '@/components/ui/liquid-page-ripple';

export default function PageRipple() {
  return (
    <LiquidPageRipple
      role='region'
      aria-label='Liquid Glass Page Ripple demo'
      className='relative isolate min-h-svh overflow-hidden bg-[#fdfdfc] text-[#20221c] select-none'
    >
      <div className='absolute inset-x-0 top-0 flex justify-center pt-8 sm:pt-10'>
        <img src='/showcase-wordmark.svg' alt='UI Layouts' draggable={false} className='h-7 w-auto' />
      </div>
      <main className='mx-auto flex min-h-svh max-w-4xl flex-col items-center justify-center px-6 pt-36 pb-10 text-center'>
        <img
          src='/image-effects/page-ripple-mountain.webp'
          alt='Illustrated mountain peaks in orange and cream against a vivid blue sky'
          draggable={false}
          className='aspect-[2.9] w-full max-w-[680px] rounded-[clamp(.9rem,2.1vw,1.5rem)] object-cover object-[50%_72%]'
        />
        <h1 className='mt-8 font-serif text-[clamp(2.2rem,5.6vw,4.25rem)] leading-none tracking-[-.065em]'>Liquid Glass Page Ripple</h1>
        <p className='mt-4 text-[clamp(.75rem,3.5vw,1rem)] leading-relaxed text-[#585a50]'>
          <span className='block'>Double-click anywhere to send a liquid wave</span>
          <span className='block'>through the image, text, and color.</span>
        </p>
        <a href='https://pro.ui-layouts.com/blocks' className='mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#272923] px-5 text-sm font-medium text-white hover:bg-[#464940] focus-visible:outline-2 focus-visible:outline-offset-4'>
          Explore Pro<sup className='relative -ml-1 -top-0.5 text-[.72em]'>+</sup>
        </a>
      </main>
    </LiquidPageRipple>
  );
}
