import { pageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/utils';
import { getMinimalBlocksBySection } from '@/blocks-docs';
import { StructuredData } from '@/components/seo/structured-data';
import CompactHomeHeader from '@/components/website/home/compact-home-header';
import HeroSec from '@/components/website/home/hero-sec';
import HomepageFooter from '@/components/website/home/homepage-footer';
import { Banner } from '@/components/website/ui/banner';
import { ArrowUpRight } from 'lucide-react';

export const metadata = pageMetadata({
  title: siteConfig.name,
  description: siteConfig.description,
  path: '/',
});

export default function Home() {
  const blocksData = getMinimalBlocksBySection();
  return (
    <>
      <StructuredData type='homepage' />
      <a
        href='#main-content'
        className='sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-background focus:p-3'
      >
        Skip to content
      </a>
      <CompactHomeHeader />
      <div className='container-wrapper'>
        <div className='container relative'>
          <Banner variant='rainbow' className='h-11 md:text-base sm:text-sm text-xs'>
            <p className='group-hover:underline underline-offset-4 flex flex-wrap gap-1 items-center'>
              <picture>
                <source
                  srcSet='https://fonts.gstatic.com/s/e/notoemoji/latest/1f680/512.webp'
                  type='image/webp'
                />
                <img
                  src='https://fonts.gstatic.com/s/e/notoemoji/latest/1f680/512.gif'
                  alt='🚀'
                  className='w-6 h-6'
                  width='32'
                  height='32'
                />
              </picture>
              Ship faster with <span className='font-semibold'>UI-Layouts Pro</span>
              <span className='md:inline-block hidden'>
                – 100+ production-ready blocks waiting for you
              </span>
            </p>
            <ArrowUpRight
              className='size-5 ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 ease-out shrink-0'
              strokeWidth={2}
            />
          </Banner>
          <main id='main-content' tabIndex={-1} className='min-w-0'>
            <HeroSec blocksData={blocksData} />
          </main>
          <HomepageFooter />
        </div>
      </div>
    </>
  );
}
