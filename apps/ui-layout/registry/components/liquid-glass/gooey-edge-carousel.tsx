import { GooeyEdgeCarousel, type GooeyEdgeItem } from '@/components/ui/gooey-edge-carousel';

const items = [
  {
    label: 'Maxx Pham',
    content: <img src='/image-effects/slider-maxx-pham.webp' alt='Maxx Pham' />,
  },
  {
    label: 'Boxien Bay',
    content: <img src='/image-effects/slider-boxien-bay.webp' alt='Boxien Bay' />,
  },
  {
    label: 'Ausize Mam',
    content: <img src='/image-effects/slider-nature-3.webp' alt='Ausize Mam' />,
  },
  {
    label: 'Reclktika',
    content: <img src='/image-effects/slider-nature-4.webp' alt='Reclktika' />,
  },
] as const satisfies readonly [GooeyEdgeItem, GooeyEdgeItem, ...GooeyEdgeItem[]];

export default function GooeyEdgeCarouselExample() {
  return <GooeyEdgeCarousel items={items} />;
}
