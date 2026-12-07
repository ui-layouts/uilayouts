'use client';

import { useState } from 'react';
import { GlassSlider, GlassSwitch } from '@/components/ui/liquid-glass-controls';

export default function GlassControls() {
  const [level, setLevel] = useState(42);
  const [enabled, setEnabled] = useState(false);

  return (
    <div className='relative isolate grid min-h-[440px] place-items-center overflow-hidden bg-[#375c45] px-6 py-12'>
      <img
        src='/image-effects/meadow-stream.webp'
        alt=''
        draggable={false}
        className='pointer-events-none absolute inset-0 size-full object-cover'
      />
      <div className='relative grid w-full max-w-sm justify-items-center gap-14'>
        <GlassSlider label='Adjust level' value={level} onValueChange={setLevel} />
        <GlassSwitch label='Toggle setting' checked={enabled} onCheckedChange={setEnabled} />
      </div>
    </div>
  );
}
