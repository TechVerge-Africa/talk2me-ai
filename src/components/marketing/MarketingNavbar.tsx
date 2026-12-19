'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useAuth } from '@/features/auth/use-auth';
import { LuumLogo } from './LuumLogo';

const NAV_LINKS = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Resources', href: '/resources' },
  { label: 'Developers', href: '/developers' },
];

export function MarketingNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, loading } = useAuth();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const actionHref = user ? '/dashboard' : '/auth';
  const actionLabel = user ? 'Dashboard' : 'Get started';

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[#244B36] focus:px-4 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-white">Skip to main content</a>
      <header style={{ '--font-sans': "'LuumClash', ui-sans-serif, system-ui, sans-serif", '--font-heading': "'LuumClash', ui-sans-serif, system-ui, sans-serif" } as React.CSSProperties} className="font-sans fixed inset-x-0 top-0 z-50 border-b border-[#E5E8E2] bg-[#F7F7F4]">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link href="/" aria-label="LUUM AI home" className="flex items-center"><LuumLogo size="sm" theme="light" priority /></Link>
          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((item) => <Link key={item.label} href={item.href} className="text-sm font-medium text-[#606B63] transition-colors hover:text-[#17221E]">{item.label}</Link>)}
          </nav>
          <div className="hidden items-center gap-5 md:flex">
            {!loading && !user && <Link href="/auth" className="text-sm font-medium text-[#606B63] hover:text-[#17221E]">Sign in</Link>}
            <Link href={actionHref} className="luum-button group inline-flex min-h-10 items-center gap-2 bg-[#244B36] px-4 text-sm font-semibold text-white hover:bg-[#193D2B]">{actionLabel}<ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" /></Link>
          </div>
          <button type="button" onClick={() => setMobileOpen(true)} aria-label="Open navigation menu" aria-expanded={mobileOpen} aria-controls="talk2me-mobile-menu" className="inline-flex size-10 items-center justify-center rounded-lg text-[#26352C] hover:bg-[#EAEDE8] md:hidden"><Menu className="size-5" /></button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && <>
          <motion.button key="scrim" aria-label="Close menu" onClick={() => setMobileOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-[#17221E]/30 md:hidden" />
          <motion.aside style={{ '--font-sans': "'LuumClash', ui-sans-serif, system-ui, sans-serif", '--font-heading': "'LuumClash', ui-sans-serif, system-ui, sans-serif" } as React.CSSProperties} id="talk2me-mobile-menu" key="drawer" role="dialog" aria-modal="true" aria-label="Site navigation" initial={prefersReducedMotion ? { opacity: 1 } : { x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: prefersReducedMotion ? 0 : 0.22 }} className="font-sans fixed inset-y-0 right-0 z-[61] flex w-[min(88vw,360px)] flex-col justify-between bg-[#F7F7F4] p-6 md:hidden">
            <div>
              <div className="flex items-center justify-between border-b border-[#E1E5DE] pb-5"><Link href="/" onClick={() => setMobileOpen(false)} aria-label="LUUM AI home" className="flex items-center"><LuumLogo size="sm" theme="light" /></Link><button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="inline-flex size-10 items-center justify-center rounded-lg text-[#26352C] hover:bg-[#EAEDE8]"><X className="size-5" /></button></div>
              <nav aria-label="Mobile primary" className="mt-5">{NAV_LINKS.map((item) => <Link key={item.label} href={item.href} onClick={() => setMobileOpen(false)} className="block border-b border-[#E1E5DE] py-4 text-base font-medium text-[#26352C]">{item.label}</Link>)}</nav>
            </div>
            <div className="space-y-3"><Link href={actionHref} onClick={() => setMobileOpen(false)} className="luum-button flex min-h-12 items-center justify-center gap-2 bg-[#244B36] text-sm font-semibold text-white">{actionLabel}<ArrowRight className="size-4" /></Link>{!loading && !user && <Link href="/auth" onClick={() => setMobileOpen(false)} className="luum-button flex min-h-12 items-center justify-center border-[#9DA99F] text-sm font-semibold text-[#26352C] shadow-[3px_4px_0_0_#D8DDD7]">Sign in</Link>}</div>
          </motion.aside>
        </>}
      </AnimatePresence>
    </>
  );
}
