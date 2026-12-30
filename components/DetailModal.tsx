'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { ArrowRight, Calendar, CheckCircle2, MapPin, Ruler, X } from 'lucide-react';
import { siteImages } from '@/lib/assets';
import type { BlogPost, ProjectItem, ServiceItem } from '@/lib/site-data';

export type ActiveModal =
  | { type: 'service'; data: ServiceItem }
  | { type: 'project'; data: ProjectItem }
  | { type: 'blog'; data: BlogPost }
  | { type: 'walkthrough' }
  | { type: 'legal'; data: 'privacy' | 'terms' }
  | null;

interface DetailModalProps {
  modal: ActiveModal;
  onClose: () => void;
  onRequestQuoteForService: (serviceTitle: string) => void;
}

export default function DetailModal({
  modal,
  onClose,
  onRequestQuoteForService,
}: DetailModalProps) {
  useEffect(() => {
    if (!modal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modal, onClose]);

  if (!modal) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-slate-700 dark:bg-[#161b22]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-sm border border-slate-200 text-slate-600 transition-colors hover:border-[#ff5e14] hover:bg-[#ff5e14] hover:text-white dark:border-slate-700 dark:text-slate-300"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {modal.type === 'service' && (
          <div>
            <p className="text-xs font-bold tracking-widest text-[#ff5e14] uppercase">
              Service {modal.data.number}
            </p>
            <h3 className="mt-1 font-display text-2xl font-extrabold text-slate-900 dark:text-white">
              {modal.data.title}
            </h3>
            <div className="relative mt-5 h-52 w-full overflow-hidden rounded-sm">
              <Image
                src={modal.data.hoverImage}
                alt={modal.data.title}
                fill
                sizes="(max-width: 672px) 100vw, 608px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
            <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {modal.data.details}
            </p>
            <ul className="mt-4 space-y-2">
              {modal.data.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#ff5e14]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => onRequestQuoteForService(modal.data.title)}
                className="inline-flex items-center gap-2 rounded-sm bg-[#ff5e14] px-5 py-3 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#e04e0b]"
              >
                <span>Request Quote for This Service</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {modal.type === 'project' && (
          <div>
            <p className="text-xs font-bold tracking-widest text-[#ff5e14] uppercase">
              {modal.data.category}
            </p>
            <h3 className="mt-1 font-display text-2xl font-extrabold text-slate-900 dark:text-white">
              {modal.data.title}
            </h3>
            <div className="relative mt-5 h-64 w-full overflow-hidden rounded-sm sm:h-72">
              <Image
                src={modal.data.image}
                alt={modal.data.title}
                fill
                sizes="(max-width: 672px) 100vw, 608px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
            <div className="mt-5 flex flex-wrap gap-4 border-y border-slate-200 py-3 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#ff5e14]" aria-hidden="true" />
                {modal.data.location}
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Ruler className="h-3.5 w-3.5 text-[#ff5e14]" aria-hidden="true" />
                {modal.data.area}
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Calendar className="h-3.5 w-3.5 text-[#ff5e14]" aria-hidden="true" />
                Completed {modal.data.year}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {modal.data.summary}
            </p>
          </div>
        )}

        {modal.type === 'blog' && (
          <div>
            <p className="text-xs font-bold tracking-widest text-[#ff5e14] uppercase">
              {modal.data.category} · {modal.data.day} {modal.data.monthYear}
            </p>
            <h3 className="mt-1 font-display text-2xl font-extrabold text-slate-900 dark:text-white">
              {modal.data.title}
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              By {modal.data.author}
            </p>
            <div className="relative mt-4 h-56 w-full overflow-hidden rounded-sm">
              <Image
                src={modal.data.image}
                alt={modal.data.title}
                fill
                sizes="(max-width: 672px) 100vw, 608px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
            <div className="mt-5 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {modal.data.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        )}

        {modal.type === 'walkthrough' && (
          <div>
            <p className="text-xs font-bold tracking-widest text-[#ff5e14] uppercase">
              Consultation Overview
            </p>
            <h3 className="mt-1 font-display text-2xl font-extrabold text-slate-900 dark:text-white">
              How Krona Plans &amp; Delivers Your Build
            </h3>
            <div className="relative mt-5 h-56 w-full overflow-hidden rounded-sm">
              <Image
                src={siteImages.heroLuxuryResidence}
                alt="Architectural project consultation showcase"
                fill
                sizes="(max-width: 672px) 100vw, 608px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-sm border border-slate-200 p-3 dark:border-slate-700">
                <p className="font-display text-sm font-bold text-[#ff5e14]">
                  01. Feasibility
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  Zoning review, geotechnical study, and early budget range.
                </p>
              </div>
              <div className="rounded-sm border border-slate-200 p-3 dark:border-slate-700">
                <p className="font-display text-sm font-bold text-[#ff5e14]">
                  02. BIM &amp; Permits
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  3D structural coordination and municipal permit sign-off.
                </p>
              </div>
              <div className="rounded-sm border border-slate-200 p-3 dark:border-slate-700">
                <p className="font-display text-sm font-bold text-[#ff5e14]">
                  03. Turnkey Build
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  Weekly field milestones, safety audits, and final handover.
                </p>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-sm bg-[#ff5e14] px-5 py-3 text-xs font-bold tracking-wider text-white uppercase hover:bg-[#e04e0b]"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        {modal.type === 'legal' && (
          <div>
            <p className="text-xs font-bold tracking-widest text-[#ff5e14] uppercase">
              Legal Information
            </p>
            <h3 className="mt-1 font-display text-2xl font-extrabold text-slate-900 dark:text-white">
              {modal.data === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {modal.data === 'privacy'
                ? 'Krona Construction & Real Estate collects contact details submitted via our quote and newsletter forms solely to respond to project inquiries, prepare preliminary estimates, and share requested engineering updates.'
                : 'All architectural estimates, preliminary timelines, and structural specifications displayed on this website are subject to site inspection, geotechnical testing, and signed construction contracts.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
