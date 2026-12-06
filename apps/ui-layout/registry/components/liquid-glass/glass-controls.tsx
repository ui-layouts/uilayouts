'use client';

import { useState } from 'react';
import { GlassSlider, GlassSwitch, GlassTabs } from '@/components/ui/liquid-glass-controls';

const views = [
  { value: 'overview', label: 'Overview', content: 'See the current conditions.' },
  { value: 'hourly', label: 'Hourly', content: 'Explore changes over the next few hours.' },
  { value: 'weekly', label: 'Weekly', content: 'Scan the outlook for the week.' },
];

export default function GlassControls() {
  const [level, setLevel] = useState(42);
  const [enabled, setEnabled] = useState(false);
  const [view, setView] = useState('overview');

  return (
    <div className='grid min-h-96 place-items-center bg-[#e6f2ef] px-5 py-8 text-teal-950'>
      <div className='grid w-full max-w-xs gap-4'>
        <div className='grid justify-items-center gap-2 rounded-2xl bg-[#f3faf8] px-5 py-4'>
          <span className='w-full text-sm font-medium'>Intensity</span>
          <GlassSlider label='Intensity' value={level} onValueChange={setLevel} />
        </div>
        <div className='flex items-center justify-between rounded-2xl bg-[#f3faf8] px-5 py-3'>
          <span className='text-sm font-medium'>Alerts</span>
          <GlassSwitch label='Alerts' checked={enabled} onCheckedChange={setEnabled} />
        </div>
        <div className='min-h-28 rounded-2xl bg-[#f3faf8] px-5 py-4'>
          <GlassTabs label='Forecast' value={view} onValueChange={setView} items={views} />
        </div>
      </div>
    </div>
  );
}
