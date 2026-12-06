import { RisographCarousel } from '@/components/ui/risograph-carousel';

const slides = [
  { src: '/image-effects/risograph-mail.png', title: 'Mail Building' },
  { src: '/image-effects/risograph-shop.png', title: 'Shop' },
  { src: '/image-effects/risograph-castle.png', title: 'Castle' },
  { src: '/image-effects/risograph-factory.png', title: 'Factory' },
];

export default function RisographPreview() {
  return (
    <main className='grid min-h-svh place-items-center bg-[#f7f6f3] px-5 py-10'>
      <RisographCarousel slides={slides} mark='Risograph' className='w-full max-w-[510px]' />
    </main>
  );
}
