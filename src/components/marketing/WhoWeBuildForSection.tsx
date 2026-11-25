'use client';

import React from 'react';
import Image from 'next/image';

const SECTORS = [
  {
    id: 'businesses',
    eyebrow: 'BUSINESSES',
    description: 'Where ideas become decisions and teams move forward.',
    image: '/images/cinematic/sector-businesses.jpg',
    alt: 'African business leaders and product builders collaborating around architectural plans in a modern high-rise office at dusk',
  },
  {
    id: 'education',
    eyebrow: 'EDUCATION',
    description: 'Where knowledge is shared and learning continues beyond the classroom.',
    image: '/images/cinematic/sector-education.jpg',
    alt: 'University students and a mentor engaged in seminar discussion inside a modern sunlit university library commons',
  },
  {
    id: 'institutions',
    eyebrow: 'INSTITUTIONS',
    description: 'Where communication, continuity and control matter.',
    image: '/images/cinematic/sector-institutions.jpg',
    alt: 'Senior institutional leaders conversing thoughtfully in a modernist stone-and-glass civic headquarters atrium',
  },
];

export function WhoWeBuildForSection() {
  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="relative w-full bg-[#05080F] text-[#F8FAFC] py-28 sm:py-36 lg:py-44 border-t border-white/[0.06] scroll-mt-20"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-16 sm:mb-24 space-y-5">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#38BDF8]">
            09 — Who We&apos;re Building For
          </p>
          <h2
            id="solutions-heading"
            className="font-heading text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.03em] text-[#F8FAFC] leading-[1.08] text-balance"
          >
            Built for organisations moving forward.
          </h2>
        </div>

        {/* Three Large Editorial Visual Panels */}
        <div className="space-y-12 sm:space-y-16">
          {SECTORS.map((sector, index) => (
            <article
              key={sector.id}
              className="group relative w-full min-h-[380px] sm:min-h-[480px] lg:min-h-[540px] rounded-sm overflow-hidden border border-white/[0.08] bg-[#080D1A] flex items-end"
            >
              <Image
                src={sector.image}
                alt={sector.alt}
                fill
                sizes="(max-width: 1360px) 100vw, 1360px"
                className="object-cover object-center brightness-[0.82] contrast-[1.05] saturate-[0.88] transition-transform duration-1000 ease-out group-hover:scale-[1.025]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,8,15,0.12)_0%,rgba(5,8,15,0.45)_52%,rgba(5,8,15,0.93)_100%)]"
              />

              <div className="relative z-10 w-full p-6 sm:p-10 lg:p-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div className="max-w-2xl space-y-3">
                  <div className="inline-flex items-center gap-3 text-xs font-mono tracking-[0.24em] uppercase text-[#38BDF8]">
                    <span>0{index + 1}</span>
                    <span aria-hidden="true" className="w-6 h-px bg-white/25" />
                    <span>{sector.eyebrow}</span>
                  </div>
                  <h3 className="font-heading text-2xl sm:text-4xl lg:text-[2.5rem] font-medium tracking-[-0.025em] text-[#F8FAFC] leading-[1.15] text-balance">
                    {sector.description}
                  </h3>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
