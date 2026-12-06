'use client';

import { useEffect, useId, useRef } from 'react';
import { LiquidPageRipple } from '@/components/ui/liquid-page-ripple';

const blocks = [[7, 7], [70, 7], [7, 70]];
const marks = Array.from({ length: 25 * 25 }, (_, index) => {
  const column = index % 25, row = Math.floor(index / 25);
  const x = 8 + column * 3.5, y = 8 + row * 3.5;
  const inBlock = blocks.some(([left, top]) => x >= left - 1 && x <= left + 23 && y >= top - 1 && y <= top + 23);
  const inLogo = Math.abs(x - 50) < 12 && Math.abs(y - 50) < 12;
  return !inBlock && !inLogo && (column * 17 + row * 23 + (column ^ row) * 11) % 19 < 12 ? { x, y, index } : null;
}).filter(mark => mark !== null);

export default function DisplacementCard() {
  const card = useRef<HTMLDivElement>(null);
  const tilt = useRef<Animation | null>(null);
  const highlight = useRef<SVGRadialGradientElement>(null);
  const gradientId = useId();

  useEffect(() => {
    const shell = card.current;
    const artwork = shell?.firstElementChild;
    const overlay = artwork?.querySelector('[data-page-ripple-overlay]');
    if (!artwork || !overlay) return;
    const observer = new MutationObserver(() => {
      if (!overlay.hasAttribute('data-rippling') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      tilt.current?.cancel();
      tilt.current = artwork.animate([
      { transform: 'rotateX(0deg)' },
      { transform: 'rotateX(22deg)', offset: .28 },
      { transform: 'rotateX(-7deg)', offset: .7 },
      { transform: 'rotateX(0deg)' },
      ], { duration: 1050, easing: 'cubic-bezier(.35,.05,.27,1)' });
    });
    observer.observe(overlay, { attributes: true, attributeFilter: ['data-rippling'] });
    return () => { observer.disconnect(); tilt.current?.cancel(); };
  }, []);

  function activate(target: HTMLElement, x: number, y: number) {
    target.dispatchEvent(new MouseEvent('dblclick', { bubbles: true, clientX: x, clientY: y }));
  }

  return (
    <main className='grid min-h-svh place-items-center bg-white px-6 py-12 text-[#183253]'>
      <div ref={card} className='w-[390px] max-w-full overflow-hidden rounded-[16%] bg-[#f0f0f0]' style={{ perspective: '850px' }}>
        <LiquidPageRipple
          role='button'
          aria-label='Play the UI Layouts card ripple'
          aria-keyshortcuts='Enter Space'
          duration={1550}
          strength={125}
          dispersion={4}
          onPointerMove={event => {
            const bounds = event.currentTarget.getBoundingClientRect();
            highlight.current?.setAttribute('cx', String((event.clientX - bounds.left) / bounds.width * 100));
            highlight.current?.setAttribute('cy', String((event.clientY - bounds.top) / bounds.height * 100));
          }}
          onPointerLeave={() => highlight.current?.setAttribute('cx', '-100')}
          onClick={event => activate(event.currentTarget, event.clientX, event.clientY)}
          onKeyDown={event => {
            if (event.key !== ' ' || event.repeat) return;
            event.preventDefault();
            const bounds = event.currentTarget.getBoundingClientRect();
            activate(event.currentTarget, bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
          }}
          className='relative aspect-square cursor-pointer overflow-hidden bg-[#f0f0f0] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#aabaf8] select-none'
        >
          <svg aria-hidden='true' viewBox='0 0 100 100' className='absolute inset-0 h-full w-full'>
            <defs>
              <radialGradient ref={highlight} id={gradientId} gradientUnits='userSpaceOnUse' cx='-100' cy='50' r='23'>
                <stop stopColor='#ff432a' />
                <stop offset='.48' stopColor='#7652ff' />
                <stop offset='1' stopColor='#101010' />
              </radialGradient>
            </defs>
            {blocks.map(([x, y]) => (
              <g key={x + ':' + y} transform={'translate(' + x + ' ' + y + ')'}>
                <rect width='23' height='23' rx='5.5' fill='#121212' />
                <rect x='3.3' y='3.3' width='16.4' height='16.4' rx='3.2' fill='#f0f0f0' />
                <rect x='6.5' y='6.5' width='10' height='10' rx='1.7' fill='#121212' />
              </g>
            ))}
            <g fill={'url(#' + gradientId + ')'}>
              {marks.map(({ x, y, index }) => <circle key={index} cx={x} cy={y} r='1.12' />)}
            </g>
          </svg>
          <div aria-hidden='true' className='absolute top-1/2 left-1/2 grid size-[19%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[29%] bg-[#f0f0f0]'>
            <span className='block h-[64%] w-[58%] overflow-hidden'>
              <img src='/showcase-wordmark.svg' alt='' draggable={false} className='block h-[117%] w-auto max-w-none' />
            </span>
          </div>
        </LiquidPageRipple>
      </div>
    </main>
  );
}
