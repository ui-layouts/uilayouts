'use client';

import { ScrollArea } from '@/components/website/ui//scroll-area';
import { groupedDocsNavigationCategories } from '@/lib/grouped-docs';
import { cn } from '@/lib/utils';
import { Command, defaultFilter } from 'cmdk';
import {
  CornerDownLeft,
  LaptopIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { useRouter } from 'next/navigation';
import * as React from 'react';
import { ResponsiveModal, ResponsiveModalContent } from '../ui/responsive-modal';
import { basePath } from './sidebar';

function filterSearchItem(title: string, search: string, tags: string[] = []) {
  const name = title.toLowerCase();
  const query = search.trim().toLowerCase().replace(/\s+/g, ' ');

  if (!query || name === query) return 1;
  if (name.startsWith(query)) return 0.9;
  if (name.includes(query)) return 0.8;

  return defaultFilter(name, query, tags) * 0.5;
}

function highlightMatch(text: string, query: string) {
  if (!query) return text;

  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escapedQuery})`, 'gi'));
  return parts.map((part, i) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <span key={`${i}-${part}`} className='bg-yellow-200 dark:bg-yellow-600'>
        {part}
      </span>
    ) : (
      part
    )
  );
}

export type SearchItem = {
  href: string;
  name: string;
  tags?: string[];
  icon?: React.ReactNode;
  new?: boolean;
  updated?: boolean;
  component?: string;
};

export function SearchDialog({
  classname,
  searchBar = false,
  hideTrigger = false,
  open,
  onOpenChange,
}: {
  classname?: string;
  searchBar?: boolean;
  hideTrigger?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const router = useRouter();
  const { setTheme } = useTheme();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [internalOpen, setInternalOpen] = React.useState(false);
  const searchOpen = open ?? internalOpen;
  const setSearchOpen = onOpenChange ?? setInternalOpen;
  const [search, setSearch] = React.useState('');

  const groupedItems = Object.entries(groupedDocsNavigationCategories);

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || e.key === '/') {
        if (
          (e.target instanceof HTMLElement && e.target.isContentEditable) ||
          e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLTextAreaElement ||
          e.target instanceof HTMLSelectElement
        ) {
          return;
        }

        e.preventDefault();
        // '/' only opens — don't toggle, since typing '/' in the just-opened
        // search input would immediately close the dialog again
        if (e.key === '/') {
          setSearchOpen(true);
        } else {
          setSearchOpen(!searchOpen);
        }
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [searchOpen, setSearchOpen]);

  React.useEffect(() => {
    if (searchOpen) {
      inputRef.current?.focus();
    }
  }, [searchOpen]);

  const runCommand = React.useCallback((command: () => unknown) => {
    setSearchOpen(false);
    command();
  }, [setSearchOpen]);

  return (
    <>
      {!hideTrigger && <button
        type="button"
        aria-label="Search components"
        aria-haspopup="dialog"
        aria-expanded={searchOpen}
        aria-keyshortcuts="Meta+K Control+K"
        title="Search components (⌘/Ctrl+K)"
        className={cn(
          'relative inline-flex h-(--site-control-size) w-full items-center justify-start gap-2 whitespace-nowrap rounded-(--site-control-radius) border bg-(--site-control-surface) px-3 text-sm font-normal text-muted-foreground transition-colors hover:bg-(--site-control-hover) hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 sm:pr-12',
          classname
        )}
        onClick={() => setSearchOpen(true)}
      >
        <SearchIcon aria-hidden className='shrink-0' size={16} />
        {!searchBar && (
          <>
            <span className='hidden sm:inline-flex'>Search...</span>
            <kbd className='pointer-events-none absolute top-1/2 right-1.5 hidden h-6 -translate-y-1/2 select-none items-center gap-1 rounded-sm border bg-background px-1.5 font-mono text-[10px] font-medium opacity-100 xl:flex'>
              <span className='text-xs'>⌘</span>K
            </kbd>
          </>
        )}
      </button>}
      <ResponsiveModal
        classname='rounded-(--site-overlay-radius) border border-border p-0 lg:max-w-lg xl:max-w-xl bg-background [box-shadow:var(--site-overlay-shadow)]'
        open={searchOpen}
        setOpen={setSearchOpen}
        clsBtnClassname='top-2 right-2 size-8 grid place-items-center border-0 p-0 [&_svg]:size-4'
      >
        <ResponsiveModalContent>
          <Command filter={filterSearchItem} className='[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-2 [&_[cmdk-input-wrapper]_svg]:h-4 [&_[cmdk-input-wrapper]_svg]:w-4 [&_[cmdk-input]]:h-14 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-2 [&_[cmdk-item]_svg]:h-4 [&_[cmdk-item]_svg]:w-4'>
            <Command.Input
              ref={inputRef}
              value={search}
              onValueChange={setSearch}
              placeholder='Type a command or search...'
              className='w-full rounded-t-[var(--site-overlay-radius)] border-b border-border bg-background px-4 pr-12 outline-hidden'
            />
            <Command.List className='border-none'>
              <ScrollArea className='h-[350px]'>
                <Command.Empty className=' p-4'>No results found.</Command.Empty>
                <Command.Group className='py-2'>
                  <span className='block p-2 text-xs font-semibold'>Follow for more updates</span>
                  <a
                    href='https://x.com/naymur_dev'
                    target='_blank'
                    className='flex w-full items-center gap-2 rounded-md bg-muted p-3'
                    rel='noreferrer noopener'
                  >
                    <svg
                      width='120'
                      height='109'
                      viewBox='0 0 120 109'
                      fill='none'
                      xmlns='http://www.w3.org/2000/svg'
                      className='h-5 w-4 fill-primary'
                    >
                      <path d='M94.5068 0H112.907L72.7076 46.172L120 109H82.9692L53.9674 70.8942L20.7818 109H2.3693L45.3666 59.6147L0 0H37.9685L64.1848 34.8292L94.5068 0ZM88.0484 97.9318H98.2448L32.4288 10.4872H21.4882L88.0484 97.9318Z' />
                    </svg>{' '}
                    @naymur_dev
                  </a>
                </Command.Group>
                <Command.Group heading='Getting Started' className='py-2 text-sm'>
                  {basePath.map((item) => (
                    <Command.Item
                      key={item.href}
                      value={item.name}
                      keywords={item.tags}
                      onSelect={() => runCommand(() => router.push(item.href))}
                      className='relative flex select-none items-center gap-2 rounded-lg p-0 text-sm cursor-pointer aria-selected:bg-accent aria-selected:text-accent-foreground'
                    >
                      <span>{item.icon}</span>
                      <span>{highlightMatch(item.name, search)}</span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Separator className='my-1 opacity-30' />

                {groupedItems.map(([group, items]) => (
                  <Command.Group key={group} heading={group}>
                    {items.map((item) => (
                      <Command.Item
                        key={item.href}
                        value={item.name}
                        keywords={item.tags}
                        onSelect={() => runCommand(() => router.push(item.href))}
                        className='relative flex select-none rounded-lg items-center gap-2 text-sm cursor-pointer aria-selected:bg-accent aria-selected:text-accent-foreground border border-transparent aria-selected:border-border'
                      >
                        <svg
                          width='36'
                          height='40'
                          viewBox='0 0 36 40'
                          className='w-5 h-5 fill-primary/90'
                          xmlns='http://www.w3.org/2000/svg'
                        >
                          {' '}
                          <path d='M0.000453292 10.2009V2.72637C0.000453292 1.98449 0.344616 1.33536 1.03294 0.778962C1.67539 0.259656 2.45549 0 3.37326 0H19.962C21.0633 0 22.004 0.315296 22.7841 0.945883C23.5642 1.57647 23.9542 2.31833 23.9542 3.17148V5.95348C23.9542 6.73244 24.1837 7.45576 24.6426 8.12344C25.1014 8.79112 25.7439 9.31042 26.5699 9.68133C27.35 10.0894 28.2219 10.3119 29.1855 10.3491H32.0765C33.1319 10.3491 34.0497 10.6458 34.8298 11.2392C35.61 11.8698 36 12.6303 36 13.5205V28.4562C36 28.4889 35.9998 28.5218 35.9995 28.5546V37.1999C35.9995 37.9619 35.6554 38.6285 34.9671 39.2C34.3247 39.7333 33.5445 40 32.6268 40H16.038C14.9367 40 13.996 39.6762 13.2159 39.0286C12.4358 38.3809 12.0458 37.619 12.0458 36.7428V33.8856C12.0458 33.0856 11.8163 32.3427 11.3574 31.657C10.8986 30.9713 10.2561 30.4379 9.43009 30.057C8.64999 29.6379 7.77811 29.4093 6.81444 29.3713H3.92347C2.86804 29.3713 1.95027 29.0665 1.17015 28.4569C0.390052 27.8093 0 27.0284 0 26.1141V10.2857C0 10.2574 0.000151333 10.2292 0.000453292 10.2009ZM23.8854 28.8933V11.3506C23.8854 11.0909 23.7937 10.8683 23.6101 10.6828C23.3807 10.4974 23.1054 10.4047 22.7841 10.4047H13.0787C12.7575 10.4047 12.4821 10.4974 12.2527 10.6828C12.2175 10.7114 12.1849 10.7407 12.1551 10.7709L12.1146 28.3427C12.1146 28.6093 12.2063 28.8379 12.3899 29.0284C12.6193 29.2189 12.8946 29.3141 13.2159 29.3141H22.9213C23.2425 29.3141 23.5179 29.2189 23.7473 29.0284C23.7992 28.9853 23.8453 28.9402 23.8854 28.8933Z' />{' '}
                        </svg>
                        <span>{item.name}</span>
                        {item.new && (
                          <span className='ml-1 rounded-md bg-green-100 px-2 py-[2px] text-xs text-green-600 dark:bg-green-900/30'>
                            New
                          </span>
                        )}
                        {item.updated && (
                          <span className='ml-1 rounded-md bg-blue-100 px-2 py-[2px] text-xs text-blue-600 dark:bg-blue-900/30'>
                            Updated
                          </span>
                        )}
                      </Command.Item>
                    ))}
                  </Command.Group>
                ))}

                <Command.Separator />
                <Command.Group className='rounded-xl '>
                  <span className='block p-1 py-2'>Theme</span>
                  <Command.Item
                    className='relative flex cursor-default select-none items-center rounded-xs px-1 py-1 text-sm outline-hidden aria-selected:bg-accent aria-selected:text-accent-foreground data-disabled:opacity-75'
                    onSelect={() => runCommand(() => setTheme('light'))}
                  >
                    <SunIcon className='mr-2 h-4 w-4' />
                    Light
                  </Command.Item>
                  <Command.Item
                    className='relative flex cursor-default select-none items-center rounded-xs px-1 py-1 text-sm outline-hidden aria-selected:bg-accent aria-selected:text-accent-foreground data-disabled:opacity-75'
                    onSelect={() => runCommand(() => setTheme('dark'))}
                  >
                    <MoonIcon className='mr-2 h-4 w-4' />
                    Dark
                  </Command.Item>
                  <Command.Item
                    className='relative flex cursor-default select-none items-center rounded-xs px-1 py-1 text-sm outline-hidden aria-selected:bg-accent aria-selected:text-accent-foreground data-disabled:opacity-75'
                    onSelect={() => runCommand(() => setTheme('system'))}
                  >
                    <LaptopIcon className='mr-2 h-4 w-4' />
                    System
                  </Command.Item>
                </Command.Group>
              </ScrollArea>
            </Command.List>
          </Command>
          <div className='flex h-9 flex-col justify-center rounded-b-[var(--site-overlay-radius)] border-t bg-(--site-control-surface) text-muted-foreground'>
            <span className='text-xs flex items-center gap-2 p-2'>
              <CornerDownLeft size={14} />
              Go to Page
            </span>
          </div>
        </ResponsiveModalContent>
      </ResponsiveModal>
    </>
  );
}
