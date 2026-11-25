'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Pause, Play } from 'lucide-react';

interface AdaptationPhase {
  id: 'conditions' | 'detect' | 'adapt' | 'recover';
  stepLabel: string;
  stateSummary: string;
  signalStatus: string;
  videoPolicy: string;
  audioPolicy: string;
  imageFilterClass: string;
  simplifiedChrome: boolean;
  captionText: string;
}

const PHASES: AdaptationPhase[] = [
  {
    id: 'conditions',
    stepLabel: 'NETWORK CONDITIONS',
    stateSummary: 'Strong connection · Full video and natural voice',
    signalStatus: 'Strong',
    videoPolicy: 'Full HD Video',
    audioPolicy: 'Clear Voice',
    imageFilterClass: 'brightness-[0.9] contrast-[1.04] blur-0 scale-[1.11]',
    simplifiedChrome: false,
    captionText:
      '“We reviewed the rollout schedule with all four regional leads this morning.”',
  },
  {
    id: 'detect',
    stepLabel: 'DETECT',
    stateSummary: 'Network signal weakens · Video quality adjusts early',
    signalStatus: 'Weakening',
    videoPolicy: 'Reduced Quality',
    audioPolicy: 'Voice Protected',
    imageFilterClass: 'brightness-[0.82] contrast-[1.02] saturate-[0.75] blur-[1px] scale-[1.12]',
    simplifiedChrome: false,
    captionText:
      '“Even when the weather affects connectivity in the eastern region, our discussion stays uninterrupted—”',
  },
  {
    id: 'adapt',
    stepLabel: 'ADAPT',
    stateSummary: 'Audio becomes prioritised · Interface simplifies so conversation continues',
    signalStatus: 'Unstable',
    videoPolicy: 'Paused Automatically',
    audioPolicy: 'Voice Prioritised',
    imageFilterClass: 'brightness-[0.58] contrast-[1.08] saturate-[0.55] blur-[2px] scale-[1.125]',
    simplifiedChrome: true,
    captionText:
      '“—so everyone hears the decision clearly in real time without dropping off the call.”',
  },
  {
    id: 'recover',
    stepLabel: 'RECOVER',
    stateSummary: 'Connection recovers · Video returns smoothly without rejoining',
    signalStatus: 'Restored',
    videoPolicy: 'Restored Smoothly',
    audioPolicy: 'Clear Voice',
    imageFilterClass: 'brightness-[0.9] contrast-[1.05] blur-0 scale-[1.11]',
    simplifiedChrome: false,
    captionText:
      '“Connection is back. Let’s confirm Friday’s launch plan before we finish.”',
  },
];

const PHASE_DURATION_MS = 4200;

