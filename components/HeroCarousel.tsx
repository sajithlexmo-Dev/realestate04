'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '@/lib/site-data';
import { nextSlideIndex, prevSlideIndex } from '@/lib/carousel';

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const slide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => nextSlideIndex(prev, HERO_SLIDES.length));
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const handlePrev = () => {
    setActiveIndex((prev) => prevSlideIndex(prev, HERO_SLIDES.length));
  };

  const handleNext = () => {
    setActiveIndex((prev) => nextSlideIndex(prev, HERO_SLIDES.length));
  };

  return (
    <section
      id="home"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative min-h-[540px] overflow-hidden bg-[#12161e] text-white sm:min-h-[600px] lg:min-h-[660px]"
    >
      {/* Animated Background Image Layer */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={slide.image}
            alt={slide.imageAlt}
            fill
            sizes="100vw"
            priority
            referrerPolicy="no-referrer"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0e131b]/92 via-[#0e131b]/75 to-[#0e131b]/45"
          />
        </motion.div>
      </AnimatePresence>

      {/* Architectural Diagonal Orange Accent Strip (matches reference aesthetic) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-24 hidden h-64 w-64 rotate-45 bg-[#ff5e14]/25 sm:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 hidden h-2 w-32 bg-[#ff5e14] sm:block"
      />

      {/* Foreground Slide Content */}
      <div className="relative z-10 mx-auto flex min-h-[540px] max-w-7xl items-center justify-between gap-8 px-4 py-20 sm:min-h-[600px] sm:px-6 lg:min-h-[660px]">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="mb-3 text-sm font-semibold tracking-wide text-[#ff5e14] sm:text-base">
                {slide.kicker}
              </p>

              <h1
                className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
                style={{ textWrap: 'balance' }}
              >
                {slide.headline}{' '}
                <span className="text-[#ff5e14]">{slide.accentWord}</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                {slide.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#service"
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-sm bg-[#ff5e14] px-6 py-3.5 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#e04e0b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Our Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-sm border border-white/30 bg-[#1a202c]/80 px-6 py-3.5 text-xs font-bold tracking-wider text-white uppercase backdrop-blur-sm transition-colors hover:border-[#ff5e14] hover:bg-[#ff5e14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right-Side Carousel Controls (matches reference screenshot) */}
        <div className="hidden flex-col gap-2 sm:flex">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous hero slide"
            className="flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 bg-[#1b222c]/85 text-white transition-colors hover:border-[#ff5e14] hover:bg-[#ff5e14]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next hero slide"
            className="flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 bg-[#1b222c]/85 text-white transition-colors hover:border-[#ff5e14] hover:bg-[#ff5e14]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Bottom Slide Indicator Bars & Mobile Arrows */}
      <div className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-4 pb-6 sm:px-6">
        <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Show slide ${idx + 1}: ${s.headline}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? 'w-10 bg-[#ff5e14]'
                  : 'w-5 bg-white/35 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2 sm:hidden">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous hero slide"
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-[#1b222c]/90 text-white"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next hero slide"
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-[#1b222c]/90 text-white"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
