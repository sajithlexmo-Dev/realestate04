'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react';
import { getVisibleSlice, nextSlideIndex, prevSlideIndex } from '@/lib/carousel';
import { TESTIMONIALS } from '@/lib/site-data';

export default function TestimonialsCarousel() {
  const [startIndex, setStartIndex] = useState(0);
  const visibleTestimonials = getVisibleSlice(TESTIMONIALS, startIndex, 3);

  const handlePrev = () => {
    setStartIndex((prev) => prevSlideIndex(prev, TESTIMONIALS.length));
  };

  const handleNext = () => {
    setStartIndex((prev) => nextSlideIndex(prev, TESTIMONIALS.length));
  };

  return (
    <section className="relative overflow-hidden bg-[#14181f] py-20 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-0.5 w-6 bg-[#ff5e14]" />
            <span className="text-sm font-bold tracking-wide text-[#ff5e14]">
              Testimonials
            </span>
            <span aria-hidden="true" className="h-0.5 w-6 bg-[#ff5e14]" />
          </div>
          <h2
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            What Our Clients Say?
          </h2>
        </div>

        {/* Carousel with Side Arrows */}
        <div className="relative mt-12">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonials"
            className="absolute top-1/2 -left-4 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm border border-white/15 bg-[#1c222c] text-white transition-colors hover:border-[#ff5e14] hover:bg-[#ff5e14] xl:-left-14 xl:flex"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {visibleTestimonials.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-sm border border-white/10 bg-[#1c212b] p-7 transition-colors hover:border-[#ff5e14]/50"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-[#ff5e14]">
                    <Quote className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-slate-300">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-4 border-t border-white/10 pt-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-[#ff5e14] font-display text-base font-extrabold text-white">
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-base font-bold text-white">
                      {item.name}
                    </h3>
                    <p className="truncate text-xs text-slate-400">
                      {item.role} · {item.company}
                    </p>
                    <div
                      className="mt-1 flex items-center gap-0.5 text-[#ff5e14]"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-3.5 w-3.5 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonials"
            className="absolute top-1/2 -right-4 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm border border-white/15 bg-[#1c222c] text-white transition-colors hover:border-[#ff5e14] hover:bg-[#ff5e14] xl:-right-14 xl:flex"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile/Tablet Controls + Indicators */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonials"
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-[#1c222c] text-white transition-colors hover:bg-[#ff5e14] xl:hidden"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                aria-label={`Show testimonial from ${t.name}`}
                onClick={() => setStartIndex(idx)}
                className={`h-2 rounded-full transition-all duration-200 ${
                  idx === startIndex
                    ? 'w-7 bg-[#ff5e14]'
                    : 'w-2 bg-white/25 hover:bg-white/45'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonials"
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-[#1c222c] text-white transition-colors hover:bg-[#ff5e14] xl:hidden"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
