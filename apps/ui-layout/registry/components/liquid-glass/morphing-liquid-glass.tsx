import { RisographCarousel } from '@/components/ui/risograph-carousel';

const slides = [
  { src: '/image-effects/clay-chair.png', title: 'Lounge chair' },
  { src: '/image-effects/clay-palm.png', title: 'Palm tree' },
  { src: '/image-effects/clay-mountain.png', title: 'Mountain' },
  { src: '/image-effects/clay-hibiscus.png', title: 'Hibiscus' },
  { src: '/image-effects/clay-backpack.png', title: 'Backpack' },
];

export default function ClayIconPreview() {
  return (
    <main className='grid min-h-svh w-full place-items-center bg-[#f7f6f3] px-5 py-10'>
      <RisographCarousel slides={slides} mark='Clay icons' className='w-full max-w-[550px]' />
    </main>
  );
}
