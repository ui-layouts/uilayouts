'use client';

import { LiquidPageRipple } from '@/components/ui/liquid-page-ripple';

export default function PageRipple() {
  return (
    <LiquidPageRipple
      role='region'
      aria-label='Page ripple demo. Double-click anywhere or press Enter.'
      className='relative isolate min-h-svh select-none overflow-hidden bg-[#e9eeeb] text-[#18332e]'
    >
      <header className='mx-auto flex max-w-6xl items-center justify-between px-6 py-6 sm:px-10'>
        <span className='text-lg font-semibold tracking-tight'>Tide Atlas</span>
        <span className='font-mono text-[10px] tracking-[.18em] uppercase sm:text-xs'>Coastal field notes</span>
      </header>
      <main className='mx-auto max-w-6xl px-6 pt-10 pb-10 sm:px-10'>
        <div className='mb-8 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end'>
          <h1 className='font-serif text-5xl leading-[.94] tracking-tight sm:text-7xl'>Where the water moves</h1>
          <p className='max-w-48 text-sm leading-relaxed text-[#36554e]'>Double-click anywhere to send a wave across the page.</p>
        </div>
        <figure className='overflow-hidden rounded-2xl border border-[#18332e]/15 bg-[#c2d2ce]'>
          {/* Existing local demo asset, rendered directly in the preview iframe. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src='/image-effects/tide-study.webp' alt='White surf washing over a dark sand beach' draggable={false}
            className='h-64 w-full object-cover sm:h-[42vh]' />
          <figcaption className='flex justify-between gap-4 bg-[#f1f4ee] px-4 py-3 font-mono text-[10px] tracking-widest uppercase sm:px-6 sm:text-xs'>
            <span>Tide study</span><span>Surf and shoreline</span>
          </figcaption>
        </figure>
      </main>
    </LiquidPageRipple>
  );
}
