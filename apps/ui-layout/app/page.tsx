import { pageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/utils';
import { getMinimalBlocksBySection } from '@/blocks-docs';
import { StructuredData } from '@/components/seo/structured-data';
import HomeHeader from '@/components/website/home/home-header';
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
      <HomeHeader framed />
      <div className='site-container'>
        <Banner
          variant='rainbow'
          changeLayout={false}
          className='z-0 h-11 text-xs sm:text-sm md:text-base'
        >
          <span className='flex items-center gap-1 underline-offset-4 group-hover:underline'>
            <picture>
              <source
                srcSet='https://fonts.gstatic.com/s/e/notoemoji/latest/1f680/512.webp'
                type='image/webp'
              />
              <img
                src='https://fonts.gstatic.com/s/e/notoemoji/latest/1f680/512.gif'
                alt=''
                className='size-6'
                width={32}
                height={32}
              />
            </picture>
            <span>
              Ship faster with <strong>UI-Layouts Pro</strong>
            </span>
            <span className='hidden md:inline'>– 100+ production-ready blocks waiting for you</span>
          </span>
          <ArrowUpRight aria-hidden className='ml-1 size-5 shrink-0' />
        </Banner>
        <main id='main-content' tabIndex={-1} className='min-w-0'>
          <HeroSec blocksData={blocksData} />
        </main>
        <HomepageFooter />
      </div>
    </>
  );
}
