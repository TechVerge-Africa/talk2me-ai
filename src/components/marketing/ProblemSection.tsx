'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

export function ProblemSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="problem"
      aria-labelledby="problem-heading"
      className="relative w-full bg-[#05080F] text-[#F8FAFC] py-28 sm:py-36 lg:py-44 border-t border-white/[0.06] scroll-mt-20"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="max-w-4xl pb-20 sm:pb-28 border-b border-white/[0.08]">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#38BDF8] mb-5">
            The Fragility of Modern Communication
          </p>
          <h2
            id="problem-heading"
            className="font-heading text-3xl sm:text-5xl lg:text-[3.65rem] font-semibold tracking-[-0.03em] text-[#F8FAFC] leading-[1.08] text-balance"
          >
            The world is connected. But communication is still fragile.
          </h2>
        </div>

        {/* 01 — CONNECTION */}
        <article className="py-20 sm:py-28 lg:py-32 border-b border-white/[0.08]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-3 text-xs font-mono tracking-[0.2em] uppercase text-[#94A3B8]">
                <span className="text-[#3B82F6]">01</span>
                <span aria-hidden="true" className="w-6 h-px bg-white/20" />
                <span>CONNECTION</span>
              </div>
              <h3 className="font-heading text-2xl sm:text-4xl lg:text-[2.6rem] font-medium tracking-[-0.025em] text-[#F8FAFC] leading-[1.14] text-balance">
                When the network fails, communication shouldn&apos;t fall apart.
              </h3>
              <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-md">
                Conventional tools assume abundant, uninterrupted bandwidth. The moment a link fluctuates, video freezes, voices clip, and context fractures.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#080E1C] border border-white/[0.08]">
                <motion.div
                  initial={prefersReducedMotion ? { scale: 1 } : { scale: 1.01 }}
                  whileInView={prefersReducedMotion ? { scale: 1 } : { scale: 1.05 }}
                  viewport={{ once: false, amount: 0.35 }}
                  transition={{ duration: 9, ease: 'linear' }}
                  className="relative h-full w-full"
                >
                  <Image
                    src="/images/cinematic/problem-connection.jpg"
                    alt="An operations coordinator communicating steadily inside a rain-streaked regional field station"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover brightness-[0.86] contrast-[1.06] saturate-[0.88]"
                  />
                </motion.div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05080F]/90 via-[#05080F]/20 to-transparent"
                />

                {/* Minimal Carrier vs. Continuity Telemetry Strip */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#94A3B8]">
                      Carrier Signal · Fluctuating 3G
                    </div>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 260 28"
                      className="w-56 sm:w-64 h-7"
                      fill="none"
                    >
                      {/* Raw carrier line dropping */}
                      <path
                        d="M 2 8 L 48 8 L 66 20 L 92 17 L 118 24 L 146 22 L 176 25 L 212 18 L 258 14"
                        stroke="#64748B"
                        strokeWidth="1"
                        strokeDasharray="3 3"
                      />
                      {/* Adapted voice line remaining steady */}
                      <path
                        d="M 2 12 C 60 12, 110 13, 165 12 C 205 11, 232 12, 258 12"
                        stroke="#38BDF8"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </div>

                  <div className="inline-flex items-center gap-2.5 text-[11px] font-mono text-[#E2E8F0] border-l border-[#3B82F6] pl-3">
                    <span>Voice Channel Protected</span>
                    <span className="text-[#38BDF8]">· Continuity Intact</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* 02 — UNDERSTANDING */}
        <article className="py-20 sm:py-28 lg:py-32 border-b border-white/[0.08]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#080E1C] border border-white/[0.08]">
                <motion.div
                  initial={prefersReducedMotion ? { scale: 1 } : { scale: 1.04 }}
                  whileInView={prefersReducedMotion ? { scale: 1 } : { scale: 1.0 }}
                  viewport={{ once: false, amount: 0.35 }}
                  transition={{ duration: 9, ease: 'linear' }}
                  className="relative h-full w-full"
                >
                  <Image
                    src="/images/cinematic/problem-understanding.jpg"
                    alt="Close-up portrait of two African colleagues speaking naturally in soft directional daylight"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover brightness-[0.88] contrast-[1.04] saturate-[0.9]"
                  />
                </motion.div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05080F]/90 via-transparent to-[#05080F]/20"
                />

                {/* Subtle Acoustic Waveform Representation */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-1" aria-hidden="true">
                    {[6, 14, 22, 11, 26, 18, 9, 24, 16, 28, 13, 20, 8, 17, 23, 12, 19, 10, 15, 7].map(
                      (height, idx) => (
                        <span
                          key={idx}
                          style={{ height: `${height}px` }}
                          className={`w-[2px] rounded-full ${
                            idx % 3 === 0 ? 'bg-[#38BDF8]/90' : 'bg-white/45'
                          }`}
                        />
                      ),
                    )}
                  </div>
                  <div className="text-[11px] font-mono tracking-wider uppercase text-[#CBD5E1]">
                    Cadence · Accent · Natural Inflection
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 space-y-6">
              <div className="inline-flex items-center gap-3 text-xs font-mono tracking-[0.2em] uppercase text-[#94A3B8]">
                <span className="text-[#3B82F6]">02</span>
                <span aria-hidden="true" className="w-6 h-px bg-white/20" />
                <span>UNDERSTANDING</span>
              </div>
              <h3 className="font-heading text-2xl sm:text-4xl lg:text-[2.6rem] font-medium tracking-[-0.025em] text-[#F8FAFC] leading-[1.14] text-balance">
                People shouldn&apos;t have to change how they speak to be understood.
              </h3>
              <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-md">
                Speech systems trained narrow-first misread regional accents, local expressions, and natural rhythm — forcing speakers to slow down or repeat themselves.
              </p>
            </div>
          </div>
        </article>

        {/* 03 — CONTINUITY */}
        <article className="pt-20 sm:pt-28 lg:pt-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-3 text-xs font-mono tracking-[0.2em] uppercase text-[#94A3B8]">
                <span className="text-[#3B82F6]">03</span>
                <span aria-hidden="true" className="w-6 h-px bg-white/20" />
                <span>CONTINUITY</span>
              </div>
              <h3 className="font-heading text-2xl sm:text-4xl lg:text-[2.6rem] font-medium tracking-[-0.025em] text-[#F8FAFC] leading-[1.14] text-balance">
                Important conversations shouldn&apos;t disappear when they end.
              </h3>
              <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-md">
                When a call closes, critical context vanishes with it. Teams spend hours reconstructing why a decision was made or what was agreed weeks earlier.
              </p>
            </div>

            {/* Meeting Dissolving Into a Persistent Knowledge Timeline */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#080E1C] border border-white/[0.08] grid grid-cols-1 sm:grid-cols-12">
                {/* Left half: Cinematic Meeting Dissolve */}
                <div className="relative sm:col-span-7 min-h-[220px] sm:min-h-full">
                  <Image
                    src="/images/cinematic/problem-continuity.jpg"
                    alt="A team concluding a strategic meeting in evening architectural lighting"
                    fill
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="object-cover brightness-[0.84] contrast-[1.06] saturate-[0.86]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b sm:bg-gradient-to-r from-transparent via-[#080E1C]/55 to-[#080E1C]"
                  />
                </div>

                {/* Right half: Persistent Timeline of Decisions & Knowledge */}
                <div className="relative sm:col-span-5 bg-[#080E1C] p-5 sm:p-6 flex flex-col justify-center">
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#38BDF8] mb-4">
                    Persistent Timeline
                  </div>
                  <ol className="relative border-l border-white/15 pl-4 space-y-4">
                    <li>
                      <span
                        aria-hidden="true"
                        className="absolute -left-[3.5px] mt-1.5 size-1.5 rounded-full bg-[#3B82F6]"
                      />
                      <p className="text-[11px] font-mono text-[#94A3B8]">14 Oct · Architecture Sync</p>
                      <p className="text-xs sm:text-[13px] text-[#F8FAFC] font-medium mt-0.5">
                        Regional relay node approved
                      </p>
                    </li>
                    <li>
                      <span
                        aria-hidden="true"
                        className="absolute -left-[3.5px] mt-1.5 size-1.5 rounded-full bg-white/45"
                      />
                      <p className="text-[11px] font-mono text-[#94A3B8]">28 Oct · Operations Thread</p>
                      <p className="text-xs sm:text-[13px] text-[#E2E8F0] mt-0.5">
                        Campus rollout schedule updated
                      </p>
                    </li>
                    <li>
                      <span
                        aria-hidden="true"
                        className="absolute -left-[3.5px] mt-1.5 size-1.5 rounded-full bg-[#38BDF8]"
                      />
                      <p className="text-[11px] font-mono text-[#38BDF8]">Today · Searchable Memory</p>
                      <p className="text-xs sm:text-[13px] text-[#F8FAFC] font-medium mt-0.5">
                        3 decisions &amp; 5 commitments retained
                      </p>
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
