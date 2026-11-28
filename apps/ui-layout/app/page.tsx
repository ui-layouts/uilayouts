import Link from 'next/link';
import { getMinimalBlocksBySection } from '@/blocks-docs';
import { StructuredData } from '@/components/seo/structured-data';
import AllBlocks from '@/components/website/home/all-blocks';
import AllComponents from '@/components/website/home/all-components';
import HomeFooter from '@/components/website/home/home-footer';
import HomeHeader from '@/components/website/home/home-header';
import { buttonVariants } from '@/components/website/ui/button';
import { pageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/utils';
import styles from './home.module.css';

export const metadata = pageMetadata({
  title: siteConfig.name,
  description: siteConfig.description,
  path: '/',
});

export default function Home() {
  return (
    <>
      <StructuredData type='homepage' />
      <a
        href='#main-content'
        className='sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-background focus:p-3'
      >
        Skip to content
      </a>
      <HomeHeader compact />
      <div className={styles.container}>
        <main id='main-content' tabIndex={-1} className='grid gap-10 sm:gap-12'>
          <section className={styles.hero} aria-labelledby='home-title'>
            <h1 id='home-title'>React components and blocks</h1>
            <p>Copy and customize open-source UI built with React and Tailwind CSS.</p>
            <Link
              className={buttonVariants({ size: 'sm', variant: 'uilayouts' })}
              href='/components'
            >
              Browse components
            </Link>
          </section>
          <AllComponents />
          <AllBlocks blocksData={getMinimalBlocksBySection()} />
        </main>
        <HomeFooter className='mt-10 w-full max-w-none gap-x-5 gap-y-3 py-5' />
      </div>
    </>
  );
}
