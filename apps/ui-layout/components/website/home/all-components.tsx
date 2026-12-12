import { buttonVariants } from '@/components/website/ui/button';
import { cn } from '@/lib/utils';
import SidebarMenu from '@/registry/components/glassformism/sidebar-menu';
import { ArrowRight } from 'lucide-react';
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
    link: '/components/glassformism',
    componentSrc: <SidebarMenu className='h-full min-h-0 rounded-xl p-4' />,
    className: 'lg:col-span-4 sm:col-span-5 col-span-14  row-span-4',
  },

  {
    id: 2,
    link: '/components/image-mousetrail',

    componentSrc: <HomeMouseTrail />,
    className:
      ' lg:col-start-5  sm:inline-block hidden col-span-9  lg:col-end-11  lg:row-start-2  row-start-1 2xl:row-end-7 lg:row-end-6 row-end-9 row-span-4',
  },
  {
    id: 3,
    link: '/components/tabs',

    componentSrc: <HomeTab />,
    className: 'lg:col-span-4 sm:col-span-5 col-span-14  row-span-4 ',
  },

  {
    id: 4,
    link: '/components/clip-path',

    componentSrc: <HomeClipPath />,
    className:
      '2xl:col-span-4 md:col-span-4 sm:col-span-5 col-span-14 lg:col-start-1 lg:col-end-5 lg:row-start-5 2xl:row-end-9 lg:row-end-7 row-span-4',
  },
  {
    id: 5,
    link: '/components/password',

    componentSrc: <HomePasswordInput />,
    className:
      ' lg:col-start-5 md:col-span-10 sm:col-span-9 col-span-14   xl:col-end-9 lg:col-end-10  2xl:row-start-7 lg:row-start-6 2xl:row-end-9 lg:row-end-7 lg:row-span-4 row-span-2',
  },
  {
    id: 6,
    link: '/components/phone-input',

    componentSrc: <HomePhoneInput />,
    className:
      ' xl:col-start-9 lg:col-start-10 md:col-span-10 sm:col-span-9 col-span-14  xl:col-end-13 lg:col-end-15 2xl:row-start-7 lg:row-start-6 2xl:row-end-9   lg:row-end-7 lg:row-span-4 row-span-2',
  },
  {
    id: 7,
    link: '/components/media-modal',

    componentSrc: <HomeDialog />,
    className:
      'lg:col-start-11 sm:col-span-5 col-span-7  lg:col-end-15 lg:row-start-5 2xl:row-end-7 lg:row-end-6 row-span-4',
  },
  {
    id: 8,
    link: '/components/buttons',

    componentSrc: <HomeBtn />,
    className:
      'xl:col-start-13 lg:col-start-8 lg:col-end-15 2xl:row-start-7 lg:row-start-7 lg:row-end-8 xl:row-start-6 lg:row-span-4 2xl:row-end-11  xl:row-end-10  sm:col-span-9 col-span-7 sm:row-span-2 row-span-4',
  },
  {
    id: 9,
    link: '/components/datetime-picker',

    componentSrc: <HomeDateTimePicker />,
    className: 'xl:col-span-4 lg:col-span-7 sm:col-span-9 col-span-14 lg:row-auto row-span-2 ',
  },
  {
    id: 10,
    link: '/components/tags-input',

    componentSrc: <HomeYouutbTags />,
    className: 'xl:col-span-4 sm:col-span-7 col-span-14 lg:row-auto row-span-2',
  },
  {
    id: 11,
    link: '/components/file-upload',

    componentSrc: <HomeFileUpload />,
    className:
      'xl:col-start-9 lg:col-start-9  xl:col-end-13 lg:col-end-15 2xl:row-start-9 xl:row-start-7 lg:row-start-8 2xl:row-end-11  xl:row-end-10  lg:row-end-9 row-span-2 sm:col-span-7 col-span-14',
  },
  {
    id: 12,
    link: '/components/scroll-text-marquee',

    componentSrc: <HomeTextMarquee />,
    className:
      'lg:col-start-1 lg:col-end-9 col-span-14 lg:row-span-4 2xl:row-start-10 lg:row-start-8 2xl:row-end-13 xl:row-end-12 lg:row-end-11',
  },

  {
    id: 13,
    link: '/components/image-reveal',

    componentSrc: <HomeImageReveal />,
    className:
      'lg:col-span-6 lg:inline-block hidden sm:col-span-6 col-span-14 lg:row-span-4 2xl:row-start-11 xl:row-start-10 lg:row-start-9 2xl:row-end-13 xl:row-end-12 lg:row-end-11',
  },
];

function AllComponents() {
  return (
    <>
      <section aria-label='Component previews' className='relative'>
        <div className='grid grid-cols-14 gap-3 sm:gap-4'>
          {homeComponents.slice(0, 13).map((component) => {
            return (
              <div className={component.className} key={component.id}>
                <div
                  className={`relative group h-full w-full rounded-(--site-surface-radius) bg-card [box-shadow:var(--site-shell-edge)] forced-colors:outline-solid`}
                >
                  <Link
                    href={component.link}
                    className='absolute top-1 transition-all group-hover:opacity-100 focus-visible:opacity-100 opacity-0 text-[0.85rem] px-2 py-0.5 bg-muted right-2 z-10 rounded-md grid place-content-center cursor-pointer'
                  >
                    Preview
                  </Link>
                  <>{component?.componentSrc && component.componentSrc}</>
                </div>
              </div>
            );
          })}
        </div>
        <a
          href='/components'
          target='_blank'
          className={cn(buttonVariants({ variant: 'secondary' }), 'group mx-auto mt-4 flex w-fit')}
          rel='noreferrer noopener'
        >
          {' '}
          <span>Browse all </span>
          <span className='flex items-center gap-2'>
            <span className='text-muted-foreground'>Components</span>{' '}
            <ArrowRight className=' group-hover:translate-x-1 transition-all' />
          </span>
        </a>
      </section>
    </>
  );
}

export default AllComponents;
