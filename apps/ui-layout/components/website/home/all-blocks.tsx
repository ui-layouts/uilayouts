import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { getMinimalBlocksBySection } from '@/blocks-docs';

export default function AllBlocks({
  blocksData,
}: {
  blocksData: ReturnType<typeof getMinimalBlocksBySection>;
}) {
  return (
    <section aria-labelledby='home-blocks-title' className='min-w-0'>
      <div className='mb-3 flex items-center justify-between gap-3'>
        <h2 id='home-blocks-title' className='text-sm font-medium'>
          Blocks
        </h2>
        <Link
          href='/blocks'
          className='text-xs text-muted-foreground hover:text-foreground hover:underline'
        >
          View all blocks <ArrowUpRight size={12} className='inline align-middle' aria-hidden />
        </Link>
      </div>
      <ul className='grid grid-cols-2 gap-3 md:grid-cols-3'>
        {blocksData.slice(0, 6).map(({ id, name, url, imgSrc, blocks }) => (
          <li className='min-w-0' key={id}>
            <Link
              href={url}
              className='group block h-full overflow-hidden rounded-xl border border-border/75 bg-muted/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'
            >
              {imgSrc && (
                <div className='relative aspect-video'>
                  <Image
                    src={imgSrc}
                    alt=''
                    fill
                    sizes='(max-width: 767px) calc((100vw - 44px) / 2), (max-width: 1192px) calc((100vw - 56px) / 3), 379px'
                    className='object-contain p-2'
                  />
                </div>
              )}
              <div className='flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 px-2.5 py-2 text-xs sm:px-3'>
                <span className='font-medium group-hover:underline'>{name}</span>
                <span className='text-muted-foreground'>{blocks.length} blocks</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
