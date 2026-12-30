'use client';

import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Clock,
  Mail,
  Menu,
  Moon,
  Phone,
  Sun,
  X,
} from 'lucide-react';
import { NAV_ITEMS } from '@/lib/site-data';

interface SiteHeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  activeSection: string;
}

export default function SiteHeader({
  isDark,
  onToggleTheme,
  activeSection,
}: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Info Utility Strip (Desktop Only, Non-Sticky) */}
      <div className="hidden border-b border-slate-800 bg-[#14181f] text-xs text-slate-300 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2.5">
          <div className="flex items-center gap-6">
            <a
              href="tel:+1256214203215"
              className="flex items-center gap-2 transition-colors hover:text-[#ff5e14]"
            >
              <Phone className="h-3.5 w-3.5 text-[#ff5e14]" aria-hidden="true" />
              <span className="tabular-nums">256 214 203 215</span>
            </a>
            <a
              href="mailto:info@kronabuild.com"
              className="flex items-center gap-2 transition-colors hover:text-[#ff5e14]"
            >
              <Mail className="h-3.5 w-3.5 text-[#ff5e14]" aria-hidden="true" />
              <span>info@kronabuild.com</span>
            </a>
            <span className="flex items-center gap-2 text-slate-400">
              <Clock className="h-3.5 w-3.5 text-[#ff5e14]" aria-hidden="true" />
              <span>Mon–Sat: 8:00–18:00</span>
            </span>
          </div>
          <p className="text-slate-400">
            Welcome to Krona Construction &amp; Real Estate
          </p>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md transition-colors duration-200 dark:border-slate-800 dark:bg-[#0d1117]/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
          {/* Zone 1: Site Icon + Demo Brand Wordmark */}
          <a
            href="#home"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5e14]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-sm bg-[#ff5e14] text-white shadow-sm">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-display text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              KRONA
            </span>
          </a>

          {/* Zone 2: Primary Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 md:flex lg:gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative whitespace-nowrap shrink-0 py-1 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-[#ff5e14]'
                      : 'text-slate-700 hover:text-[#ff5e14] dark:text-slate-200 dark:hover:text-[#ff5e14]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#ff5e14]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Dark Mode Toggle + Primary Action */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-[#ff5e14] hover:text-[#ff5e14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5e14] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-[#ff5e14] dark:hover:text-[#ff5e14]"
            >
              {isDark ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <a
              href="#contact"
              className="hidden items-center gap-2 whitespace-nowrap shrink-0 rounded-sm bg-[#ff5e14] px-4 py-2.5 text-xs font-bold tracking-wide text-white uppercase transition-colors hover:bg-[#e04e0b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5e14] sm:inline-flex"
            >
              <span>Get a Quote</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-slate-200 text-slate-700 transition-colors hover:border-[#ff5e14] hover:text-[#ff5e14] md:hidden dark:border-slate-700 dark:text-slate-200"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-[#0d1117]">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleNavClick}
                  className={`rounded-sm px-3 py-2.5 text-sm font-semibold transition-colors ${
                    activeSection === item.id
                      ? 'bg-[#ff5e14]/10 text-[#ff5e14]'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={handleNavClick}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-sm bg-[#ff5e14] px-4 py-3 text-xs font-bold tracking-wide text-white uppercase"
              >
                <span>Get a Quote</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
