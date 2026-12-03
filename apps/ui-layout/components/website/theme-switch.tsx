'use client';

import { cn } from '@/lib/utils';
import { MoonIcon, SunIcon } from 'lucide-react';
import { useTheme } from 'next-themes';
import React, { useEffect, useState } from 'react';
import { buttonVariants } from './ui/button';

export default function ThemeSwitch({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const toggleTheme = () => {
    if (!mounted) return;
    setTheme(resolvedTheme === 'light' ? 'dark' : 'light');
  };

  return (
    <button
      onClick={toggleTheme}
      className={cn(buttonVariants({ variant: 'secondary', size: 'icon' }), className)}
      aria-label='Toggle theme'
      type='button'
    >
      {mounted ? (
        resolvedTheme === 'light' ? (
          <SunIcon className='size-4' aria-hidden />
        ) : (
          <MoonIcon className='size-4' aria-hidden />
        )
      ) : null}
      <span className='sr-only'>Toggle theme</span>
    </button>
  );
}
