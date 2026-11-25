'use client';

import React, { useState } from 'react';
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
  const [selectedQueryIdx, setSelectedQueryIdx] = useState(0);
  const activeRecall = SAMPLE_QUESTIONS[selectedQueryIdx];

  return (
    <section
      id="organisational-memory"
      aria-labelledby="memory-heading"
      className="relative w-full bg-[#070C17] text-[#F8FAFC] py-28 sm:py-36 lg:py-44 border-t border-white/[0.06] scroll-mt-20"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Conceptual & Emotional Header */}
        <div className="max-w-3xl mx-auto text-center space-y-6 mb-16 sm:mb-20">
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
        </div>

        {/* Visual Pipeline: CONVERSATION → UNDERSTANDING → KNOWLEDGE → MEMORY */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 py-4 mb-12 border-y border-white/[0.08] text-[11px] sm:text-xs font-mono tracking-[0.18em] uppercase text-[#CBD5E1]">
          <span className="text-[#F8FAFC]">CONVERSATION</span>
          <ArrowRight aria-hidden="true" className="size-3.5 text-[#3B82F6]" />
          <span>UNDERSTANDING</span>
          <ArrowRight aria-hidden="true" className="size-3.5 text-[#3B82F6]" />
          <span>KNOWLEDGE</span>
          <ArrowRight aria-hidden="true" className="size-3.5 text-[#3B82F6]" />
          <span className="text-[#38BDF8]">MEMORY</span>
        </div>

        {/* Part 1: Cinematic Meeting Transforming Into Persistent Knowledge Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-white/[0.1] rounded-sm overflow-hidden bg-[#05080F]">
          {/* Left: Live Meeting Visual */}
          <div className="relative lg:col-span-6 min-h-[340px] sm:min-h-[440px]">
            <CinematicSequence
              scenes={MEMORY_SCENES}
              intervalMs={6400}
              showNetworkSignal
              signalIntensity="subtle"
              className="absolute inset-0 h-full w-full"
              overlayClassName="bg-gradient-to-t lg:bg-gradient-to-r from-[#05080F]/30 via-[#05080F]/40 to-[#05080F]"
            />
            <div className="relative z-10 h-full p-6 sm:p-8 flex flex-col justify-between">
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#CBD5E1]">
                Live Meeting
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

            <div className="space-y-3">
              {KNOWLEDGE_ARTIFACTS.map((item) => (
                <div
                  key={item.kind}
                  className={`p-3.5 rounded-sm border transition-colors ${
                    item.highlighted
                      ? 'border-[#3B82F6]/60 bg-[#0B1428]'
                      : 'border-white/[0.07] bg-[#080D19]'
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
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Part 2: The Recall Moment — Question to Original Conversation */}
        <div className="mt-8 border border-white/[0.1] rounded-sm bg-[#05080F] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-white/[0.08]">
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#94A3B8]">
              Weeks Later · Ask Your Workspace
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {SAMPLE_QUESTIONS.map((q, idx) => (
                <button
                  key={q.query}
                  type="button"
                  onClick={() => setSelectedQueryIdx(idx)}
                  className={`px-3 py-1.5 rounded-full text-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B82F6] ${
                    selectedQueryIdx === idx
                      ? 'bg-[#2563EB] text-white font-medium'
                      : 'bg-white/[0.05] text-[#94A3B8] hover:text-white'
                  }`}
                >
                  {idx === 0 ? 'Deadline decision' : 'Action ownership'}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Person Asking */}
            <div className="lg:col-span-5 space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#94A3B8]">
                Team Member Asks
              </span>
              <p className="font-heading text-xl sm:text-2xl font-medium text-[#F8FAFC] leading-snug">
                “{activeRecall.query}”
              </p>
            </div>

            {/* Response + Visual Trace Back to Original Conversation */}
            <div className="lg:col-span-7 space-y-5 lg:border-l lg:border-white/[0.1] lg:pl-8">
              <div className="space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#38BDF8]">
                  Talk2Me Response
                </span>
                <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                  {activeRecall.answer}
                </p>
              </div>

              {/* Linked Original Conversation Citation */}
              <div className="border-l-2 border-[#3B82F6] bg-[#091122] p-4 space-y-1.5">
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
          </div>
        </div>
      </div>
    </section>
  );
}
