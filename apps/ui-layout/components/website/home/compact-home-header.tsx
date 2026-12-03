'use client';

import { siteConfig } from '@/lib/utils';
import * as Dialog from '@radix-ui/react-dialog';
import { Github } from '@repo/ui';
import { PanelLeft, X } from 'lucide-react';
import Link from 'next/link';
import { SearchDialog } from '../searchbar';
import ThemeSwitch from '../theme-switch';
import styles from './compact-home-header.module.css';

const navigation = [
  ['Components', '/components'],
  ['Blocks', '/blocks'],
  ['Blog', `${siteConfig.url}/blog`],
  ['Getting started', '/get-started'],
  ['MCP', '/mcp'],
  ['Labs', '/labs'],
  ['Changelog', '/changelog'],
] as const;

export default function CompactHomeHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Dialog.Root>
          <Dialog.Trigger className={styles.menu} aria-label='Open navigation'>
            <span className={styles.menuIcon}>
              <PanelLeft size={19} strokeWidth={1.65} aria-hidden />
            </span>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className={styles.overlay} />
            <Dialog.Content className={styles.drawer} aria-describedby={undefined}>
              <div className={styles.drawerHeading}>
                <Dialog.Title>Navigation</Dialog.Title>
                <Dialog.Close aria-label='Close navigation'>
                  <X size={18} aria-hidden />
                </Dialog.Close>
              </div>
              <nav aria-label='Main navigation'>
                {navigation.map(([label, href]) => (
                  <Dialog.Close asChild key={href}>
                    <Link href={href}>{label}</Link>
                  </Dialog.Close>
                ))}
                <a href='https://tools.ui-layouts.com/'>Tools</a>
                <a href='https://cursify.ui-layouts.com/'>Cursify</a>
              </nav>
              <ThemeSwitch className='mt-3' />
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
        <Link href='/' aria-label='UI Layouts home'>
          <img
            src='/showcase-wordmark.svg'
            alt=''
            width='154'
            height='34'
            className={styles.wordmark}
          />
        </Link>
        <div className={styles.actions}>
          <SearchDialog classname='h-[37px] w-[37px] shrink-0 cursor-pointer justify-center border-0 bg-background p-0 text-foreground sm:w-36 sm:justify-start sm:px-3 xl:pr-12 [&>svg]:size-4' />
          <a
            className={styles.github}
            href='https://github.com/ui-layouts/uilayouts'
            target='_blank'
            rel='noreferrer'
            aria-label='UI Layouts on GitHub'
          >
            <Github width={19} height={19} aria-hidden />
          </a>
          <a
            className={styles.pro}
            href='https://pro.ui-layouts.com/blocks'
            aria-label='UI Layouts Pro'
          >
            Pro<sup>+</sup>
          </a>
        </div>
      </div>
    </header>
  );
}
