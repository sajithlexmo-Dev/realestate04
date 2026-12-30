'use client';

import Image from 'next/image';
import { Award, ClipboardCheck, Smile, Users } from 'lucide-react';
import { siteImages } from '@/lib/assets';
import { STATS, type StatItem } from '@/lib/site-data';

function StatIcon({ name }: { name: StatItem['iconName'] }) {
  const cls = 'h-7 w-7 text-[#ff5e14]';
  switch (name) {
    case 'ClipboardCheck':
      return <ClipboardCheck className={cls} aria-hidden="true" />;
    case 'Users':
      return <Users className={cls} aria-hidden="true" />;
    case 'Smile':
      return <Smile className={cls} aria-hidden="true" />;
    case 'Award':
      return <Award className={cls} aria-hidden="true" />;
  }
}

export default function StatsShowcase() {
  return (
    <section className="bg-white py-20 transition-colors duration-200 lg:py-24 dark:bg-[#0d1117]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-8 px-4 sm:px-6 lg:grid-cols-12">
        {/* Left 2x2 Metrics Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
          {STATS.map((stat) => (
            <div
              key={stat.id}
              className="flex items-center gap-5 rounded-sm border border-slate-200 bg-[#f8f9fb] p-6 transition-colors hover:border-[#ff5e14]/40 dark:border-slate-800 dark:bg-[#161b22]"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm bg-white shadow-sm dark:bg-[#1b222c]">
                <StatIcon name={stat.iconName} />
              </div>
              <div>
                <p className="font-display text-3xl font-extrabold tabular-nums text-slate-900 sm:text-4xl dark:text-white">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Orange-Framed Architect Showcase */}
        <div className="relative min-h-[320px] overflow-hidden rounded-sm bg-[#ff5e14] lg:col-span-5">
          <Image
            src={siteImages.architectExpertPortrait}
            alt="Senior construction architect at Krona"
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            referrerPolicy="no-referrer"
            className="object-cover object-top mix-blend-normal"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#ff5e14]/60 via-transparent to-transparent"
          />
          <div className="absolute right-4 bottom-4 left-4 rounded-sm bg-white/95 px-4 py-3 shadow-md backdrop-blur-sm dark:bg-[#161b22]/95">
            <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Licensed Civil &amp; Structural Engineering
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Bonded · Insured · ISO-Grade Quality Audits
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
