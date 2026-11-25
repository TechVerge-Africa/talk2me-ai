'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CinematicScene, CinematicSequence } from './CinematicSequence';

const MEMORY_SCENES: CinematicScene[] = [
  {
    id: 'memory-boardroom',
    src: '/images/cinematic/hero-office.jpg',
    alt: 'A team collaborating around a meeting table as spoken commitments become structured knowledge',
    motionFrom: { scale: 1.02, x: '0%', y: '0%' },
    motionTo: { scale: 1.06, x: '-1%', y: '-0.6%' },
  },
  {
    id: 'memory-after',
    src: '/images/cinematic/problem-continuity.jpg',
    alt: 'Colleagues concluding a strategic discussion while knowledge remains accessible',
    motionFrom: { scale: 1.04, x: '-0.6%', y: '0%' },
    motionTo: { scale: 1.0, x: '0.6%', y: '-0.4%' },
  },
];

const PIPELINE_STEPS = ['CONVERSATION', 'UNDERSTANDING', 'KNOWLEDGE', 'MEMORY'] as const;

const KNOWLEDGE_ARTIFACTS = [
  {
    kind: 'DECISION',
    title: 'Move Phase 2 project deadline from 14 Nov to 28 Nov',
    meta: 'Agreed by Ama Mensah & Kofi Boateng · 12 Oct @ 14:22',
    highlighted: true,
  },
  {
    kind: 'TASK',
    title: 'Share updated onboarding plan with all regional partner teams',
    meta: 'Assigned to David Kamau · #regional-launch',
    highlighted: false,
  },
  {
    kind: 'IDEA',
    title: 'Include campus coordinators in Tuesday planning reviews',
    meta: 'Captured from Weekly Leadership Sync',
    highlighted: false,
  },
  {
    kind: 'PROJECT',
    title: 'Q4 Regional Partner Rollout',
    meta: '4 meetings · 9 saved insights',
    highlighted: false,
  },
  {
    kind: 'QUESTION',
    title: 'Which partner teams need early access ahead of launch?',
    meta: 'Answered in Planning Review · 19 Oct',
    highlighted: false,
  },
];

const SAMPLE_QUESTIONS = [
  {
    query: 'Why did we decide to change the project deadline?',
    answer:
      'In the 12 October Planning Sync, the team moved the Phase 2 deadline from 14 November to 28 November to give regional partner teams two full weeks to complete training and onboarding before launch.',
    sourceMeeting: 'Q4 Planning & Launch Sync',
    sourceDate: '12 Oct · 14:22',
    sourceQuote:
      '“Let’s move the deadline by two weeks to 28 November so every regional team has time to complete onboarding properly.” — Ama Mensah',
  },
  {
    query: 'Who is coordinating the regional onboarding plan?',
    answer:
      'David Kamau took ownership of sharing the updated onboarding plan during the 12 October Planning Sync, linked directly to the #regional-launch action board.',
    sourceMeeting: 'Q4 Planning & Launch Sync',
    sourceDate: '12 Oct · 14:26',
    sourceQuote:
      '“I’ll send the updated onboarding schedule to all partner leads and track progress in our workspace board by Wednesday.” — David Kamau',
  },
];

