import { GlassPageReveal } from '@/components/ui/glass-page-reveal';

const scenes = [
  { title: 'MAXX PHAM', image: '/image-effects/slider-maxx-pham.webp' },
  { title: 'BOXIEN BAY', image: '/image-effects/slider-boxien-bay.webp' },
  { title: 'AUSIZE MAM', image: '/image-effects/slider-nature-3.webp' },
  { title: 'RECLKTIKA', image: '/image-effects/slider-nature-4.webp' },
  { title: 'SONYPOO', image: '/image-effects/slider-nature-2.webp' },
  { title: 'DONM FLY', image: '/image-effects/slider-nature-1.webp' },
  { title: 'Snowy Mountain Highway', image: '/image-effects/slider-snowy-mountain-highway.webp' },
  { title: 'FOGGY FOLS', image: '/image-effects/slider-foggy-fols.webp' },
  { title: 'DIM DARKO', image: '/image-effects/slider-dim-darko.webp' },
  { title: 'BEALIVE', image: '/image-effects/slider-bealive.webp' },
  { title: 'DOMEDOM ROME', image: '/image-effects/slider-domedom-rome.webp' },
  { title: 'IKEIMON POVE', image: '/image-effects/slider-ikeimon-pove.webp' },
] as const;

export default function GlassPageRevealExample() {
  return <GlassPageReveal scenes={scenes} />;
}
