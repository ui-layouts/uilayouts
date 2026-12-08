'use client';

import { useState } from 'react';
import { GlassSlider, GlassSwitch } from '@/components/ui/liquid-glass-controls';

export default function GlassControls() {
  const [level, setLevel] = useState(42);
  const [enabled, setEnabled] = useState(false);

  return (
    <div className='grid min-h-[440px] w-full place-items-center bg-white px-6 py-12 text-neutral-950'>
      <div className='grid w-full max-w-[380px] justify-items-center gap-20'>
        <GlassSlider label='Adjust level' value={level} onValueChange={setLevel} />
        <GlassSwitch label='Toggle setting' checked={enabled} onCheckedChange={setEnabled} />
      </div>
    </div>
  );
}
