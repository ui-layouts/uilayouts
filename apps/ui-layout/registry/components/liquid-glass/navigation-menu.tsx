'use client';

import { NavigationMenu } from '@base-ui/react/navigation-menu';
import { ArrowUpRight, ChevronDown, Compass, House } from 'lucide-react';
import { useRef } from 'react';
import { LiquidGlass } from '@/components/ui/liquid-glass';

const destinations = [
  { href: '/components', title: 'Components', description: 'Browse interactive UI examples' },
  { href: '/blocks', title: 'Blocks', description: 'Explore complete page sections' },
  { href: '/labs', title: 'Labs', description: 'Try experimental effects' },
];

export default function GlassNavigationMenu() {
  const landscape = useRef<HTMLImageElement>(null);

  return (
    <div className='relative isolate grid min-h-[420px] place-items-center overflow-hidden bg-[#375c45] px-4 pb-20 sm:min-h-[540px]'>
      <img
        ref={landscape}
        src='/image-effects/meadow-stream.webp'
        alt=''
        draggable={false}
        className='pointer-events-none absolute inset-0 size-full object-cover'
      />
      <NavigationMenu.Root aria-label='Explore UI Layouts' className='relative z-10'>
        <LiquidGlass backdropImage={landscape} borderRadius='999px' frost={0} bevel={0.24} refraction={1.25}>
          <NavigationMenu.List className='flex items-center gap-1 rounded-full bg-[#10271e]/45 p-1.5 text-sm font-semibold text-white'>
            <NavigationMenu.Item>
              <NavigationMenu.Link
                href='/'
                className='flex min-h-11 items-center gap-2 rounded-full px-4 hover:bg-white/15 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white'
              >
                <House size={17} aria-hidden />
                Home
              </NavigationMenu.Link>
            </NavigationMenu.Item>
            <NavigationMenu.Item>
              <NavigationMenu.Trigger className='group flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 hover:bg-white/15 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white data-[popup-open]:bg-white/15'>
                <Compass size={17} aria-hidden />
                Explore
                <NavigationMenu.Icon className='transition-transform group-data-[popup-open]:rotate-180 motion-reduce:transition-none'>
                  <ChevronDown size={14} aria-hidden />
                </NavigationMenu.Icon>
              </NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <ul className='grid gap-1 p-2'>
                  {destinations.map(({ href, title, description }) => (
                    <li key={href}>
                      <NavigationMenu.Link
                        href={href}
                        className='flex items-center justify-between gap-3 rounded-xl px-3 py-2 hover:bg-white/15 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white'
                      >
                        <span>
                          <span className='block text-sm font-semibold'>{title}</span>
                          <span className='block text-xs text-white/85'>{description}</span>
                        </span>
                        <ArrowUpRight size={15} aria-hidden />
                      </NavigationMenu.Link>
                    </li>
                  ))}
                </ul>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          </NavigationMenu.List>
        </LiquidGlass>
        <NavigationMenu.Portal>
          <NavigationMenu.Positioner sideOffset={9} collisionPadding={12} className='z-20'>
            <NavigationMenu.Popup className='w-[min(17rem,calc(100vw-24px))] origin-[var(--transform-origin)] transition-[opacity,scale] duration-150 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 motion-reduce:transition-none'>
              <LiquidGlass backdropImage={landscape} borderRadius='20px' frost={0} bevel={0.14} refraction={1.2}>
                <NavigationMenu.Viewport className='rounded-[20px] bg-[#10271e]/60 text-white' />
              </LiquidGlass>
            </NavigationMenu.Popup>
          </NavigationMenu.Positioner>
        </NavigationMenu.Portal>
      </NavigationMenu.Root>
    </div>
  );
}
