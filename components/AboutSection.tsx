'use client';

import Image from 'next/image';
import { Building2, HardHat, Home, ShieldCheck } from 'lucide-react';
import { siteImages } from '@/lib/assets';
import { ABOUT_FEATURES, type AboutFeature } from '@/lib/site-data';

function FeatureIcon({ name, className }: { name: AboutFeature['iconName']; className?: string }) {
  switch (name) {
    case 'Building2':
      return <Building2 className={className} aria-hidden="true" />;
    case 'Home':
      return <Home className={className} aria-hidden="true" />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'HardHat':
      return <HardHat className={className} aria-hidden="true" />;
  }
}

export default function AboutSection() {
  return (
    <section
      id="about"
      className="bg-white py-20 transition-colors duration-200 lg:py-24 dark:bg-[#0d1117]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16">
        {/* Left Circular Showcase with SINCE 1998 */}
        <div className="flex justify-center lg:col-span-5">
          <div className="relative flex h-[320px] w-[320px] items-center justify-center sm:h-[400px] sm:w-[400px]">
            {/* Outer Architectural Arc */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full border-2 border-slate-200 dark:border-slate-800"
            />
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-full border-t-4 border-r-4 border-[#ff5e14] border-b-transparent border-l-transparent"
            />

            {/* Circular Photo */}
            <div className="relative h-[286px] w-[286px] overflow-hidden rounded-full shadow-xl sm:h-[360px] sm:w-[360px]">
              <Image
                src={siteImages.aboutSiteEngineers}
                alt="Civil engineers reviewing architectural blueprints on site"
                fill
                sizes="(max-width: 640px) 286px, 360px"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
            </div>

            {/* SINCE 1998 Badge */}
            <div className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-baseline gap-2 rounded-sm border border-slate-200 bg-white px-5 py-2.5 shadow-lg dark:border-slate-700 dark:bg-[#161b22]">
              <span className="text-xs font-bold tracking-widest text-slate-500 uppercase dark:text-slate-400">
                Since
              </span>
              <span className="font-display text-3xl font-extrabold tabular-nums text-[#ff5e14]">
                1998
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Copy + 2x2 Flip-Icon Feature Cards */}
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-0.5 w-6 bg-[#ff5e14]" />
            <span className="text-sm font-bold tracking-wide text-[#ff5e14]">
              About Us
            </span>
          </div>

          <h2
            className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white"
            style={{ textWrap: 'balance' }}
          >
            Leading Way In Real Estate Building &amp; Civil Constructions!
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            For over two decades, Krona has delivered high-integrity structural builds,
            custom residences, and commercial developments. Our licensed engineers and site
            superintendents manage every milestone with precision scheduling and zero
            compromise on safety.
          </p>

          {/* 2x2 Feature Cards with 3D Flip-Type Rotating Icon on Hover */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {ABOUT_FEATURES.map((feature) => (
              <div
                key={feature.id}
                className="group flex items-start gap-4 rounded-sm border border-slate-200 bg-slate-50/70 p-4 transition-colors duration-200 hover:border-[#ff5e14]/50 hover:bg-white dark:border-slate-800 dark:bg-[#161b22] dark:hover:border-[#ff5e14]/60 dark:hover:bg-[#1b222c]"
              >
                {/* 3D Rotating Flip Icon Container */}
                <div className="perspective-1000 h-12 w-12 shrink-0">
                  <div className="preserve-3d group-hover-flip-y relative h-full w-full transition-transform duration-500 ease-out">
                    {/* Front Face */}
                    <div className="backface-hidden absolute inset-0 flex items-center justify-center rounded-sm bg-[#ff5e14]/12 text-[#ff5e14]">
                      <FeatureIcon name={feature.iconName} className="h-6 w-6" />
                    </div>
                    {/* Flipped Back Face */}
                    <div className="backface-hidden rotate-y-180 absolute inset-0 flex items-center justify-center rounded-sm bg-[#ff5e14] text-white shadow-sm">
                      <FeatureIcon name={feature.iconName} className="h-6 w-6" />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-sm leading-snug text-slate-600 dark:text-slate-400">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
