'use client';

import Image from 'next/image';
import { ArrowRight, Play } from 'lucide-react';
import { siteImages } from '@/lib/assets';

interface ConsultationBannerProps {
  onOpenWalkthrough: () => void;
}

export default function ConsultationBanner({
  onOpenWalkthrough,
}: ConsultationBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#12161d] py-20 text-white lg:py-24">
      <Image
        src={siteImages.heroSkylineCranes}
        alt=""
        fill
        sizes="100vw"
        referrerPolicy="no-referrer"
        className="object-cover object-center opacity-35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0d1117]/95 via-[#0d1117]/80 to-[#0d1117]/75"
      />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 px-4 sm:px-6 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-0.5 w-6 bg-[#ff5e14]" />
            <span className="text-sm font-bold tracking-wide text-[#ff5e14]">
              Get Consultation
            </span>
          </div>

          <h2
            className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            You Need Real Estate Consultation For Make Your Dream House
          </h2>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="#project"
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-sm bg-[#ff5e14] px-6 py-3.5 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#e04e0b]"
            >
              <span>View All Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Interactive Walkthrough Play Button */}
        <div className="flex items-center gap-4 self-start md:self-center">
          <button
            type="button"
            onClick={onOpenWalkthrough}
            aria-label="Open architectural consultation overview"
            className="group relative flex h-20 w-20 items-center justify-center rounded-full bg-[#ff5e14]/20 transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff5e14]"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#ff5e14] text-white shadow-lg transition-colors group-hover:bg-[#e04e0b]">
              <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
            </span>
          </button>
          <span className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
            Project Briefing
          </span>
        </div>
      </div>
    </section>
  );
}
