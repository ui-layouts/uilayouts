'use client';

import { useState } from 'react';
import { GlassSlider, GlassSwitch } from '@/components/ui/liquid-glass-controls';

export default function GlassControls() {
  const [level, setLevel] = useState(42);
  const [enabled, setEnabled] = useState(false);

  return (
    <div className='grid min-h-96 place-items-center bg-[#e6f2ef] px-5 py-8 text-teal-950'>
      <div className='grid w-full max-w-sm gap-4'>
        <div className='grid justify-items-center gap-2 rounded-2xl bg-[#f3faf8] px-5 py-4'>
          <span className='w-full text-base font-semibold'>Intensity</span>
          <GlassSlider label='Intensity' value={level} onValueChange={setLevel} />
        </div>
        <div className='flex items-center justify-between rounded-2xl bg-[#f3faf8] px-5 py-3'>
          <span className='text-base font-semibold'>Alerts</span>
          <GlassSwitch label='Alerts' checked={enabled} onCheckedChange={setEnabled} />
        </div>
      </div>
    </div>
  );
}
