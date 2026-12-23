import { cn } from '@/lib/utils'
import { Star } from 'lucide-react'

const TESTIMONIALS = [
  {
    name: 'Beverley',
    role: 'Co-Founder NYZ',
    image: 'https://picsum.photos/seed/beverley/100/100',
    quote:
      "Joining the program dramatically improved my writing skills and thought leadership, resulting in a notable increase in inbound leads. It's a life-changing experience.",
    rating: 5,
    videoThumbnail: 'https://picsum.photos/seed/testimonial-video/1200/675',
  },
  {
    name: 'Marcus Aurelius',
    role: 'Founder Stoic Mind',
    image: 'https://picsum.photos/seed/marcus/100/100',
    quote:
      "Lara's frameworks for personal branding are unparalleled. In six months, we've seen engagement rates triple across our primary social channels.",
    rating: 5,
    videoThumbnail: 'https://picsum.photos/seed/testimonial2/1200/675',
  },
  {
    name: 'Sarah Jenkins',
    role: 'CEO GrowthLab',
    image: 'https://picsum.photos/seed/sarah/100/100',
    quote:
      "The clarity and depth of the mentorship provided exceeded all expectations. It's not just about numbers; it's about building a sustainable legacy.",
    rating: 5,
    videoThumbnail: 'https://picsum.photos/seed/testimonial3/1200/675',
  },
]

export const TestimonialBasic = () => {
  return (
    <section className="bg-background px-5 py-12 text-foreground sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="mb-2 text-sm font-medium text-muted-foreground">Testimonials</p>
        <h2 className="mb-8 text-4xl font-semibold tracking-tight sm:mb-10 sm:text-5xl">
          Social Proof.
        </h2>

        <div className="space-y-4">
          {TESTIMONIALS.map((testimonial, index) => (
            <figure
              key={testimonial.name}
              className="grid overflow-hidden rounded-xl border border-border bg-card md:grid-cols-2"
            >
              <div className={cn('aspect-video overflow-hidden bg-muted md:aspect-auto', index % 2 === 1 && 'md:order-last')}>
                <img
                  src={testimonial.videoThumbnail}
                  className="size-full object-cover"
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="flex min-w-0 flex-col justify-center gap-4 p-5 sm:p-8">
                <div
                  aria-label={testimonial.rating + ' out of 5 stars'}
                  role="img"
                  className="flex gap-1 text-amber-600 dark:text-amber-400"
                >
                  {Array.from({ length: testimonial.rating }, (_, star) => (
                    <Star key={star} aria-hidden="true" className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="text-pretty text-lg leading-relaxed font-medium sm:text-xl">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="flex items-center gap-3 border-t border-border pt-4">
                  <img src={testimonial.image} alt="" loading="lazy" className="size-9 rounded-full bg-muted object-cover" />
                  <div>
                    <p className="text-sm font-semibold">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  </div>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
