'use client'

import { TimelineAnimation } from '@/components/ui/timeline-animation'
import React, { useRef } from 'react'

const TROOPS = [
  {
    name: 'Michael Rhodes',
    role: 'Tax Officer',
    pos: 'top-10 left-0',
    arrow: 'M10 80 Q 20 40 40 50',
  },
  {
    name: 'Scarlett Gilbert',
    role: 'Regional Manager',
    pos: 'top-20 left-1/4',
    arrow: 'M10 10 Q 50 10 50 60',
  },
  {
    name: 'Felipe Aguilar',
    role: 'Vice President',
    pos: 'top-10 left-1/2',
    arrow: 'M10 80 Q 20 40 40 50',
  },
  {
    name: 'Liza Goldman',
    role: 'Agent',
    pos: 'top-20 left-3/4',
    arrow: 'M10 10 Q 50 10 50 60',
  },
  {
    name: 'Misty Evans',
    role: 'Branch Manager',
    pos: 'top-10 right-0',
    arrow: 'M10 80 Q 20 40 40 50',
  },
]

export const TeamTroops = () => {
  const timelineRef = useRef<HTMLDivElement>(null)

  return (
    <section
      className="relative bg-white px-5 py-12 sm:px-8 sm:py-20"
      ref={timelineRef}
    >
      <div className="max-w-7xl mx-auto text-center">
        <TimelineAnimation
          timelineRef={timelineRef}
          animationNum={1}
          as="h2"
          className="text-4xl sm:text-6xl font-semibold font-spaceGrotesk text-[#4B70F5] mb-2 tracking-tight leading-[1.12]"
        >
          Our Troops
        </TimelineAnimation>
        <TimelineAnimation
          timelineRef={timelineRef}
          animationNum={2}
          as="p"
          className="max-w-2xl mx-auto text-neutral-500 text-lg"
        >
          Vestibulum ante ipsum primis in faucibus orci luctus et ultrices
          posuere cubilia curae; Ut fringilla orci vel lacus suscipit
          sollicitudin.
        </TimelineAnimation>
      </div>

      <div className="relative mx-auto mt-8 grid max-w-7xl grid-cols-2 items-end gap-4 sm:mt-10 md:grid-cols-3 xl:grid-cols-5">
        {[
          'https://images.unsplash.com/photo-1544168190-79c17527004f?q=80&w=688&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=687&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1765438869321-d60141efd813?q=80&w=687&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1734434570358-21badf4ba1c6?q=80&w=687&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&auto=format&fit=crop',
        ].map((src, i) => (
          <TimelineAnimation
            key={i}
            timelineRef={timelineRef}
            animationNum={3 + i}
            className="group relative h-full md:mb-0 mb-4"
          >
            {/* Floating Label */}
            <div className="text-left transition-all duration-500 pb-5">
              <h4 className="text-base font-semibold tracking-tight text-blue-700">
                {TROOPS[i]?.name}
              </h4>
              <p className="text-sm text-neutral-600">
                {TROOPS[i]?.role}
              </p>
            </div>

            <div className="w-full relative z-10">
              <img
                src={src}
                className="w-full grayscale group-hover:grayscale-0 transition-all border-4 group-hover:shadow-xl border-white group-hover:border-black shadow-black"
                alt="Team member"
              />
            </div>
          </TimelineAnimation>
        ))}
      </div>
    </section>
  )
}