export function NetworkIntelligenceSection() {
  const prefersReducedMotion = useReducedMotion();
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion || !autoPlay) return;

    const timer = window.setInterval(() => {
      setPhaseIdx((prev) => (prev + 1) % PHASES.length);
    }, PHASE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [autoPlay, prefersReducedMotion]);

  const activePhase = PHASES[phaseIdx];

  return (
    <section
      id="technology"
      aria-labelledby="network-intelligence-heading"
      className="relative w-full bg-[#060A13] text-[#F8FAFC] py-28 sm:py-36 lg:py-44 border-t border-white/[0.06] scroll-mt-20 overflow-hidden"
    >
      {/* Subtle Ambient Engineering Radial Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[380px] rounded-full bg-[#2563EB]/[0.06] blur-[120px]"
      />

      <div id="network-intelligence" className="relative max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 sm:mb-16"
        >
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#38BDF8]">
              04 — Network Intelligence
            </p>
            <h2
              id="network-intelligence-heading"
              className="font-heading text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.03em] text-[#F8FAFC] leading-[1.08] text-balance"
            >
              Built for networks that don&apos;t always cooperate.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed text-pretty">
              Connectivity isn&apos;t always stable. Talk2Me is designed to respond to changing network conditions, prioritising what matters and helping conversations recover when connections become unreliable.
            </p>
          </div>
        </motion.div>

        {/* Interactive State-Machine Bar: NETWORK CONDITIONS → DETECT → ADAPT → RECOVER */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 p-2 sm:p-2.5 rounded-2xl bg-white/[0.025] border border-white/[0.07]">
          <div
            role="tablist"
            aria-label="Network adaptation stages"
            className="flex flex-wrap items-center gap-1.5 sm:gap-2.5"
          >
            {PHASES.map((phase, idx) => {
              const selected = idx === phaseIdx;
              return (
                <React.Fragment key={phase.id}>
                  {idx > 0 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="size-3.5 text-white/20 shrink-0 hidden sm:block"
                    />
                  )}
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setPhaseIdx(idx);
                      setAutoPlay(false);
                    }}
                    className={`relative overflow-hidden px-3.5 py-2 rounded-xl text-[11px] sm:text-xs font-mono tracking-[0.14em] uppercase transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
                      selected ? 'text-[#F8FAFC]' : 'text-[#94A3B8] hover:text-[#E2E8F0]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="network-stage-pill"
                        aria-hidden="true"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-[#2563EB]/20 border border-[#3B82F6]/50"
                      />
                    )}
                    <span className="relative z-10">{phase.stepLabel}</span>

                    {/* Live Progress Sweep Under Active Stage */}
                    {selected && autoPlay && !prefersReducedMotion && (
                      <motion.span
                        key={`prog-${phase.id}`}
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: PHASE_DURATION_MS / 1000, ease: 'linear' }}
                        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-[#38BDF8]"
                      />
                    )}
                  </button>
                </React.Fragment>
              );
            })}
          </div>

          {!prefersReducedMotion && (
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              aria-label={autoPlay ? 'Pause network demonstration' : 'Resume network demonstration'}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/10 bg-white/[0.03] text-[11px] font-mono uppercase tracking-wider text-[#CBD5E1] hover:text-white hover:border-white/25 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
            >
              {autoPlay ? (
                <>
                  <Pause aria-hidden="true" className="size-3" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play aria-hidden="true" className="size-3 fill-current" />
                  <span>Play</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Continuous Cinematic Call Viewport */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full aspect-[16/10] sm:aspect-[21/10] min-h-[420px] rounded-2xl overflow-hidden bg-[#05080F] ring-1 ring-white/[0.1] shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
        >
          <Image
            src="/images/cinematic/network-call.jpg"
            alt="A colleague speaking on a video call as Talk2Me adapts smoothly to changing network conditions"
            fill
            sizes="(max-width: 1360px) 100vw, 1360px"
            className={`object-cover object-[42%_24%] origin-top-left transition-all duration-1000 ease-out ${activePhase.imageFilterClass}`}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05080F]/95 via-[#05080F]/22 to-[#05080F]/65"
          />

          {/* Top Bar: Crossfading Status */}
          <div className="absolute inset-x-0 top-0 p-5 sm:p-8 flex flex-wrap items-start justify-between gap-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhase.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: 6 }}
                transition={{ duration: 0.26, ease: 'easeOut' }}
                className="space-y-1"
              >
                <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#38BDF8]">
                  <span className="relative flex size-2" aria-hidden="true">
                    {!prefersReducedMotion && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#38BDF8] opacity-70" />
                    )}
                    <span className="relative inline-flex rounded-full size-2 bg-[#38BDF8]" />
                  </span>
                  <span>{activePhase.stepLabel}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#E2E8F0] font-medium max-w-xl">
                  {activePhase.stateSummary}
                </p>
              </motion.div>
            </AnimatePresence>

            <div
              className={`px-3 py-1.5 rounded-full bg-[#05080F]/65 backdrop-blur-md border border-white/10 font-mono text-xs transition-opacity duration-500 ${
                activePhase.simplifiedChrome ? 'opacity-75' : 'opacity-100'
              }`}
            >
              <span className="text-[10px] uppercase tracking-wider text-[#94A3B8] mr-2">
                Signal
              </span>
              <span
                className={`font-medium ${
                  activePhase.id === 'adapt' || activePhase.id === 'detect'
                    ? 'text-[#38BDF8]'
                    : 'text-[#F8FAFC]'
                }`}
              >
                {activePhase.signalStatus}
              </span>
            </div>
          </div>

          {/* Center Audio-Prioritised Indicator (appears cleanly during ADAPT) */}
          <AnimatePresence>
            {activePhase.simplifiedChrome && (
              <motion.div
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -6 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center px-6"
              >
                <div className="px-6 py-4 rounded-2xl bg-[#05080F]/88 backdrop-blur-md border border-[#3B82F6]/50 shadow-[0_0_40px_rgba(37,99,235,0.28)] text-center space-y-1.5">
                  <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#38BDF8]">
                    Audio Prioritised
                  </div>
                  <div className="text-xs text-[#CBD5E1]">
                    Interface simplified · Conversation continues uninterrupted
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Bar: Spoken Continuity */}
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 space-y-4">
            <div className="max-w-2xl border-l-2 border-[#3B82F6] pl-4 py-0.5 min-h-[2.75rem] flex items-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activePhase.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  className="text-xs sm:text-sm text-[#F8FAFC] leading-relaxed"
                >
                  {activePhase.captionText}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="pt-3.5 border-t border-white/[0.1] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] font-mono">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">
                <span className="text-[#94A3B8]">
                  VIDEO:{' '}
                  <strong className="font-normal text-[#F8FAFC]">{activePhase.videoPolicy}</strong>
                </span>
                <span className="text-[#94A3B8]">
                  AUDIO:{' '}
                  <strong className="font-normal text-[#38BDF8]">{activePhase.audioPolicy}</strong>
                </span>
              </div>

              <div className="inline-flex items-center gap-2 text-[#CBD5E1]">
                <span>VOICE</span>
                <span className="inline-flex items-end gap-[2.5px] h-3.5" aria-hidden="true">
                  {[5, 11, 8, 13, 7, 12, 9, 6].map((h, i) => (
                    <motion.span
                      key={i}
                      style={{ height: `${h}px` }}
                      animate={prefersReducedMotion ? undefined : { scaleY: [0.55, 1.15, 0.75, 1] }}
                      transition={{
                        duration: 1.1 + (i % 3) * 0.2,
                        repeat: Infinity,
                        repeatType: 'mirror',
                        delay: i * 0.08,
                        ease: 'easeInOut',
                      }}
                      className="w-[2px] bg-[#38BDF8] rounded-full origin-bottom"
                    />
                  ))}
                </span>
                <span className="text-[#38BDF8]">CONTINUOUS</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
