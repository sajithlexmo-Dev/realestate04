'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import SiteHeader from '@/components/SiteHeader';
import HeroCarousel from '@/components/HeroCarousel';
import AboutSection from '@/components/AboutSection';
import ServicesCarousel from '@/components/ServicesCarousel';
import ConsultationBanner from '@/components/ConsultationBanner';
import TeamCarousel from '@/components/TeamCarousel';
import ProjectsCarousel from '@/components/ProjectsCarousel';
import StatsShowcase from '@/components/StatsShowcase';
import TestimonialsCarousel from '@/components/TestimonialsCarousel';
import QuoteNewsletterSection from '@/components/QuoteNewsletterSection';
import BlogPartnersFooter from '@/components/BlogPartnersFooter';
import DetailModal, { type ActiveModal } from '@/components/DetailModal';
import { NAV_ITEMS, SERVICES } from '@/lib/site-data';

const THEME_STORAGE_KEY = 'krona-theme';
const THEME_EVENT = 'krona-theme-change';

function subscribeTheme(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getThemeSnapshot(): boolean {
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (saved) return saved === 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function getThemeServerSnapshot(): boolean {
  return false;
}

export default function OnePageLanding() {
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );
  const [activeSection, setActiveSection] = useState('home');
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);

  // Sync DOM <html> .dark class with current theme
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const handleToggleTheme = () => {
    const next = !isDark;
    window.localStorage.setItem(THEME_STORAGE_KEY, next ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', next);
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  // Track visible section for active nav underline
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleRequestQuoteForService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    setActiveModal(null);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors duration-200 dark:bg-[#0d1117] dark:text-slate-100">
      <SiteHeader
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        activeSection={activeSection}
      />

      <main>
        <HeroCarousel />
        <AboutSection />
        <ServicesCarousel
          onSelectService={(svc) => setActiveModal({ type: 'service', data: svc })}
        />
        <ConsultationBanner
          onOpenWalkthrough={() => setActiveModal({ type: 'walkthrough' })}
        />
        <TeamCarousel />
        <ProjectsCarousel
          onSelectProject={(proj) => setActiveModal({ type: 'project', data: proj })}
        />
        <StatsShowcase />
        <TestimonialsCarousel />
        <QuoteNewsletterSection
          selectedService={selectedService}
          onChangeService={setSelectedService}
        />
      </main>

      <BlogPartnersFooter
        onSelectBlog={(post) => setActiveModal({ type: 'blog', data: post })}
        onSelectProject={(proj) => setActiveModal({ type: 'project', data: proj })}
        onOpenLegal={(type) => setActiveModal({ type: 'legal', data: type })}
      />

      <DetailModal
        modal={activeModal}
        onClose={() => setActiveModal(null)}
        onRequestQuoteForService={handleRequestQuoteForService}
      />
    </div>
  );
}
