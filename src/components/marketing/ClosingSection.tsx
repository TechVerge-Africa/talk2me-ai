'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CinematicScene, CinematicSequence } from './CinematicSequence';

const CLOSING_SCENES: CinematicScene[] = [
  {
    id: 'closing-collab',
    src: '/images/cinematic/speech-collaboration.jpg',
    alt: 'Colleagues collaborating warmly in a sunlit modern African studio',
    motionFrom: { scale: 1.01, x: '0%', y: '0%' },
    motionTo: { scale: 1.06, x: '-1%', y: '-0.6%' },
  },
  {
    id: 'closing-institutions',
    src: '/images/cinematic/sector-institutions.jpg',
    alt: 'Leaders conversing across a modernist institutional atrium',
    motionFrom: { scale: 1.05, x: '-0.8%', y: '0%' },
    motionTo: { scale: 1.01, x: '0.6%', y: '-0.4%' },
  },
  {
    id: 'closing-boardroom',
    src: '/images/cinematic/speech-ghana-meeting.jpg',
    alt: 'Team members sharing knowledge in an Accra meeting room',
    motionFrom: { scale: 1.01, x: '0.6%', y: '0%' },
    motionTo: { scale: 1.055, x: '-0.6%', y: '-0.5%' },
  },
  {
    id: 'closing-reach',
    src: '/images/cinematic/hero-rural.jpg',
    alt: 'Connected communication reaching across remote landscapes at dusk',
    motionFrom: { scale: 1.02, x: '-0.4%', y: '0.4%' },
    motionTo: { scale: 1.065, x: '0.8%', y: '-0.5%' },
  },
];

export function ClosingSection() {
  return (
    <section
      aria-labelledby="closing-heading"
      className="relative w-full min-h-[82svh] flex items-end bg-[#05080F] text-[#F8FAFC] border-t border-white/[0.06] overflow-hidden"
    >
      <CinematicSequence
        scenes={CLOSING_SCENES}
        intervalMs={5600}
        showNetworkSignal
        signalIntensity="medium"
        className="absolute inset-0 h-full w-full"
        overlayClassName="bg-[linear-gradient(180deg,rgba(5,8,15,0.55)_0%,rgba(5,8,15,0.42)_40%,rgba(5,8,15,0.92)_85%,rgba(5,8,15,0.98)_100%)]"
      />

      <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-32 lg:py-36">
        <div className="max-w-3xl space-y-6">
          <h2
            id="closing-heading"
            className="font-heading text-3xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.03em] text-[#F8FAFC] leading-[1.08] text-balance"
          >
            Every conversation moves something forward.
          </h2>
          <p className="font-heading text-xl sm:text-2xl lg:text-3xl font-normal text-[#CBD5E1] leading-snug text-balance">
            Let&apos;s make sure nothing gets lost along the way.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
            <Link
              href="/auth"
              className="group inline-flex items-center justify-center gap-2.5 min-h-12 px-7 py-3.5 rounded-full bg-[#F8FAFC] hover:bg-white text-[#05080F] text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
            >
              <span>Explore Talk2Me</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>

            <a
              href="mailto:hello@talk2me.ai?subject=Talk2Me%20Infrastructure%20Enquiry"
              className="group inline-flex items-center justify-center gap-2.5 min-h-12 px-7 py-3.5 rounded-full border border-white/25 bg-[#05080F]/55 hover:bg-white/[0.08] hover:border-white/40 text-[#F8FAFC] text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
            >
              <span>Talk to our team</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 text-[#38BDF8] transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