export function MemorySection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedQueryIdx, setSelectedQueryIdx] = useState(0);
  const [pipelineStep, setPipelineStep] = useState(3);
  const activeRecall = SAMPLE_QUESTIONS[selectedQueryIdx];

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setPipelineStep((prev) => (prev + 1) % PIPELINE_STEPS.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  return (
    <section
      id="organisational-memory"
      aria-labelledby="memory-heading"
      className="relative w-full bg-[#060B15] text-[#F8FAFC] py-28 sm:py-36 lg:py-44 border-t border-white/[0.06] scroll-mt-20 overflow-hidden"
    >
      {/* Subtle Center Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[820px] h-[340px] rounded-full bg-[#38BDF8]/[0.05] blur-[130px]"
      />

      <div className="relative max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Conceptual & Emotional Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center space-y-6 mb-14 sm:mb-18"
        >
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#38BDF8]">
            06 — Memory
          </p>
          <h2
            id="memory-heading"
            className="font-heading text-3xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.03em] text-[#F8FAFC] leading-[1.06] text-balance"
          >
            Conversations end. Knowledge shouldn&apos;t.
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-[#94A3B8] leading-relaxed text-pretty">
            Every conversation contains decisions, ideas, questions and commitments. Talk2Me transforms conversations into knowledge that your team can return to long after the meeting is over.
          </p>
        </motion.div>

        {/* Animated Signal Pipeline: CONVERSATION → UNDERSTANDING → KNOWLEDGE → MEMORY */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 py-4 mb-12 border-y border-white/[0.07] text-[11px] sm:text-xs font-mono tracking-[0.18em] uppercase">
          {PIPELINE_STEPS.map((label, idx) => {
            const isHighlighted = prefersReducedMotion ? idx === 3 : idx === pipelineStep;
            return (
              <React.Fragment key={label}>
                {idx > 0 && (
                  <ArrowRight
                    aria-hidden="true"
                    className={`size-3.5 transition-colors duration-500 ${
                      isHighlighted ? 'text-[#38BDF8]' : 'text-[#3B82F6]/50'
                    }`}
                  />
                )}
                <span
                  className={`px-3 py-1 rounded-full transition-all duration-500 ${
                    isHighlighted
                      ? 'text-[#38BDF8] bg-[#38BDF8]/10 ring-1 ring-[#38BDF8]/30'
                      : 'text-[#CBD5E1]/75'
                  }`}
                >
                  {label}
                </span>
              </React.Fragment>
            );
          })}
        </div>

        {/* Part 1: Cinematic Meeting Transforming Into Persistent Knowledge Timeline */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 ring-1 ring-white/[0.1] rounded-2xl overflow-hidden bg-[#05080F] shadow-[0_28px_80px_rgba(0,0,0,0.6)]"
        >
          {/* Left: Live Meeting Visual */}
          <div className="relative lg:col-span-6 min-h-[340px] sm:min-h-[450px]">
            <CinematicSequence
              scenes={MEMORY_SCENES}
              intervalMs={6400}
              showNetworkSignal
              signalIntensity="subtle"
              className="absolute inset-0 h-full w-full"
              overlayClassName="bg-gradient-to-t lg:bg-gradient-to-r from-[#05080F]/35 via-[#05080F]/45 to-[#05080F]"
            />
            <div className="relative z-10 h-full p-6 sm:p-8 flex flex-col justify-between">
              <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-[#05080F]/70 backdrop-blur-md border border-white/10 text-[11px] font-mono uppercase tracking-[0.18em] text-[#CBD5E1]">
                <span className="size-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
                <span>Live Meeting</span>
              </div>
              <div className="max-w-sm space-y-2">
                <p className="text-xs font-mono text-[#38BDF8]">12 Oct · 14:22</p>
                <p className="text-sm sm:text-base text-[#F8FAFC] leading-relaxed">
                  “Let’s move the deadline by two weeks to 28 November so every regional team has time to complete onboarding properly.”
                </p>
              </div>
            </div>
          </div>

          {/* Right: Structured Knowledge Environment */}
          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 bg-[#05080F] flex flex-col justify-center">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/[0.08]">
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#94A3B8]">
                Shared Knowledge Timeline
              </span>
              <span className="text-[11px] font-mono text-[#38BDF8]">Always Accessible</span>
            </div>

            <div className="space-y-2.5">
              {KNOWLEDGE_ARTIFACTS.map((item, idx) => (
                <motion.div
                  key={item.kind}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  className={`p-3.5 rounded-xl border transition-colors ${
                    item.highlighted
                      ? 'border-[#3B82F6]/60 bg-[#0B1428] shadow-[0_0_30px_rgba(37,99,235,0.14)]'
                      : 'border-white/[0.07] bg-[#080D19] hover:border-white/15'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span
                      className={`text-[10px] font-mono tracking-[0.18em] uppercase ${
                        item.highlighted ? 'text-[#38BDF8]' : 'text-[#94A3B8]'
                      }`}
                    >
                      {item.kind}
                    </span>
                    <span className="text-[11px] font-mono text-[#94A3B8]">{item.meta}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#F8FAFC] font-medium">{item.title}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Part 2: The Recall Moment — Question to Original Conversation */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 ring-1 ring-white/[0.1] rounded-2xl bg-[#05080F] p-6 sm:p-8 lg:p-10 shadow-[0_24px_70px_rgba(0,0,0,0.5)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-white/[0.08]">
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#94A3B8]">
              Weeks Later · Ask Your Workspace
            </span>
            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-white/[0.04] border border-white/[0.07]">
              {SAMPLE_QUESTIONS.map((q, idx) => {
                const active = selectedQueryIdx === idx;
                return (
                  <button
                    key={q.query}
                    type="button"
                    onClick={() => setSelectedQueryIdx(idx)}
                    className={`relative px-4 py-1.5 rounded-full text-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B82F6] ${
                      active ? 'text-white font-medium' : 'text-[#94A3B8] hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="memory-recall-pill"
                        aria-hidden="true"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#2563EB]"
                      />
                    )}
                    <span className="relative z-10">
                      {idx === 0 ? 'Deadline decision' : 'Action ownership'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedQueryIdx}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Person Asking */}
              <div className="lg:col-span-5 space-y-2.5">
                <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#94A3B8]">
                  Team Member Asks
                </span>
                <p className="font-heading text-xl sm:text-2xl font-medium text-[#F8FAFC] leading-snug">
                  “{activeRecall.query}”
                </p>
              </div>

              {/* Response + Animated Trace Line Back to Original Conversation */}
              <div className="relative lg:col-span-7 space-y-5 lg:pl-8">
                <motion.div
                  aria-hidden="true"
                  initial={prefersReducedMotion ? { scaleY: 1 } : { scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="hidden lg:block absolute left-0 top-1 bottom-1 w-px origin-top bg-gradient-to-b from-[#3B82F6] via-[#38BDF8]/60 to-transparent"
                />

                <div className="space-y-2">
                  <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#38BDF8]">
                    Talk2Me Response
                  </span>
                  <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                    {activeRecall.answer}
                  </p>
                </div>

                {/* Linked Original Conversation Citation */}
                <div className="rounded-xl border border-[#3B82F6]/35 border-l-2 border-l-[#38BDF8] bg-[#091122] p-4 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                    <span className="text-[#38BDF8]">
                      Original Conversation · {activeRecall.sourceMeeting}
                    </span>
                    <span className="text-[#94A3B8]">{activeRecall.sourceDate}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#CBD5E1] italic leading-relaxed">
                    {activeRecall.sourceQuote}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
