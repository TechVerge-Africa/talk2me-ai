'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { CinematicScene, CinematicSequence } from './CinematicSequence';

const HERO_SCENES: CinematicScene[] = [
  {
    id: 'hero-office',
    src: '/images/cinematic/hero-office.jpg',
    alt: 'A team collaborating around a conference table in a modern African architectural office',
    motionFrom: { scale: 1.01, x: '0%', y: '0%' },
    motionTo: { scale: 1.06, x: '-1.2%', y: '-0.6%' },
  },
  {
    id: 'hero-remote',
    src: '/images/cinematic/hero-remote.jpg',
    alt: 'An engineer speaking naturally on a remote video call in soft daylight',
    motionFrom: { scale: 1.05, x: '-1%', y: '0%' },
    motionTo: { scale: 1.01, x: '0.8%', y: '-0.5%' },
  },
  {
    id: 'hero-lecture',
    src: '/images/cinematic/hero-lecture.jpg',
    alt: 'A university lecturer speaking to attentive students in a modern lecture theatre',
    motionFrom: { scale: 1.01, x: '0.6%', y: '0%' },
    motionTo: { scale: 1.06, x: '-0.8%', y: '-0.8%' },
  },
  {
    id: 'hero-rural',
    src: '/images/cinematic/hero-rural.jpg',
    alt: 'A field specialist communicating calmly in a remote low-connectivity highland environment at dusk',
    motionFrom: { scale: 1.02, x: '-0.5%', y: '0.4%' },
    motionTo: { scale: 1.07, x: '0.8%', y: '-0.6%' },
  },
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const mediaOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.22]);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);

  return (
    <section
      ref={sectionRef}
      aria-label="Introduction"
      className="relative w-full min-h-svh flex flex-col justify-end bg-[#05080F] text-[#F8FAFC] overflow-hidden"
    >
      {/* Scroll-Parallax Full-Bleed Cinematic Reel */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { y: mediaY, scale: mediaScale, opacity: mediaOpacity }
        }
        className="absolute inset-0 h-full w-full will-change-transform"
      >
        <CinematicSequence
          scenes={HERO_SCENES}
          intervalMs={5800}
          priorityFirst
          showNetworkSignal
          signalIntensity="medium"
          className="h-full w-full"
          overlayClassName="bg-[linear-gradient(180deg,rgba(5,8,15,0.52)_0%,rgba(5,8,15,0.16)_36%,rgba(5,8,15,0.74)_72%,rgba(5,8,15,1)_100%)]"
        />
      </motion.div>

      {/* Hero Editorial Copy — Staggered Masked Reveal & Viewport-Locked */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: copyY }}
        className="relative z-10 max-w-[1360px] w-full min-w-0 mx-auto px-5 sm:px-8 lg:px-12 pt-20 sm:pt-24 pb-10 sm:pb-14 lg:pb-16 flex-1 flex flex-col justify-end"
      >
        <div className="max-w-5xl min-w-0">
          <motion.h1
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading text-[clamp(2.15rem,min(5.6vw,7.8svh),4.85rem)] font-semibold tracking-[-0.035em] text-[#F8FAFC] leading-[1.03] text-balance"
          >
            The future of communication is more than a connection.
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.8,
              delay: prefersReducedMotion ? 0 : 0.14,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-4 sm:mt-6 text-[clamp(1.02rem,min(1.6vw,2.6svh),1.32rem)] text-[#CBD5E1] max-w-2xl leading-[1.55] font-normal text-pretty"
          >
            We are building intelligent communication infrastructure that adapts to networks, understands people and remembers what matters.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.75,
              delay: prefersReducedMotion ? 0 : 0.26,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4"
          >
            <Link
              href="/auth"
              className="group inline-flex items-center justify-center gap-2.5 min-h-12 px-7 py-3 rounded-full bg-[#F8FAFC] hover:bg-white text-[#05080F] text-sm font-semibold tracking-[-0.01em] shadow-[0_0_30px_rgba(248,250,252,0.18)] hover:shadow-[0_0_40px_rgba(56,189,248,0.3)] active:scale-[0.98] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
            >
              <span>Discover Talk2Me</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="#problem"
              className="group inline-flex items-center justify-center gap-2.5 min-h-12 px-7 py-3 rounded-full border border-white/20 bg-white/[0.04] backdrop-blur-xs hover:bg-white/[0.1] hover:border-white/35 text-[#F8FAFC] text-sm font-medium tracking-[-0.01em] active:scale-[0.98] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
            >
              <span>Explore our technology</span>
              <ArrowDown
                aria-hidden="true"
                className="size-4 shrink-0 text-[#38BDF8] transition-transform duration-200 group-hover:translate-y-0.5"
              />
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
