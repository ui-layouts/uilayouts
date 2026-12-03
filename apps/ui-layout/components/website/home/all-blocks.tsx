import type { getMinimalBlocksBySection } from '@/blocks-docs';
import { cn } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

function AllBlocks({ blocksData }: { blocksData: ReturnType<typeof getMinimalBlocksBySection> }) {
  return (
    <>
      <section className='xl:py-10 py-5 pb-5 relative mb-5'>
        <article className='space-y-4 pb-10 relative z-2'>
          <h2 className='xl:text-5xl md:text-4xl sm:text-3xl text-4xl font-medium text-center flex items-start sm:gap-2 justify-center'>
            <img
              src='https://fonts.gstatic.com/s/e/notoemoji/latest/1f680/512.gif'
              alt='🚀'
              width='32'
              className='sm:w-10 sm:h-10 sm:block hidden w-6 h-6'
              height='32'
            />
            100+ Free Ready-to-Use Blocks.
          </h2>
          <p className='lg:max-w-2xl max-w-xl mx-auto lg:px-0 px-5 text-center'>
            Ready-to-use blocks are pre-built components that you can use to build your website or
            application. They are designed to be easy to use and can be customized to fit your
            needs.
          </p>
        </article>
        <div className='grid md:grid-cols-3 grid-cols-2'>
          {blocksData.slice(0, 6).map((component, index) => {
            const isFirstItemOfRow = index % 3 === 0;
            const filterId = `home-block-noise-${component.id}`;
            return (
              <Link
                key={component.id}
                href={component.url}
                className={cn(
                  'relative transition-all p-5 border-b border-l last:border-r',
                  isFirstItemOfRow && 'border-l-0'
                )}
              >
                <>
                  {component.imgSrc && (
                    <div
                      className={cn('relative h-fit aspect-video px-6 pt-6', component.imgclass)}
                    >
                      <svg
                        aria-hidden
                        className='absolute inset-0 w-full h-full mix-blend-overlay opacity-50'
                        xmlns='http://www.w3.org/2000/svg'
                      >
                        <defs>
                          <filter id={filterId}>
                            <feTurbulence
                              type='fractalNoise'
                              baseFrequency='0.6'
                              numOctaves='4'
                            />
                          </filter>
                        </defs>
                        <rect width='100%' height='100%' filter={`url(#${filterId})`} />
                      </svg>
                      <Image
                        src={component.imgSrc}
                        alt=''
                        width={400}
                        height={400}
                        className={cn('w-full object-cover')}
                      />
                    </div>
                  )}
                </>
                <div className='sm:py-2 py-1 mt-2'>
                  <h3 className='2xl:text-3xl xl:text-2xl md:text-xl text-lg font-medium leading-[140%] capitalize'>
                    {component.name}
                  </h3>
                  <p className='2xl:text-xl xl:text-xl md:text-lg text-sm font-medium leading-[140%] capitalize opacity-70'>
                    {component.blocks.length} Blocks
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
        <div className='absolute -bottom-5 left-0 w-full h-60 bg-linear-to-t from-background via-background '></div>
        <div className='absolute top-0 left-0 w-full h-96 bg-linear-to-b from-background via-background '></div>
        <Link
          href='/blocks'
          className='flex sm:text-xl relative z-2 w-fit py-2 px-3 bg-secondary justify-center group mx-auto font-medium items-center gap-2 rounded-md border'
        >
          <span>Browse all </span>
          <span className='flex items-center gap-2'>
            <span className='text-muted-foreground'>Blocks</span>{' '}
            <ArrowRight className=' group-hover:translate-x-1 transition-all' />
          </span>
        </Link>
      </section>
    </>
  );
}

export default AllBlocks;
