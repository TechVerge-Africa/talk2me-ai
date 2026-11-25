'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useAuth } from '@/features/auth/use-auth';

const NAV_LINKS = [
  { label: 'Platform', href: '#platform' },
  { label: 'Our Technology', href: '#technology' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'About', href: '#belief' },
];

export function MarketingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, loading } = useAuth();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-md focus:bg-[#2563EB] focus:text-white focus:text-xs focus:font-semibold focus:tracking-wide"
      >
        Skip to main content
      </a>

      <header
        className={`fixed top-0 inset-x-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-[#05080F]/95 backdrop-blur-md border-b border-white/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-18 lg:h-20 flex items-center justify-between gap-4 sm:gap-6">
          {/* Left: Official Talk2Me Logo */}
          <Link
            href="/"
            aria-label="Talk2Me Home"
            className="flex items-center shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
          >
            <Image
              src="/assets/logo-dark.png"
              alt="Talk2Me"
              width={148}
              height={38}
              priority
              className="h-7 sm:h-8 lg:h-9 w-auto object-contain"
            />
          </Link>

          {/* Center: Editorial Dot-Separated Links */}
          <nav aria-label="Primary" className="hidden lg:flex items-center">
            <ul className="flex items-center gap-3 text-[13px] font-medium tracking-[0.01em] text-[#CBD5E1]">
              {NAV_LINKS.map((item, idx) => (
                <React.Fragment key={item.label}>
                  {idx > 0 && (
                    <li aria-hidden="true" className="text-white/25 select-none">
                      ·
                    </li>
                  )}
                  <li>
                    <Link
                      href={item.href}
                      className="px-2 py-1.5 text-[#CBD5E1] hover:text-white transition-colors duration-200 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
                    >
                      {item.label}
                    </Link>
                  </li>
                </React.Fragment>
              ))}
            </ul>
          </nav>

          {/* Right: Sign in & Get started */}
          <div className="hidden lg:flex items-center gap-6 shrink-0">
            {!loading && user ? (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium text-white bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
              >
                <span>Dashboard</span>
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            ) : (
              <>
                <Link
                  href="/auth"
                  className="py-2 text-[13px] font-medium text-[#CBD5E1] hover:text-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
                >
                  Sign in
                </Link>
                <Link
                  href="/auth"
                  className="group inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium text-[#05080F] bg-[#F8FAFC] hover:bg-white rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
                >
                  <span>Get started</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Trigger (44x44px accessible touch target) */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="talk2me-mobile-drawer"
            className="lg:hidden inline-flex items-center justify-center size-11 rounded-full text-[#F8FAFC] hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
          >
            <Menu aria-hidden="true" className="size-5" />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              id="talk2me-mobile-drawer"
              key="mobile-sheet"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={prefersReducedMotion ? { opacity: 1 } : { x: '100%' }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-0 top-0 bottom-0 z-50 w-[85vw] max-w-sm bg-[#05080F] border-l border-white/10 flex flex-col justify-between p-6 lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center"
                  >
                    <Image
                      src="/assets/logo-dark.png"
                      alt="Talk2Me"
                      width={136}
                      height={34}
                      className="h-8 w-auto object-contain"
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex items-center justify-center size-11 rounded-full text-[#CBD5E1] hover:text-white hover:bg-white/10 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
                  >
                    <X aria-hidden="true" className="size-5" />
                  </button>
                </div>

                <nav aria-label="Mobile Primary" className="mt-8">
                  <ul className="space-y-1">
                    {NAV_LINKS.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center justify-between py-3.5 text-lg font-heading font-medium text-[#E2E8F0] hover:text-white border-b border-white/[0.06] transition-colors"
                        >
                          <span>{item.label}</span>
                          <ArrowRight aria-hidden="true" className="size-4 text-white/35" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              <div className="pt-6 border-t border-white/10 space-y-3">
                {!loading && user ? (
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 w-full min-h-12 rounded-full bg-[#F8FAFC] text-[#05080F] text-sm font-semibold"
                  >
                    <span>Dashboard</span>
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                ) : (
                  <>
                    <Link
                      href="/auth"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-center gap-2 w-full min-h-12 rounded-full bg-[#F8FAFC] text-[#05080F] text-sm font-semibold"
                    >
                      <span>Get started</span>
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                    <Link
                      href="/auth"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-center w-full min-h-12 rounded-full border border-white/15 text-[#E2E8F0] text-sm font-medium hover:bg-white/5"
                    >
                      Sign in
                    </Link>
                  </>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
