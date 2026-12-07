'use client';

import { NavigationMenu } from '@base-ui/react/navigation-menu';
import { ArrowUpRight, BookOpen, ChevronDown, Compass, House } from 'lucide-react';
import { useRef, useState, type ReactNode, type RefObject } from 'react';
import { LiquidGlass } from '@/components/ui/liquid-glass';

export interface GlassNavigationGroup {
  label: string;
  icon?: ReactNode;
  links: readonly { href: string; title: string; description?: string }[];
}

const menus: GlassNavigationGroup[] = [
  {
    label: 'Explore',
    icon: <Compass size={17} aria-hidden />,
    links: [
      { href: '/components', title: 'Components', description: 'Browse interactive UI examples' },
      { href: '/blocks', title: 'Blocks', description: 'Explore complete page sections' },
      { href: '/labs', title: 'Labs', description: 'Try experimental effects' },
    ],
  },
  {
    label: 'Resources',
    icon: <BookOpen size={17} aria-hidden />,
    links: [
      { href: '/get-started', title: 'Get started', description: 'Add UI Layouts to your project' },
      { href: '/changelog', title: 'Changelog', description: 'See what has shipped' },
      { href: '/mcp', title: 'MCP', description: 'Connect UI Layouts to your tools' },
    ],
  },
];

function MenuGlass({ image, pill = false, motion }: {
  image?: RefObject<HTMLImageElement | null>;
  pill?: boolean;
  motion?: RefObject<HTMLElement | null>;
}) {
  return (
    <LiquidGlass
      aria-hidden
      backdropImage={image}
      backdropMotion={motion}
      borderRadius={pill ? '999px' : '22px'}
      frost={0}
      edgeHighlight={0.18}
      shadowIntensity='xs'
      bevel={pill ? 0.24 : 0.19}
      refraction={pill ? 1.25 : 1.5}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    />
  );
}

export function GlassNavigationMenu({ image, label, groups, homeHref }: {
  image?: RefObject<HTMLImageElement | null>;
  label: string;
  groups: readonly GlassNavigationGroup[];
  homeHref?: string;
}) {
  const positioner = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const openedByHover = useRef(false);

  return (
    <NavigationMenu.Root
      value={active}
      onValueChange={(value, details) => {
        // A click immediately after hovering selects the visible menu instead of closing it.
        if (value === null && details.reason === 'trigger-press' && openedByHover.current) {
          openedByHover.current = false;
          details.cancel();
          return;
        }
        openedByHover.current = value !== null && details.reason === 'trigger-hover';
        setActive(value);
      }}
      aria-label={label} className='relative isolate z-10 rounded-full forced-colors:border'>
      <MenuGlass image={image} pill />
      <NavigationMenu.List className='relative flex items-center gap-0.5 rounded-full p-1.5 text-sm font-semibold text-white contrast-more:bg-[#10271e] sm:gap-1' style={{ textShadow: '0 1px 3px #0a1c14, 0 0 9px #0a1c1470' }}>
        {homeHref && (
          <NavigationMenu.Item>
            <NavigationMenu.Link
              href={homeHref}
              className='pointer-events-auto flex min-h-11 items-center gap-2 rounded-full px-2.5 sm:px-4 hover:bg-white/10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white'
            >
              <House size={17} aria-hidden />
              Home
            </NavigationMenu.Link>
          </NavigationMenu.Item>
        )}
        {groups.map(({ label, icon, links }) => (
          <NavigationMenu.Item key={label} value={label}>
            <NavigationMenu.Trigger className='group pointer-events-auto flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-2.5 text-sm font-semibold hover:bg-white/10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white sm:gap-2 sm:px-4'>
              {icon}
              {label}
              <NavigationMenu.Icon className='transition-transform group-data-[popup-open]:rotate-180 motion-reduce:transition-none'>
                <ChevronDown size={14} aria-hidden />
              </NavigationMenu.Icon>
            </NavigationMenu.Trigger>
            <NavigationMenu.Content aria-label={`${label} links`} className='transition-[opacity,translate] duration-150 ease-out data-[ending-style]:hidden data-[starting-style]:opacity-0 data-[activation-direction=right]:data-[starting-style]:translate-x-3 data-[activation-direction=left]:data-[starting-style]:-translate-x-3 motion-reduce:transition-none'>
              <ul className='grid gap-1 p-2'>
                {links.map(({ href, title, description }) => (
                  <li key={href}>
                    <NavigationMenu.Link
                      href={href}
                      className='flex items-center justify-between gap-3 rounded-xl px-3 py-2 hover:bg-white/10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white'
                    >
                      <span>
                        <span className='block text-sm font-semibold'>{title}</span>
                        {description && <span className='block text-xs text-white/90'>{description}</span>}
                      </span>
                      <ArrowUpRight size={15} aria-hidden />
                    </NavigationMenu.Link>
                  </li>
                ))}
              </ul>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        ))}
      </NavigationMenu.List>
      <NavigationMenu.Portal>
        <NavigationMenu.Positioner ref={positioner} align='center' sideOffset={9} collisionPadding={12} className='z-20 transition-[left] duration-300 ease-in-out motion-reduce:transition-none'>
          <NavigationMenu.Popup className='relative isolate w-[min(17rem,calc(100vw-24px))] rounded-[22px] transition-opacity duration-150 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 motion-reduce:transition-none'>
            <MenuGlass image={image} motion={positioner} />
            <NavigationMenu.Viewport
              className='relative overflow-hidden rounded-[22px] text-white contrast-more:bg-[#10271e]'
              style={{ textShadow: '0 1px 3px #0a1c14, 0 0 9px #0a1c1470' }}
            />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  );
}

export default function GlassNavigationDemo() {
  const landscape = useRef<HTMLImageElement>(null);

  return (
    <section aria-label='Glass navigation example' className='relative'>
      <img
        ref={landscape}
        src='/image-effects/meadow-stream.webp'
        alt=''
        draggable={false}
        className='block h-screen w-full object-cover'
      />
      <div className='pointer-events-none absolute inset-x-0 top-[40%] z-10 flex justify-center px-2'>
        <GlassNavigationMenu image={landscape} label='Explore UI Layouts' groups={menus} homeHref='/' />
      </div>
    </section>
  );
}
