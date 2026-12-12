'use client';

import Add01Icon from '@hugeicons/core-free-icons/Add01Icon';
import MinusSignIcon from '@hugeicons/core-free-icons/MinusSignIcon';
import Cancel01Icon from '@hugeicons/core-free-icons/Cancel01Icon';
import SlidersHorizontalIcon from '@hugeicons/core-free-icons/SlidersHorizontalIcon';
import { HugeiconsIcon } from '@hugeicons/react';
import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import { LiquidGlassCounter } from '@/components/ui/liquid-glass-counter';

import styles from './glass-counter.module.css';

export function CounterDemo({ prismatic = false }: { prismatic?: boolean }) {
  const [{ value, direction }, setCount] = useState<{ value: number; direction: -1 | 1 }>({ value: 0, direction: 1 });

  const stretchId = useId();
  const [stretch, setStretch] = useState(prismatic ? 1.3 : 1.1);
  const [spacing, setSpacing] = useState(0);
  const [edge, setEdge] = useState(0.19);
  const [edgeLiquid, setEdgeLiquid] = useState(prismatic ? 0.65 : 0);
  const [scale, setScale] = useState(1);
  const [inShowcase, setInShowcase] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    setInShowcase(Boolean(window.frameElement?.hasAttribute('data-showcase-preview')));
    function openFromToolbar(event: MessageEvent) {
      if (event.origin !== window.location.origin || event.source !== window.parent || event.data !== 'ui-layouts:counter-settings') return;
      const panel = drawer.current;
      if (panel && !panel.open) panel.showModal();
    }
    window.addEventListener('message', openFromToolbar);
    return () => window.removeEventListener('message', openFromToolbar);
  }, []);

  const controls = [
    { label: 'Scale', value: scale, min: 0.6, max: 1.6, step: 0.05, setValue: setScale, display: Math.round(scale * 100) + '%' },
    { label: 'Stretch', value: stretch, max: 3, min: 0, step: 0.1, setValue: setStretch, display: stretch.toFixed(1) },
    { label: 'Edge liquid', value: edgeLiquid, max: 1, min: 0, step: 0.01, setValue: setEdgeLiquid, display: Math.round(edgeLiquid * 100) + '%' },
    ...(!prismatic ? [
      { label: 'Digit spacing', value: spacing, max: 0.1, min: 0, step: 0.01, setValue: setSpacing, display: Math.round(spacing * 100) + '%' },
      { label: 'Edge depth', value: edge, max: 0.45, min: 0.05, step: 0.01, setValue: setEdge, display: Math.round(edge * 100) + '%' },
    ] : []),
  ];

  function change(direction: -1 | 1) {
    setCount((count) => ({ value: count.value + direction, direction }));
  }

  return (
    <section
      aria-label={prismatic ? 'Prismatic Liquid Glass counter' : 'Liquid Glass counter'}
      className={`relative isolate flex min-h-[350px] w-full flex-col items-center justify-center gap-6 overflow-hidden p-6 sm:min-h-[440px] ${prismatic ? 'bg-transparent text-neutral-800' : 'bg-white text-neutral-800'}`}
    >
      <LiquidGlassCounter value={value} direction={direction} variant={prismatic ? 'prismatic' : 'clear'} refraction={stretch} digitSpacing={spacing} edgeDepth={prismatic ? undefined : edge} edgeLiquid={edgeLiquid} scale={scale} />
      <div className='flex justify-center gap-2'>
        {([-1, 1] as const).map((step) => (
          <button
            key={step}
            type='button'
            aria-label={step < 0 ? 'Decrease count' : 'Increase count'}
            onClick={() => change(step)}
            className={`grid size-11 cursor-pointer place-items-center rounded-full border focus-visible:outline-2 focus-visible:outline-offset-2 ${prismatic ? 'border-black/10 bg-white/60 hover:bg-neutral-100' : 'border-black/10 bg-neutral-50 hover:bg-neutral-100'}`}
          >
            <HugeiconsIcon icon={step < 0 ? MinusSignIcon : Add01Icon} size={20} aria-hidden='true' />
          </button>
        ))}
      </div>
      {!inShowcase && (
        <button
          type='button'
          aria-label='Open counter settings'
          aria-haspopup='dialog'
          onClick={() => drawer.current?.showModal()}
          className='absolute bottom-3 left-3 grid size-10 cursor-pointer place-items-center rounded-xl border border-black/10 bg-white'
        >
          <HugeiconsIcon icon={SlidersHorizontalIcon} size={19} aria-hidden='true' />
        </button>
      )}
      <dialog ref={drawer} className={styles.drawer} aria-labelledby={stretchId + '-title'}>
        <header className={styles.heading}>
          <h2 id={stretchId + '-title'}>Counter settings</h2>
          <button type='button' aria-label='Close settings' onClick={() => drawer.current?.close()}>
            <HugeiconsIcon icon={Cancel01Icon} size={18} aria-hidden='true' />
          </button>
        </header>
        {controls.map(({ label, min, max, step, value, setValue, display }, index) => (
          <div key={label} className={styles.field}>
            <div className={styles.label}>
              <label htmlFor={stretchId + index}>{label}</label>
              <span aria-hidden='true'>{display}</span>
            </div>
            <div className={styles.rail} style={{ '--fill': ((value - min) / (max - min) * 100) + '%' } as CSSProperties}>
              <input
                id={stretchId + index}
                type='range'
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(event) => setValue(event.currentTarget.valueAsNumber)}
                className={styles.slider}
              />
            </div>
          </div>
        ))}
      </dialog>
    </section>
  );
}
export default function GlassCounterExample() {
  return <CounterDemo />;
}
