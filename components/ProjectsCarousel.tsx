'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { getVisibleSlice, nextSlideIndex, prevSlideIndex } from '@/lib/carousel';
import { PROJECTS, type ProjectItem } from '@/lib/site-data';

interface ProjectsCarouselProps {
  onSelectProject: (project: ProjectItem) => void;
}

export default function ProjectsCarousel({ onSelectProject }: ProjectsCarouselProps) {
  const [startIndex, setStartIndex] = useState(0);
  const visibleProjects = getVisibleSlice(PROJECTS, startIndex, 4);

  const handlePrev = () => {
    setStartIndex((prev) => prevSlideIndex(prev, PROJECTS.length));
  };

  const handleNext = () => {
    setStartIndex((prev) => nextSlideIndex(prev, PROJECTS.length));
  };

  return (
    <section
      id="project"
      className="bg-[#f5f6f8] py-20 transition-colors duration-200 lg:py-24 dark:bg-[#11161e]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Top Row: Heading + View All Gallery + Carousel Arrows */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-0.5 w-6 bg-[#ff5e14]" />
              <span className="text-sm font-bold tracking-wide text-[#ff5e14]">
                Latest Projects Gallery
              </span>
            </div>
            <h2
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              Our Latest Complete Work
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous project"
                className="flex h-11 w-11 items-center justify-center rounded-sm border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#ff5e14] hover:bg-[#ff5e14] hover:text-white dark:border-slate-700 dark:bg-[#1b222c] dark:text-slate-200"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next project"
                className="flex h-11 w-11 items-center justify-center rounded-sm border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#ff5e14] hover:bg-[#ff5e14] hover:text-white dark:border-slate-700 dark:bg-[#1b222c] dark:text-slate-200"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => onSelectProject(visibleProjects[0])}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-sm bg-[#ff5e14] px-5 py-3 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#e04e0b]"
            >
              <span>View All Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Project Gallery Carousel Grid (matches reference bottom-right frosted hover card) */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group relative h-80 overflow-hidden rounded-sm bg-slate-900 shadow-sm sm:h-96"
            >
              <Image
                src={project.image}
                alt={`${project.title} — ${project.category}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                referrerPolicy="no-referrer"
                className={`object-cover transition-transform duration-500 group-hover:scale-105 ${project.imageFocus}`}
              />

              {/* Subtle Hover Scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              {/* Bottom-Right Frosted Overlay Card on Hover / Focus */}
              <div className="absolute right-0 bottom-0 left-6 translate-y-3 bg-white/95 p-4 opacity-0 shadow-lg backdrop-blur-sm transition-all duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 dark:bg-[#161b22]/95">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-slate-500 dark:text-slate-400">
                      {project.category}
                    </p>
                    <h3 className="mt-0.5 truncate font-display text-lg font-bold text-slate-900 dark:text-white">
                      {project.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Inspect project ${project.title}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#ff5e14] text-white transition-colors hover:bg-[#e04e0b]"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Carousel Indicators */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {PROJECTS.map((proj, idx) => (
            <button
              key={proj.id}
              type="button"
              aria-label={`Start gallery at ${proj.title}`}
              onClick={() => setStartIndex(idx)}
              className={`h-2 rounded-full transition-all duration-200 ${
                idx === startIndex
                  ? 'w-7 bg-[#ff5e14]'
                  : 'w-2 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
