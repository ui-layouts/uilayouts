import { LiquidRippleSlider } from '@/components/ui/liquid-ripple-slider';

const photos = [
  { src: '/image-effects/meadow-stream.webp', title: 'Meadow stream', alt: 'A stream winding through green hills' },
  { src: '/image-effects/slider-foggy-fols.webp', title: 'Cyanotype flowers', alt: 'Two cream flower silhouettes on a textured blue background' },
  { src: '/image-effects/page-ripple-mountain.webp', title: 'Mountain peak', alt: 'A graphic mountain peak against a deep blue sky' },
  { src: '/image-effects/slider-domedom-rome.webp', title: 'Under the dome', alt: 'A person crossing a shadowed room beneath a circular skylight' },
  { src: '/image-effects/slider-bealive.webp', title: 'Afterimage', alt: 'A blurred black-and-white portrait in profile' },
];

export default function LiquidRippleSliderDemo() {
  return (
    <div className='grid w-full place-items-center px-4 py-10'>
      <LiquidRippleSlider slides={photos} className='w-full max-w-[440px]' />
    </div>
  );
}
