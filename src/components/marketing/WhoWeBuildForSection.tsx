'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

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
  const prefersReducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="relative w-full bg-[#05080F] text-[#F8FAFC] py-28 sm:py-36 lg:py-44 border-t border-white/[0.06] scroll-mt-20"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-14 sm:mb-20 space-y-5"
        >
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#38BDF8]">
            09 — Who We&apos;re Building For
          </p>
          <h2
            id="solutions-heading"
            className="font-heading text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.03em] text-[#F8FAFC] leading-[1.08] text-balance"
          >
            Built for organisations moving forward.
          </h2>
        </motion.div>

        {/* Interactive Expanding Cinema Triptych on Desktop, Editorial Stack on Mobile */}
        <div className="flex flex-col lg:flex-row gap-5 lg:h-[540px]">
          {SECTORS.map((sector, index) => {
            const isExpanded = activeIdx === index;
            return (
              <article
                key={sector.id}
                tabIndex={0}
                onMouseEnter={() => setActiveIdx(index)}
                onFocus={() => setActiveIdx(index)}
                onClick={() => setActiveIdx(index)}
                className={`group relative min-h-[340px] sm:min-h-[420px] lg:min-h-0 rounded-2xl overflow-hidden ring-1 bg-[#080D1A] flex items-end cursor-pointer transition-[flex,box-shadow,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6] ${
                  isExpanded
                    ? 'lg:flex-[2.25] ring-[#38BDF8]/40 shadow-[0_32px_90px_rgba(0,0,0,0.65)]'
                    : 'lg:flex-[1] ring-white/[0.08]'
                }`}
              >
                <Image
                  src={sector.image}
                  alt={sector.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className={`object-cover object-center contrast-[1.05] saturate-[0.88] transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isExpanded
                      ? 'brightness-[0.86] scale-[1.03]'
                      : 'brightness-[0.55] lg:saturate-[0.65] scale-100 group-hover:brightness-[0.72]'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,8,15,0.1)_0%,rgba(5,8,15,0.48)_52%,rgba(5,8,15,0.95)_100%)]"
                />

                <div className="relative z-10 w-full p-6 sm:p-9 lg:p-10">
                  <div className="max-w-xl space-y-3">
                    <div className="inline-flex items-center gap-3 text-xs font-mono tracking-[0.24em] uppercase text-[#38BDF8]">
                      <span>0{index + 1}</span>
                      <span
                        aria-hidden="true"
                        className={`h-px transition-all duration-500 ${
                          isExpanded ? 'w-8 bg-[#38BDF8]' : 'w-4 bg-white/30'
                        }`}
                      />
                      <span>{sector.eyebrow}</span>
                    </div>
                    <h3
                      className={`font-heading font-medium tracking-[-0.025em] text-[#F8FAFC] leading-[1.16] text-balance transition-all duration-500 ${
                        isExpanded
                          ? 'text-2xl sm:text-3xl lg:text-[2.2rem] opacity-100'
                          : 'text-xl sm:text-2xl lg:text-[1.4rem] lg:opacity-80'
                      }`}
                    >
                      {sector.description}
                    </h3>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
