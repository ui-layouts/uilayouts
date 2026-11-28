'use client';

import SidebarMenu from '@/registry/components/glassformism/sidebar-menu';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import HomeBtn from './home-btn';
import HomeClipPath from './home-clippath';
import HomeDateTimePicker from './home-datetime-picker';
import HomeFileUpload from './home-file-upload';
import HomeDialog from './home-image-modal';
import HomeImageReveal from './home-image-reveal';
import HomeMouseTrail from './home-mousetrail';
import HomePasswordInput from './home-password';
import HomePhoneInput from './home-phone-input';
import HomeTab from './home-tab';
import HomeTextMarquee from './home-text-marque';
import HomeYouutbTags from './home-youtube-tags';

const homeComponents = [
  {
    id: 111,
    name: 'Glass sidebar',
    link: '/components/glassformism',
    componentSrc: (
      <SidebarMenu className='h-full min-h-0 rounded-b-xl bg-neutral-800! bg-[url(/image-effects/forest.webp)]! p-3 sm:p-4' />
    ),
    className: 'lg:col-span-4 sm:col-span-5 col-span-14  row-span-4',
  },

  {
    id: 2,
    name: 'Image trail',
    link: '/components/image-mousetrail',

    componentSrc: <HomeMouseTrail />,
    className:
      ' lg:col-start-5  sm:inline-block hidden col-span-9  lg:col-end-11  lg:row-start-2  row-start-1 2xl:row-end-7 lg:row-end-6 row-end-9 row-span-4',
  },
  {
    id: 3,
    name: 'Tabs',
    link: '/components/tabs',

    componentSrc: <HomeTab />,
    className: 'lg:col-span-4 sm:col-span-5 col-span-14  row-span-4 ',
  },

  {
    id: 4,
    name: 'Clip path',
    link: '/components/clip-path',

    componentSrc: <HomeClipPath />,
    className:
      '2xl:col-span-4 md:col-span-4 sm:col-span-5 col-span-14 lg:col-start-1 lg:col-end-5 lg:row-start-5 2xl:row-end-9 lg:row-end-7 row-span-4',
  },
  {
    id: 5,
    name: 'Password input',
    link: '/components/password',

    componentSrc: <HomePasswordInput />,
    className:
      ' lg:col-start-5 md:col-span-10 sm:col-span-9 col-span-14   xl:col-end-9 lg:col-end-10  2xl:row-start-7 lg:row-start-6 2xl:row-end-9 lg:row-end-7 lg:row-span-4 row-span-2',
  },
  {
    id: 6,
    name: 'Phone input',
    link: '/components/phone-input',

    componentSrc: <HomePhoneInput />,
    className:
      ' xl:col-start-9 lg:col-start-10 md:col-span-10 sm:col-span-9 col-span-14  xl:col-end-13 lg:col-end-15 2xl:row-start-7 lg:row-start-6 2xl:row-end-9   lg:row-end-7 lg:row-span-4 row-span-2',
  },
  {
    id: 7,
    name: 'Media modal',
    link: '/components/media-modal',

    componentSrc: <HomeDialog />,
    className:
      'lg:col-start-11 sm:col-span-5 col-span-7  lg:col-end-15 lg:row-start-5 2xl:row-end-7 lg:row-end-6 row-span-4',
  },
  {
    id: 8,
    name: 'Buttons',
    link: '/components/buttons',

    componentSrc: <HomeBtn />,
    className:
      'xl:col-start-13 lg:col-start-8 lg:col-end-15 2xl:row-start-7 lg:row-start-7 lg:row-end-8 xl:row-start-6 lg:row-span-4 2xl:row-end-11  xl:row-end-10  sm:col-span-9 col-span-7 sm:row-span-2 row-span-4',
  },
  {
    id: 9,
    name: 'Date and time',
    link: '/components/datetime-picker',

    componentSrc: <HomeDateTimePicker />,
    className: 'xl:col-span-4 lg:col-span-7 sm:col-span-9 col-span-14 lg:row-auto row-span-2 ',
  },
  {
    id: 10,
    name: 'Tags input',
    link: '/components/tags-input',

    componentSrc: <HomeYouutbTags />,
    className: 'xl:col-span-4 sm:col-span-7 col-span-14 lg:row-auto row-span-2',
  },
  {
    id: 11,
    name: 'File upload',
    link: '/components/file-upload',

    componentSrc: <HomeFileUpload />,
    className:
      'xl:col-start-9 lg:col-start-9  xl:col-end-13 lg:col-end-15 2xl:row-start-9 xl:row-start-7 lg:row-start-8 2xl:row-end-11  xl:row-end-10  lg:row-end-9 row-span-2 sm:col-span-7 col-span-14',
  },
  {
    id: 12,
    name: 'Text marquee',
    link: '/components/scroll-text-marquee',

    componentSrc: <HomeTextMarquee />,
    className:
      'lg:col-start-1 lg:col-end-9 col-span-14 lg:row-span-4 2xl:row-start-10 lg:row-start-8 2xl:row-end-13 xl:row-end-12 lg:row-end-11',
  },

  {
    id: 13,
    name: 'Image reveal',
    link: '/components/image-reveal',

    componentSrc: <HomeImageReveal />,
    className:
      'lg:col-span-6 lg:inline-block hidden sm:col-span-6 col-span-14 lg:row-span-4 2xl:row-start-11 xl:row-start-10 lg:row-start-9 2xl:row-end-13 xl:row-end-12 lg:row-end-11',
  },
];

function AllComponents() {
  return (
    <section aria-labelledby='home-components-title' className='min-w-0'>
      <h2 id='home-components-title' className='mb-3 text-sm font-medium'>
        Components
      </h2>
      <div className='grid grid-cols-14 gap-3'>
        {homeComponents.map(({ id, name, link, className, componentSrc }) => (
          <div className={`min-w-0 ${className}`} key={id}>
            <div className='relative h-full rounded-xl border border-border/75 bg-muted/30 pt-8'>
              <Link
                href={link}
                className='absolute top-2 right-2 z-10 inline-flex min-h-7 max-w-[calc(100%-1rem)] items-center gap-1 rounded-md bg-background px-2 text-xs text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'
              >
                {name} <ArrowUpRight size={12} aria-hidden />
              </Link>
              {componentSrc}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AllComponents;
