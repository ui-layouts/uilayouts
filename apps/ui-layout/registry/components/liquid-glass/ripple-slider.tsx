import { LiquidRippleSlider } from '@/components/ui/liquid-ripple-slider';

const photos = [
  { src: '/image-effects/meadow-stream.webp', title: 'Meadow stream', alt: 'A stream winding through green hills' },
  { src: '/image-effects/tide-study.webp', title: 'Shoreline', alt: 'White surf breaking over a black sand beach' },
  { src: '/image-effects/page-ripple-mountain.webp', title: 'Mountain peak', alt: 'A graphic mountain peak against a deep blue sky' },
];

export default function LiquidRippleSliderDemo() {
  return (
    <div className='grid w-full place-items-center px-4 py-10'>
      <LiquidRippleSlider slides={photos} className='w-full max-w-[440px]' />
    </div>
  );
}
