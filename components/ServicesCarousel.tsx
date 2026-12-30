'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Compass,
  Hammer,
  Layers,
  Ruler,
  Wrench,
} from 'lucide-react';
import { getVisibleSlice, nextSlideIndex, prevSlideIndex } from '@/lib/carousel';
import { SERVICES, type ServiceItem } from '@/lib/site-data';

function ServiceIcon({
  name,
  className,
}: {
  name: ServiceItem['iconName'];
  className?: string;
}) {
  switch (name) {
    case 'Building2':
      return <Building2 className={className} aria-hidden="true" />;
    case 'Compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'Hammer':
      return <Hammer className={className} aria-hidden="true" />;
    case 'Ruler':
      return <Ruler className={className} aria-hidden="true" />;
    case 'Layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'Wrench':
      return <Wrench className={className} aria-hidden="true" />;
  }
}

interface ServicesCarouselProps {
  onSelectService: (service: ServiceItem) => void;
}

export default function ServicesCarousel({ onSelectService }: ServicesCarouselProps) {
  const [startIndex, setStartIndex] = useState(0);
  const visibleServices = getVisibleSlice(SERVICES, startIndex, 3);

  const handlePrev = () => {
    setStartIndex((prev) => prevSlideIndex(prev, SERVICES.length));
  };

  const handleNext = () => {
    setStartIndex((prev) => nextSlideIndex(prev, SERVICES.length));
  };

  return (
    <section
      id="service"
      className="relative overflow-hidden bg-[#f5f6f8] py-20 transition-colors duration-200 lg:py-24 dark:bg-[#11161e]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span aria-hidden="true" className="h-0.5 w-6 bg-[#ff5e14]" />
            <span className="text-sm font-bold tracking-wide text-[#ff5e14]">
              Our Services
            </span>
            <span aria-hidden="true" className="h-0.5 w-6 bg-[#ff5e14]" />
          </div>
          <h2
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
            style={{ textWrap: 'balance' }}
          >
            The Best Service For You
          </h2>
        </div>

        {/* Carousel Wrapper with Side Arrows */}
        <div className="relative mt-16">
          {/* Desktop Left Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous services"
            className="absolute top-1/2 -left-4 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm border border-slate-200 bg-white text-[#ff5e14] shadow-md transition-colors hover:bg-[#ff5e14] hover:text-white xl:-left-14 xl:flex dark:border-slate-700 dark:bg-[#1b222c]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          {/* 3-Card Carousel Grid */}
          <div className="grid grid-cols-1 gap-8 pt-6 md:grid-cols-3">
            {visibleServices.map((service) => (
              <article
                key={service.id}
                className="group relative flex flex-col justify-between overflow-visible rounded-sm border border-slate-200/90 bg-white p-7 pt-14 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-xl dark:border-slate-800 dark:bg-[#161b22]"
              >
                {/* Hover Background Image Layer */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-sm">
                  <Image
                    src={service.hoverImage}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    referrerPolicy="no-referrer"
                    className="object-cover object-center opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#1a2029]/85 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </div>

                {/* Overlapping Top-Left Square Icon Box with Flip + Orange Bg Change on Hover */}
                <div className="perspective-1000 absolute -top-7 left-6 z-20 h-18 w-18 border-4 border-white bg-white shadow-md transition-colors duration-300 group-hover:border-white dark:border-[#11161e] dark:bg-[#1b222c]">
                  <div className="preserve-3d group-hover-flip-y relative h-full w-full transition-transform duration-500 ease-out">
                    {/* Default Light/Dark Face */}
                    <div className="backface-hidden absolute inset-0 flex items-center justify-center bg-white text-[#ff5e14] dark:bg-[#1b222c]">
                      <ServiceIcon name={service.iconName} className="h-8 w-8" />
                    </div>
                    {/* Hover Flipped Face (Orange Background + White Icon) */}
                    <div className="backface-hidden rotate-y-180 absolute inset-0 flex items-center justify-center bg-[#ff5e14] text-white">
                      <ServiceIcon name={service.iconName} className="h-8 w-8" />
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4 pl-22">
                    <h3 className="font-display text-xl font-bold leading-snug text-slate-900 transition-colors duration-300 group-hover:text-white dark:text-white">
                      {service.title}
                    </h3>
                    <span className="font-display text-sm font-bold tabular-nums text-slate-400 transition-colors duration-300 group-hover:text-[#ff5e14]">
                      {service.number}
                    </span>
                  </div>

                  <p className="mt-6 text-sm leading-relaxed text-slate-600 transition-colors duration-300 group-hover:text-slate-200 dark:text-slate-300">
                    {service.description}
                  </p>
                </div>

                <div className="relative z-10 mt-7">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-sm border border-slate-200 px-4 py-2.5 text-xs font-bold tracking-wider text-slate-700 uppercase transition-colors duration-300 hover:bg-[#ff5e14] hover:text-white group-hover:border-[#ff5e14] group-hover:text-[#ff5e14] group-hover:hover:text-white dark:border-slate-700 dark:text-slate-200"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Desktop Right Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next services"
            className="absolute top-1/2 -right-4 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm border border-slate-200 bg-white text-[#ff5e14] shadow-md transition-colors hover:bg-[#ff5e14] hover:text-white xl:-right-14 xl:flex dark:border-slate-700 dark:bg-[#1b222c]"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Bottom Controls (Visible on all breakpoints + Mobile Arrows) */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous services"
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#ff5e14] hover:bg-[#ff5e14] hover:text-white xl:hidden dark:border-slate-700 dark:bg-[#1b222c] dark:text-slate-200"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Services pages">
            {SERVICES.map((svc, idx) => (
              <button
                key={svc.id}
                type="button"
                role="tab"
                aria-selected={idx === startIndex}
                aria-label={`Show services starting at ${svc.title}`}
                onClick={() => setStartIndex(idx)}
                className={`h-2 rounded-full transition-all duration-200 ${
                  idx === startIndex
                    ? 'w-7 bg-[#ff5e14]'
                    : 'w-2 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next services"
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#ff5e14] hover:bg-[#ff5e14] hover:text-white xl:hidden dark:border-slate-700 dark:bg-[#1b222c] dark:text-slate-200"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
