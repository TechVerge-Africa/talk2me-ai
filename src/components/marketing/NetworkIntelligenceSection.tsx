'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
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

export function NetworkIntelligenceSection() {
  const prefersReducedMotion = useReducedMotion();
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion || !autoPlay) return;

    const timer = window.setInterval(() => {
      setPhaseIdx((prev) => (prev + 1) % PHASES.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, [autoPlay, prefersReducedMotion]);

  const activePhase = PHASES[phaseIdx];

  return (
    <section
      id="technology"
      aria-labelledby="network-intelligence-heading"
      className="relative w-full bg-[#070B14] text-[#F8FAFC] py-28 sm:py-36 lg:py-44 border-t border-white/[0.06] scroll-mt-20"
    >
      <div id="network-intelligence" className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14 sm:mb-18">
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
        </div>

        {/* Minimal Visualization: NETWORK CONDITIONS → DETECT → ADAPT → RECOVER */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 py-4 border-y border-white/[0.08]">
          <div
            role="tablist"
            aria-label="Network adaptation stages"
            className="flex flex-wrap items-center gap-2 sm:gap-3"
          >
            {PHASES.map((phase, idx) => {
              const selected = idx === phaseIdx;
              return (
                <React.Fragment key={phase.id}>
                  {idx > 0 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="size-3.5 text-white/25 shrink-0"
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
                    className={`px-3 py-1.5 rounded-sm text-[11px] sm:text-xs font-mono tracking-[0.14em] uppercase transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
                      selected
                        ? 'bg-[#2563EB]/20 text-[#F8FAFC] border border-[#3B82F6]/60'
                        : 'text-[#94A3B8] hover:text-[#E2E8F0] border border-transparent'
                    }`}
                  >
                    {phase.stepLabel}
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
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-white/12 text-[11px] font-mono uppercase tracking-wider text-[#CBD5E1] hover:text-white hover:border-white/25 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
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

        {/* Continuous Cinematic Call Sequence */}
        <div className="relative w-full aspect-[16/10] sm:aspect-[21/10] min-h-[420px] rounded-sm overflow-hidden bg-[#05080F] border border-white/[0.1]">
          <Image
            src="/images/cinematic/network-call.jpg"
            alt="A colleague speaking on a video call as Talk2Me adapts smoothly to changing network conditions"
            fill
            sizes="(max-width: 1360px) 100vw, 1360px"
            className={`object-cover object-[42%_24%] origin-top-left transition-all duration-1000 ease-out ${activePhase.imageFilterClass}`}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05080F]/95 via-[#05080F]/25 to-[#05080F]/65"
          />

          {/* Top Bar: Minimal Status */}
          <div className="absolute inset-x-0 top-0 p-4 sm:p-7 flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#38BDF8]">
                <span className="size-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
                <span>{activePhase.stepLabel}</span>
              </div>
              <p className="text-xs sm:text-sm text-[#E2E8F0] font-medium max-w-xl">
                {activePhase.stateSummary}
              </p>
            </div>

            <div
              className={`font-mono text-xs transition-opacity duration-500 ${
                activePhase.simplifiedChrome ? 'opacity-70' : 'opacity-100'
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
          <motion.div
            initial={false}
            animate={{
              opacity: activePhase.simplifiedChrome ? 1 : 0,
              y: activePhase.simplifiedChrome ? 0 : 6,
            }}
            transition={{ duration: 0.35 }}
            aria-hidden={!activePhase.simplifiedChrome}
            className="pointer-events-none absolute inset-0 flex items-center justify-center px-6"
          >
            <div className="px-5 py-3 rounded-sm bg-[#05080F]/85 border border-[#3B82F6]/45 text-center space-y-1.5">
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#38BDF8]">
                Audio Prioritised
              </div>
              <div className="text-xs text-[#CBD5E1]">
                Interface simplified · Conversation continues uninterrupted
              </div>
            </div>
          </motion.div>

          {/* Bottom Bar: Spoken Continuity */}
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-7 space-y-4">
            <div className="max-w-2xl border-l-2 border-[#3B82F6] pl-3.5 py-0.5">
              <p className="text-xs sm:text-sm text-[#F8FAFC] leading-relaxed">
                {activePhase.captionText}
              </p>
            </div>

            <div className="pt-3 border-t border-white/[0.1] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] font-mono">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">
                <span className="text-[#94A3B8]">
                  VIDEO: <strong className="font-normal text-[#F8FAFC]">{activePhase.videoPolicy}</strong>
                </span>
                <span className="text-[#94A3B8]">
                  AUDIO: <strong className="font-normal text-[#38BDF8]">{activePhase.audioPolicy}</strong>
                </span>
              </div>

              <div className="inline-flex items-center gap-2 text-[#CBD5E1]">
                <span>VOICE</span>
                <span className="inline-flex items-end gap-[2px] h-3" aria-hidden="true">
                  {[5, 10, 8, 12, 7, 11, 9, 6].map((h, i) => (
                    <span
                      key={i}
                      style={{ height: `${h}px` }}
                      className="w-[2px] bg-[#38BDF8] rounded-full"
                    />
                  ))}
                </span>
                <span className="text-[#38BDF8]">CONTINUOUS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
