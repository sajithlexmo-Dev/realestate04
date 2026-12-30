'use client';

import Image from 'next/image';
import {
  ArrowRight,
  Building2,
  Facebook,
  Linkedin,
  Mail,
  Twitter,
  User,
} from 'lucide-react';
import { BLOG_POSTS, PARTNER_NAMES, PROJECTS, type BlogPost, type ProjectItem } from '@/lib/site-data';

interface BlogPartnersFooterProps {
  onSelectBlog: (post: BlogPost) => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export default function BlogPartnersFooter({
  onSelectBlog,
  onSelectProject,
  onOpenLegal,
}: BlogPartnersFooterProps) {
  const [featuredPost, ...secondaryPosts] = BLOG_POSTS;
  const galleryThumbs = PROJECTS.slice(0, 4);

  return (
    <>
      {/* Our Blog Section */}
      <section
        id="blog"
        className="bg-white py-20 transition-colors duration-200 lg:py-24 dark:bg-[#0d1117]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <div className="flex items-center justify-center gap-2.5">
              <span aria-hidden="true" className="h-0.5 w-6 bg-[#ff5e14]" />
              <span className="text-sm font-bold tracking-wide text-[#ff5e14]">
                Our Blog
              </span>
              <span aria-hidden="true" className="h-0.5 w-6 bg-[#ff5e14]" />
            </div>
            <h2
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              Our Latest News &amp; Blog
            </h2>
          </div>

          {/* Editorial Asymmetric Layout (matches reference screenshot) */}
          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-12">
            {/* Featured Left Post */}
            <article className="group flex flex-col overflow-hidden rounded-sm border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md lg:col-span-6 dark:border-slate-800 dark:bg-[#161b22]">
              <div className="relative h-64 overflow-hidden sm:h-72">
                <Image
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 rounded-sm bg-[#ff5e14] px-3 py-1.5 text-center text-white shadow-md">
                  <p className="font-display text-lg font-extrabold leading-none tabular-nums">
                    {featuredPost.day}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium">{featuredPost.monthYear}</p>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-[#ff5e14]" aria-hidden="true" />
                      {featuredPost.author}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredPost.category}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold leading-snug text-slate-900 dark:text-white">
                    {featuredPost.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {featuredPost.excerpt}
                  </p>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => onSelectBlog(featuredPost)}
                    className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#ff5e14] uppercase transition-colors hover:text-[#e04e0b]"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>

            {/* Right Column Stacked Posts */}
            <div className="flex flex-col gap-6 lg:col-span-6">
              {secondaryPosts.map((post) => (
                <article
                  key={post.id}
                  className="group grid flex-1 grid-cols-1 overflow-hidden rounded-sm border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md sm:grid-cols-12 dark:border-slate-800 dark:bg-[#161b22]"
                >
                  <div className="relative min-h-[200px] overflow-hidden sm:col-span-5">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 220px"
                      referrerPolicy="no-referrer"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 rounded-sm bg-[#ff5e14] px-2.5 py-1 text-center text-white shadow-md">
                      <p className="font-display text-base font-extrabold leading-none tabular-nums">
                        {post.day}
                      </p>
                      <p className="mt-0.5 text-[10px] font-medium">{post.monthYear}</p>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between p-5 sm:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span>{post.author}</span>
                        <span aria-hidden="true">·</span>
                        <span>{post.category}</span>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-bold leading-snug text-slate-900 dark:text-white">
                        {post.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() => onSelectBlog(post)}
                        className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#ff5e14] uppercase transition-colors hover:text-[#e04e0b]"
                      >
                        <span>Read More</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partner Logos Band */}
      <section className="border-t border-slate-800 bg-[#14181f] py-10 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:grid-cols-3 sm:px-6 lg:grid-cols-6">
          {PARTNER_NAMES.map((partner) => (
            <div
              key={partner.id}
              className="flex items-center justify-center gap-2.5 rounded-sm border border-white/10 bg-white/[0.02] px-4 py-3 text-center transition-colors hover:border-[#ff5e14]/40"
            >
              <Building2 className="h-4 w-4 shrink-0 text-[#ff5e14]" aria-hidden="true" />
              <div className="text-left">
                <p className="font-display text-sm font-bold tracking-wide text-white">
                  {partner.name}
                </p>
                <p className="text-[11px] text-slate-400">{partner.tagline}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Dark Footer */}
      <footer className="border-t border-slate-800 bg-[#0f1319] text-slate-300">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-sm bg-[#ff5e14] text-white">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-display text-xl font-extrabold tracking-tight text-white">
                KRONA
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Delivering structurally sound commercial hubs, turnkey residential
              estates, and precision civil contracting since 1998.
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              <a
                href="#contact"
                aria-label="Contact Krona via Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-sm bg-white/5 text-slate-300 transition-colors hover:bg-[#ff5e14] hover:text-white"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="Contact Krona via Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-sm bg-white/5 text-slate-300 transition-colors hover:bg-[#ff5e14] hover:text-white"
              >
                <Twitter className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="Contact Krona via LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-sm bg-white/5 text-slate-300 transition-colors hover:bg-[#ff5e14] hover:text-white"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="mailto:info@kronabuild.com"
                aria-label="Email Krona"
                className="flex h-9 w-9 items-center justify-center rounded-sm bg-white/5 text-slate-300 transition-colors hover:bg-[#ff5e14] hover:text-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Sections */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-white">About Us</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#about" className="transition-colors hover:text-[#ff5e14]">
                  Company Profile
                </a>
              </li>
              <li>
                <a href="#service" className="transition-colors hover:text-[#ff5e14]">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#project" className="transition-colors hover:text-[#ff5e14]">
                  Completed Works
                </a>
              </li>
              <li>
                <a href="#blog" className="transition-colors hover:text-[#ff5e14]">
                  News &amp; Insights
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-[#ff5e14]">
                  Request Quote
                </a>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-bold text-white">Core Disciplines</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#service" className="transition-colors hover:text-[#ff5e14]">
                  Building Construction
                </a>
              </li>
              <li>
                <a href="#service" className="transition-colors hover:text-[#ff5e14]">
                  Interior Designing
                </a>
              </li>
              <li>
                <a href="#service" className="transition-colors hover:text-[#ff5e14]">
                  General Contracting
                </a>
              </li>
              <li>
                <a href="#team" className="transition-colors hover:text-[#ff5e14]">
                  Leadership Team
                </a>
              </li>
            </ul>
          </div>

          {/* Our Gallery Grid */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-bold text-white">Our Gallery</h3>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {galleryThumbs.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => onSelectProject(proj)}
                  aria-label={`Open gallery photo for ${proj.title}`}
                  className="group relative h-18 overflow-hidden rounded-sm border border-white/10"
                >
                  <Image
                    src={proj.image}
                    alt={proj.title}
                    fill
                    sizes="140px"
                    referrerPolicy="no-referrer"
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="border-t border-white/10 bg-[#0b0e13]">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-slate-400 sm:flex-row sm:px-6">
            <p>
              Copyright &copy; 2026 <span className="text-[#ff5e14]">Krona</span>. All
              Rights Reserved.
            </p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="transition-colors hover:text-white"
              >
                Privacy Policy
              </button>
              <span aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="transition-colors hover:text-white"
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
