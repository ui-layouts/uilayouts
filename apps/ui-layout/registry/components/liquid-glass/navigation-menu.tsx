'use client';

import { BookOpen, Compass, House } from 'lucide-react';
import { useRef, type ReactNode, type RefObject } from 'react';
import { LiquidGlass } from '@/components/ui/liquid-glass';

export interface GlassNavigationLink {
  href: string;
  label: string;
  icon?: ReactNode;
}

const links: GlassNavigationLink[] = [
  { href: '/', label: 'Home', icon: <House aria-hidden className='size-4 sm:size-7' /> },
  { href: '/components', label: 'Explore', icon: <Compass aria-hidden className='size-4 sm:size-7' /> },
  { href: '/get-started', label: 'Resources', icon: <BookOpen aria-hidden className='size-4 sm:size-7' /> },
];

export function GlassNavigationMenu({ image, label, links, dragWithin }: {
  image?: RefObject<HTMLImageElement | null>;
  label: string;
  links: readonly GlassNavigationLink[];
  dragWithin?: RefObject<HTMLElement | null>;
}) {
  const dragged = useRef(false);

  return (
    <LiquidGlass
      role={dragWithin ? 'group' : undefined}
      aria-label={dragWithin ? 'Move navigation with the arrow keys. Home resets its position.' : undefined}
      backdropImage={image}
      dragWithin={dragWithin}
      onPointerDownCapture={() => { dragged.current = false; }}
      onDragStart={() => { dragged.current = true; }}
      onClickCapture={(event) => {
        if (dragged.current && event.detail > 0) {
          event.preventDefault();
          event.stopPropagation();
        }
      }}
      borderRadius='999px'
      frost={0}
      edgeHighlight={0.18}
      shadowIntensity='xs'
      bevel={0.24}
      refraction={1.25}
      className='pointer-events-auto isolate max-w-full rounded-full forced-colors:border'
    >
      <nav aria-label={label}>
        <ul
          className='relative flex flex-wrap justify-center gap-1 rounded-full p-1.5 text-[15px] font-semibold text-white contrast-more:bg-[#10271e] sm:gap-2 sm:p-3 sm:text-[28px]'
          style={{ textShadow: '0 1px 3px #0a1c14, 0 0 9px #0a1c1470' }}
        >
          {links.map(({ href, label, icon }) => (
            <li key={href}>
              <a
                href={href}
                draggable={false}
                className='pointer-events-auto flex min-h-11 items-center gap-1.5 rounded-full px-2 hover:cursor-pointer sm:gap-3 hover:bg-white/10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white sm:min-h-[88px] sm:px-8'
              >
                {icon}
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </LiquidGlass>
  );
}

export default function GlassNavigationDemo() {
  const scene = useRef<HTMLElement>(null);
  const landscape = useRef<HTMLImageElement>(null);

  return (
    <section ref={scene} aria-label='Glass navigation example' className='relative w-full'>
      <img
        ref={landscape}
        src='/image-effects/meadow-stream.webp'
        alt=''
        draggable={false}
        className='block h-screen w-full object-cover'
      />
      <div className='pointer-events-none absolute inset-x-0 top-[40%] z-10 flex justify-center px-2'>
        <GlassNavigationMenu image={landscape} label='Explore UI Layouts' links={links} dragWithin={scene} />
      </div>
    </section>
  );
}
