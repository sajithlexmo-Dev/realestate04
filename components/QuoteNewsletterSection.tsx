'use client';

import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MailOpen,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { SERVICES } from '@/lib/site-data';
import {
  isQuoteFormValid,
  validateEmail,
  validateQuoteForm,
  type QuoteFormErrors,
  type QuoteFormValues,
} from '@/lib/validation';

interface QuoteNewsletterSectionProps {
  selectedService: string;
  onChangeService: (service: string) => void;
}

export default function QuoteNewsletterSection({
  selectedService,
  onChangeService,
}: QuoteNewsletterSectionProps) {
  const [formValues, setFormValues] = useState<Omit<QuoteFormValues, 'service'>>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [formErrors, setFormErrors] = useState<QuoteFormErrors>({});
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleFieldChange = (
    field: keyof Omit<QuoteFormValues, 'service'>,
    value: string
  ) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (quoteSubmitted) {
      setQuoteSubmitted(false);
    }
  };

  const handleQuoteSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errors = validateQuoteForm({ ...formValues, service: selectedService });
    setFormErrors(errors);

    if (!isQuoteFormValid(errors)) {
      return;
    }

    setQuoteSubmitted(true);
    setFormValues({
      name: '',
      email: '',
      phone: '',
      message: '',
    });
  };

  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const error = validateEmail(newsletterEmail);
    setNewsletterError(error);
    if (error) return;

    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <section
      id="contact"
      className="bg-[#f4f5f7] py-20 transition-colors duration-200 lg:py-24 dark:bg-[#11161e]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="h-0.5 w-6 bg-[#ff5e14]" />
            <span className="text-sm font-bold tracking-wide text-[#ff5e14]">
              Make A Quote
            </span>
          </div>
          <h2
            className="mt-2 font-display text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl dark:text-white"
            style={{ textWrap: 'balance' }}
          >
            12+ Years Of Real Estate Planning &amp; Design.
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Share your site parameters and project scope below, or subscribe to our
            engineering dispatch for quarterly cost indices and project updates.
          </p>
        </div>

        {/* Aligned Contact Form + Newsletter SUBSCRIBE NOW! Unit */}
        <div className="mt-10 grid grid-cols-1 items-stretch overflow-hidden rounded-sm border border-slate-200 bg-white shadow-lg lg:grid-cols-12 dark:border-slate-800 dark:bg-[#161b22]">
          {/* Contact Quote Form (Left / Main) */}
          <div className="p-6 sm:p-10 lg:col-span-7">
            <form onSubmit={handleQuoteSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label htmlFor="quote-name" className="sr-only">
                    Your Name
                  </label>
                  <div className="relative">
                    <input
                      id="quote-name"
                      type="text"
                      placeholder="Your Name*"
                      value={formValues.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      className="w-full rounded-sm border border-slate-200 bg-[#f8f9fb] py-3.5 pr-10 pl-4 text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#ff5e14] focus:outline-none dark:border-slate-700 dark:bg-[#1b222c] dark:text-white dark:placeholder:text-slate-400"
                    />
                    <User
                      className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                  </div>
                  {formErrors.name && (
                    <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                      {formErrors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="quote-email" className="sr-only">
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      id="quote-email"
                      type="email"
                      placeholder="Email Address*"
                      value={formValues.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      className="w-full rounded-sm border border-slate-200 bg-[#f8f9fb] py-3.5 pr-10 pl-4 text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#ff5e14] focus:outline-none dark:border-slate-700 dark:bg-[#1b222c] dark:text-white dark:placeholder:text-slate-400"
                    />
                    <Mail
                      className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                  </div>
                  {formErrors.email && (
                    <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                      {formErrors.email}
                    </p>
                  )}
                </div>

                {/* Service Type */}
                <div>
                  <label htmlFor="quote-service" className="sr-only">
                    Select Service
                  </label>
                  <select
                    id="quote-service"
                    value={selectedService}
                    onChange={(e) => onChangeService(e.target.value)}
                    className="w-full rounded-sm border border-slate-200 bg-[#f8f9fb] px-4 py-3.5 text-sm text-slate-900 focus:border-[#ff5e14] focus:outline-none dark:border-slate-700 dark:bg-[#1b222c] dark:text-white"
                  >
                    {SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                  </select>
                  {formErrors.service && (
                    <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                      {formErrors.service}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="quote-phone" className="sr-only">
                    Phone Number
                  </label>
                  <div className="relative">
                    <input
                      id="quote-phone"
                      type="tel"
                      placeholder="Phone Number*"
                      value={formValues.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      className="w-full rounded-sm border border-slate-200 bg-[#f8f9fb] py-3.5 pr-10 pl-4 text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#ff5e14] focus:outline-none dark:border-slate-700 dark:bg-[#1b222c] dark:text-white dark:placeholder:text-slate-400"
                    />
                    <Phone
                      className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                  </div>
                  {formErrors.phone && (
                    <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                      {formErrors.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="quote-message" className="sr-only">
                  Write Your Message
                </label>
                <textarea
                  id="quote-message"
                  rows={4}
                  placeholder="Write Your Message*"
                  value={formValues.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  className="w-full resize-none rounded-sm border border-slate-200 bg-[#f8f9fb] p-4 text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#ff5e14] focus:outline-none dark:border-slate-700 dark:bg-[#1b222c] dark:text-white dark:placeholder:text-slate-400"
                />
                {formErrors.message && (
                  <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                    {formErrors.message}
                  </p>
                )}
              </div>

              {quoteSubmitted && (
                <div
                  role="status"
                  className="flex items-center gap-2.5 rounded-sm border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-700 dark:text-emerald-300"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Quote request received. Our estimating team will follow up within one
                    business day.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#ff5e14] px-6 py-4 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#e04e0b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5e14]"
              >
                <span>Send Message</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          {/* Aligned Newsletter SUBSCRIBE NOW ! Box (Right) */}
          <div className="flex flex-col justify-between bg-[#1a1f27] p-6 text-white sm:p-10 lg:col-span-5">
            <div>
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-[#ff5e14]/15 text-[#ff5e14]">
                  <MailOpen className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-widest text-[#ff5e14] uppercase">
                    Newsletter
                  </p>
                  <h3 className="font-display text-2xl font-extrabold tracking-tight text-white uppercase">
                    Subscribe Now !
                  </h3>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300">
                Please enter your e-mail and subscribe now* for seasonal build estimates,
                permitting briefs, and recent structural case studies.
              </p>

              <form onSubmit={handleNewsletterSubmit} noValidate className="mt-6">
                <label htmlFor="newsletter-email" className="sr-only">
                  Newsletter Email Address
                </label>
                <div className="flex items-stretch">
                  <input
                    id="newsletter-email"
                    type="email"
                    placeholder="Enter Your Email*"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (newsletterError) setNewsletterError(null);
                      if (newsletterSubscribed) setNewsletterSubscribed(false);
                    }}
                    className="min-w-0 flex-1 rounded-l-sm border border-white/10 bg-[#252b36] px-4 py-3.5 text-sm text-white placeholder:text-slate-400 focus:border-[#ff5e14] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="flex w-13 shrink-0 items-center justify-center rounded-r-sm bg-[#ff5e14] text-white transition-colors hover:bg-[#e04e0b]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {newsletterError && (
                  <p className="mt-2 text-xs font-medium text-red-400">
                    {newsletterError}
                  </p>
                )}

                {newsletterSubscribed && (
                  <p
                    role="status"
                    className="mt-2 flex items-center gap-1.5 text-xs font-medium text-emerald-400"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Subscribed! Thank you for joining our newsletter.</span>
                  </p>
                )}
              </form>
            </div>

            {/* Direct Phone Callout */}
            <div className="mt-8 flex items-center gap-4 rounded-sm border border-white/10 bg-[#12161c] p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-[#ff5e14] text-white">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">Call Us Anytime</p>
                <a
                  href="tel:+19524357106"
                  className="font-display text-xl font-extrabold tabular-nums text-white transition-colors hover:text-[#ff5e14]"
                >
                  +1 952 435 7106
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
