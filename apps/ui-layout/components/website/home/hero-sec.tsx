'use client';

import type { getMinimalBlocksBySection } from '@/blocks-docs';
import { buttonVariants } from '@/components/website/ui/button';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import AllBlocks from './all-blocks';
import AllComponents from './all-components';

function HeroSec({ blocksData }: { blocksData: ReturnType<typeof getMinimalBlocksBySection> }) {
  return (
    <>
      <section className='flex flex-col items-center px-1 pt-16 pb-14 text-center sm:px-6 sm:pt-24 sm:pb-20'>
        <p className='mb-4 rounded-full bg-(--site-control-surface) px-3 py-1 text-xs font-medium text-muted-foreground'>
          300+ component examples and blocks
        </p>
        <h1 className='max-w-[54rem] text-balance text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.04] font-semibold tracking-[-0.055em]'>
          Give your agents a better UI
        </h1>
        <p className='mt-4 max-w-md text-pretty text-base leading-relaxed text-muted-foreground'>
          Pick a React component, copy its prompt, and let your coding agent integrate it.
        </p>
        <div className='mt-6 flex flex-wrap justify-center gap-2'>
          <Link
            href='/components'
            className={cn(buttonVariants({ variant: 'solid', size: 'lg' }), 'rounded-full px-5')}
          >
            Browse library
          </Link>
          <Link
            href='/get-started'
            className={cn(buttonVariants({ variant: 'secondary', size: 'lg' }), 'rounded-full px-5')}
          >
            Get started
          </Link>
        </div>
      </section>

      <AllComponents />
      <AllBlocks blocksData={blocksData} />
    </>
  );
}

export default HeroSec;
