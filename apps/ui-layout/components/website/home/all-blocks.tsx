import type { getMinimalBlocksBySection } from '@/blocks-docs';
import { buttonVariants } from '@/components/website/ui/button';
import { cn } from '@/lib/utils';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function AllBlocks({
  blocksData,
}: {
  blocksData: ReturnType<typeof getMinimalBlocksBySection>;
}) {
  return (
    <section aria-labelledby='home-blocks-title' className='mt-12 sm:mt-16'>
      <div className='mb-3 flex flex-wrap items-center justify-between gap-2'>
        <h2 id='home-blocks-title' className='text-xl font-semibold tracking-tight'>Blocks</h2>
        <Link href='/blocks' className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
          Browse blocks <ArrowUpRight size={14} aria-hidden />
        </Link>
      </div>

      <ul className='grid grid-cols-2 gap-3 md:grid-cols-3'>
        {blocksData.slice(0, 6).map(({ id, name, url, imgSrc, imgclass, blocks }) => (
          <li key={id} className='min-w-0'>
            <Link
              href={url}
              className='group block h-full overflow-hidden rounded-(--site-surface-radius) border bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'
            >
              {imgSrc && (
                <div className={cn('relative aspect-video', imgclass)}>
                  <Image
                    src={imgSrc}
                    alt=''
                    fill
                    sizes='(max-width: 767px) 50vw, (max-width: 1280px) 33vw, 420px'
                    className='object-contain p-3 sm:p-5'
                  />
                </div>
              )}
              <div className='flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 px-3 py-2.5 text-sm'>
                <h3 className='font-medium group-hover:underline'>{name}</h3>
                <span className='text-xs tabular-nums text-muted-foreground'>{blocks.length} blocks</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
