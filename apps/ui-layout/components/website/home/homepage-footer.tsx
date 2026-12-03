import { buttonVariants } from '@/components/website/ui/button';
import { Github } from '@repo/ui';
import Link from 'next/link';
import ThemeSwitch from '../theme-switch';
import NewsletterForm from './newsletter-form';

const componentLinks = [
  ['Image Reveal', '/components/image-reveal'],
  ['Accordion', '/components/accordion'],
  ['Buttons', '/components/buttons'],
  ['Clip Path Image', '/components/clip-path'],
  ['Magnified Doc', '/components/magnified-doc'],
] as const;

export default function HomepageFooter() {
  return (
    <footer className='mt-16 border-t pt-8 pb-6 sm:mt-20'>
      <div className='grid gap-8 md:grid-cols-2'>
        <section aria-labelledby='collaboration-title'>
          <h2 id='collaboration-title' className='font-semibold tracking-tight'>Got a project?</h2>
          <p className='mt-1 text-sm text-muted-foreground'>Book a free discovery call.</p>
          <div className='mt-3 flex flex-wrap gap-2'>
            <a href='https://cal.com/ui-layouts' className={buttonVariants({ variant: 'secondary' })}>
              Book a free call
            </a>
            <a href='mailto:naymur@ui-layouts.com' className={buttonVariants({ variant: 'ghost' })}>
              Email us
            </a>
          </div>
        </section>

        <section aria-labelledby='newsletter-title'>
          <h2 id='newsletter-title' className='font-semibold tracking-tight'>Newsletter</h2>
          <NewsletterForm />
        </section>
      </div>

      <div className='mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-4'>
        <nav aria-label='Footer' className='flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground'>
          {componentLinks.map(([label, href]) => (
            <Link key={href} href={href} className='hover:text-foreground hover:underline'>
              {label}
            </Link>
          ))}
        </nav>
        <div className='flex items-center gap-2'>
          <a
            href='https://github.com/ui-layouts/uilayouts'
            target='_blank'
            rel='noreferrer'
            aria-label='UI Layouts on GitHub'
            className={buttonVariants({ variant: 'ghost', size: 'icon' })}
          >
            <Github width={16} height={16} aria-hidden />
          </a>
          <ThemeSwitch />
        </div>
      </div>
      <p className='mt-3 text-xs text-muted-foreground'>&copy; 2026 UI Layouts</p>
    </footer>
  );
}
