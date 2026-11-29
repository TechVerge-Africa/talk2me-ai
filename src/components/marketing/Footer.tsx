'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const FOOTER_COLUMNS = [
  {
    title: 'PLATFORM',
    links: [
      { label: 'Meet', href: '#platform' },
      { label: 'Continue', href: '#platform' },
      { label: 'Recall', href: '#platform' },
      { label: 'Instant Room', href: '/create' },
    ],
  },
  {
    title: 'TECHNOLOGY',
    links: [
      { label: 'Network Intelligence', href: '#network-intelligence' },
      { label: 'Speech Intelligence', href: '#speech-intelligence' },
      { label: 'Organisational Memory', href: '#organisational-memory' },
      { label: 'Infrastructure', href: '#infrastructure' },
    ],
  },
  {
    title: 'SOLUTIONS',
    links: [
      { label: 'Businesses', href: '#solutions' },
      { label: 'Education', href: '#solutions' },
      { label: 'Institutions', href: '#solutions' },
      { label: 'Documentation', href: '/docs' },
    ],
  },
  {
    title: 'COMPANY',
    links: [
      { label: 'Our Belief', href: '#belief' },
      { label: 'Resources', href: '/resources' },
      { label: 'Sign in', href: '/auth' },
      { label: 'Get started', href: '/auth' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="w-full bg-[#04060C] text-[#94A3B8] border-t border-white/[0.08] py-16 sm:py-20">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/[0.08]">
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/assets/logo-dark.png"
                alt="Talk2Me"
                width={140}
                height={36}
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-[#94A3B8] leading-relaxed max-w-xs">
              Intelligent communication infrastructure that adapts to networks, understands people and remembers what matters.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="space-y-3.5">
                <h3 className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-[#CBD5E1]">
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>© {new Date().getFullYear()} Talk2Me. All rights reserved.</p>
          <p className="font-mono text-[11px] tracking-wide">
            Adaptive Networks · Natural Speech · Persistent Memory
          </p>
        </div>
      </div>
    </footer>
  );
}
