'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Compass,
  HardHat,
  Mail,
  Plus,
  Ruler,
  X,
} from 'lucide-react';
import { siteImages } from '@/lib/assets';
import { getVisibleSlice, nextSlideIndex, prevSlideIndex } from '@/lib/carousel';
import { TEAM_MEMBERS, type TeamMember } from '@/lib/site-data';

function RoleBadgeIcon({ variant }: { variant: TeamMember['avatarVariant'] }) {
  switch (variant) {
    case 'manager':
      return <HardHat className="h-6 w-6 text-[#ff5e14]" aria-hidden="true" />;
    case 'founder':
      return <Award className="h-6 w-6 text-[#ff5e14]" aria-hidden="true" />;
    case 'architect':
      return <Compass className="h-6 w-6 text-[#ff5e14]" aria-hidden="true" />;
    case 'engineer':
      return <Ruler className="h-6 w-6 text-[#ff5e14]" aria-hidden="true" />;
    case 'structural':
      return <Building2 className="h-6 w-6 text-[#ff5e14]" aria-hidden="true" />;
    case 'director':
      return <Briefcase className="h-6 w-6 text-[#ff5e14]" aria-hidden="true" />;
  }
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

export default function TeamCarousel() {
  const [startIndex, setStartIndex] = useState(0);
  const [expandedMemberId, setExpandedMemberId] = useState<string | null>(null);

  const visibleTeam = getVisibleSlice(TEAM_MEMBERS, startIndex, 4);

  const handlePrev = () => {
    setStartIndex((prev) => prevSlideIndex(prev, TEAM_MEMBERS.length));
  };

  const handleNext = () => {
    setStartIndex((prev) => nextSlideIndex(prev, TEAM_MEMBERS.length));
  };

  const toggleExpand = (id: string) => {
    setExpandedMemberId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="team"
      className="bg-white py-20 transition-colors duration-200 lg:py-24 dark:bg-[#0d1117]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Heading + Carousel Controls */}
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row sm:items-end">
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center gap-2.5 sm:justify-start">
              <span aria-hidden="true" className="h-0.5 w-6 bg-[#ff5e14]" />
              <span className="text-sm font-bold tracking-wide text-[#ff5e14]">
                Team Members
              </span>
            </div>
            <h2
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              Our Professional Team
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous team members"
              className="flex h-11 w-11 items-center justify-center rounded-sm border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#ff5e14] hover:bg-[#ff5e14] hover:text-white dark:border-slate-700 dark:bg-[#161b22] dark:text-slate-200"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next team members"
              className="flex h-11 w-11 items-center justify-center rounded-sm border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#ff5e14] hover:bg-[#ff5e14] hover:text-white dark:border-slate-700 dark:bg-[#161b22] dark:text-slate-200"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 4-Card Team Carousel Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleTeam.map((member) => {
            const isExpanded = expandedMemberId === member.id;
            return (
              <article
                key={member.id}
                className="group relative overflow-hidden rounded-sm border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-[#161b22]"
              >
                {/* Portrait Showcase Area */}
                <div className="relative h-64 overflow-hidden bg-slate-900">
                  <Image
                    src={
                      member.avatarVariant === 'founder'
                        ? siteImages.architectExpertPortrait
                        : member.avatarVariant === 'engineer'
                          ? siteImages.aboutSiteEngineers
                          : siteImages.projectGlassTower
                    }
                    alt={`${member.name}, ${member.role}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    referrerPolicy="no-referrer"
                    className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
                      member.avatarVariant === 'founder'
                        ? 'object-top opacity-95'
                        : 'object-center opacity-25 grayscale'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 ${
                      member.avatarVariant === 'founder'
                        ? 'bg-gradient-to-t from-slate-950/75 via-transparent to-transparent'
                        : 'bg-gradient-to-b from-slate-800/80 via-slate-900/85 to-slate-950/95'
                    }`}
                  />

                  {member.avatarVariant !== 'founder' && (
                    <div className="relative z-10 flex h-full flex-col items-center justify-center p-6 text-center">
                      <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#ff5e14]/70 bg-white/10 backdrop-blur-sm">
                        <span className="font-display text-2xl font-extrabold tracking-tight text-white">
                          {getInitials(member.name)}
                        </span>
                      </div>
                      <div className="mt-4 flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-300">
                        <RoleBadgeIcon variant={member.avatarVariant} />
                        <span>{member.experience}</span>
                      </div>
                    </div>
                  )}

                  {/* Expanded Bio Overlay on + Toggle */}
                  {isExpanded && (
                    <div className="absolute inset-0 z-20 flex flex-col justify-between bg-[#141922]/95 p-5 text-white">
                      <div>
                        <p className="text-xs font-bold tracking-wide text-[#ff5e14] uppercase">
                          {member.experience}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-slate-200">
                          {member.bio}
                        </p>
                      </div>
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-2 text-xs font-bold text-[#ff5e14] hover:underline"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Schedule with {member.name.split(' ')[0]}</span>
                      </a>
                    </div>
                  )}
                </div>

                {/* Bottom Info Strip */}
                <div className="flex items-center justify-between gap-3 bg-white px-5 py-4 dark:bg-[#161b22]">
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-lg font-bold text-slate-900 dark:text-white">
                      {member.name}
                    </h3>
                    <p className="truncate text-xs font-semibold text-[#ff5e14]">
                      {member.role}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleExpand(member.id)}
                    aria-expanded={isExpanded}
                    aria-label={
                      isExpanded
                        ? `Close bio for ${member.name}`
                        : `View bio for ${member.name}`
                    }
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#ff5e14] text-white transition-colors hover:bg-[#e04e0b]"
                  >
                    {isExpanded ? (
                      <X className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Slide Indicators */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {TEAM_MEMBERS.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              aria-label={`Jump to team member ${m.name}`}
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
