'use client';

import type { getMinimalBlocksBySection } from '@/blocks-docs';
import { buttonVariants } from '@/components/website/ui/button';
import Link from 'next/link';
import AllBlocks from './all-blocks';
import AllComponents from './all-components';

function HeroSec({ blocksData }: { blocksData: ReturnType<typeof getMinimalBlocksBySection> }) {
  return (
    <>
      <section className='flex flex-col items-center px-5 pt-12 pb-10 text-center sm:pt-16 sm:pb-12'>
        <h1 className='max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-5xl'>
          Copy, paste, make it yours.
        </h1>
        <p className='mt-3 max-w-md text-pretty text-sm text-muted-foreground sm:text-base'>
          React components and blocks you can drop into your project and style with Tailwind CSS.
        </p>
        <Link
          href='/components'
          className={buttonVariants({ variant: 'uilayouts', className: 'mt-5' })}
        >
          Browse Components
        </Link>
      </section>

      <AllComponents />
      <AllBlocks blocksData={blocksData} />
    </>
  );
}

export default HeroSec;
