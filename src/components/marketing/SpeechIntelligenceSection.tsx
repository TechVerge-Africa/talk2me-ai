'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CinematicScene, CinematicSequence } from './CinematicSequence';

interface SpeechMoment {
  scene: CinematicScene;
  audioMode: string;
  recognitionState: string;
  contextProfile: string;
  utterance: string;
  speaker: string;
}

const SPEECH_MOMENTS: SpeechMoment[] = [
  {
    scene: {
      id: 'speech-ghana',
      src: '/images/cinematic/speech-ghana-meeting.jpg',
      alt: 'A Ghanaian executive speaking naturally in an Accra boardroom meeting',
      motionFrom: { scale: 1.01, x: '0%', y: '0%' },
      motionTo: { scale: 1.055, x: '-1%', y: '-0.5%' },
    },
    audioMode: 'Natural conversation',
    recognitionState: 'Speech detected',
    contextProfile: 'Ghanaian English · Context-aware recognition',
    speaker: 'Leadership Meeting · Accra',
    utterance:
      '“Let’s align the regional rollout with the Kumasi and Takoradi teams before Monday morning.”',
  },
  {
    scene: {
      id: 'speech-bilingual',
      src: '/images/cinematic/problem-understanding.jpg',
      alt: 'Two colleagues speaking naturally in candid conversation',
      motionFrom: { scale: 1.04, x: '-0.8%', y: '0%' },
      motionTo: { scale: 1.0, x: '0.6%', y: '-0.4%' },
    },
    audioMode: 'Natural conversation',
    recognitionState: 'Speech detected',
    contextProfile: 'West African English · Local expressions understood',
    speaker: 'Team Discussion · Lagos — Accra',
    utterance:
      '“No wahala on the timeline — the updated proposal is ready for everyone to review today.”',
  },
  {
    scene: {
      id: 'speech-lecture',
      src: '/images/cinematic/sector-education.jpg',
      alt: 'A lecturer explaining concepts to university students in a seminar commons',
      motionFrom: { scale: 1.01, x: '0.6%', y: '0%' },
      motionTo: { scale: 1.055, x: '-0.6%', y: '-0.6%' },
    },
    audioMode: 'Classroom discussion',
    recognitionState: 'Speech detected',
    contextProfile: 'University Lecture · Clear transcription',
    speaker: 'Graduate Seminar · Campus Commons',
    utterance:
      '“When we design around real communities first, adoption follows naturally across every region.”',
  },
  {
    scene: {
      id: 'speech-group',
      src: '/images/cinematic/speech-collaboration.jpg',
      alt: 'Three African colleagues collaborating in a sunlit modern studio workspace',
      motionFrom: { scale: 1.02, x: '-0.5%', y: '0.4%' },
      motionTo: { scale: 1.06, x: '0.8%', y: '-0.4%' },
    },
    audioMode: 'Group collaboration',
    recognitionState: 'Speech detected',
    contextProfile: 'Multi-speaker conversation · Natural flow',
    speaker: 'Project Review · Nairobi Studio',
    utterance:
      '“Everyone has a clear next step before we meet again on Thursday morning.”',
  },
];

const SCENE_DURATION_MS = 5600;

export function SpeechIntelligenceSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SPEECH_MOMENTS.length);
    }, SCENE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [activeIdx, prefersReducedMotion]);

  const current = SPEECH_MOMENTS[activeIdx] || SPEECH_MOMENTS[0];

  return (
    <section
      id="speech-intelligence"
      aria-labelledby="speech-intelligence-heading"
      className="relative w-full bg-[#05080F] text-[#F8FAFC] py-28 sm:py-36 lg:py-44 border-t border-white/[0.06] scroll-mt-20"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Copy */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-14 sm:mb-18 space-y-5"
        >
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#38BDF8]">
            05 — Speech Intelligence
          </p>
          <h2
            id="speech-intelligence-heading"
            className="font-heading text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.03em] text-[#F8FAFC] leading-[1.08] text-balance"
          >
            Technology should understand how people actually speak.
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed text-pretty">
            Africa is home to thousands of languages, accents and ways of communicating. We&apos;re building communication technology that moves beyond rigid speech recognition to better understand the people using it.
          </p>
        </motion.div>

        {/* Human Cinematic Reel with Animated Transcription Telemetry */}
        <motion.div
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, scale: 0.97, clipPath: 'inset(4% 2% 4% 2% round 16px)' }
          }
          whileInView={{
            opacity: 1,
            scale: 1,
            clipPath: 'inset(0% 0% 0% 0% round 16px)',
          }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full aspect-[16/10] sm:aspect-[21/10] min-h-[430px] rounded-2xl overflow-hidden ring-1 ring-white/[0.1] bg-[#080E1C] shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
        >
          <CinematicSequence
            scenes={SPEECH_MOMENTS.map((m) => m.scene)}
            intervalMs={SCENE_DURATION_MS}
            showNetworkSignal={false}
            activeIndexOverride={activeIdx}
            className="absolute inset-0 h-full w-full"
            overlayClassName="bg-[linear-gradient(180deg,rgba(5,8,15,0.48)_0%,rgba(5,8,15,0.16)_42%,rgba(5,8,15,0.9)_100%)]"
          />

          {/* Subtle Minimal Telemetry */}
          <div className="relative z-10 h-full min-h-[430px] p-5 sm:p-8 lg:p-10 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.scene.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: 6 }}
                transition={{ duration: 0.32, ease: 'easeOut' }}
                className="max-w-md rounded-r-xl bg-[#05080F]/76 backdrop-blur-md border-l-2 border-[#38BDF8] px-4 py-3 font-mono text-xs space-y-1 shadow-lg"
              >
                <div className="text-[#CBD5E1]">
                  <span className="text-[#94A3B8]">Audio:</span> {current.audioMode}
                </div>
                <div className="text-[#CBD5E1]">
                  <span className="text-[#94A3B8]">Recognition:</span> {current.recognitionState}
                </div>
                <div className="text-[#F8FAFC]">
                  <span className="text-[#94A3B8]">Context:</span>{' '}
                  <span className="text-[#38BDF8]">{current.contextProfile}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bottom Spoken Utterance + Timed Progress Bars */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.scene.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8, filter: 'blur(3px)' }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="max-w-2xl space-y-2"
                >
                  <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#94A3B8]">
                    {current.speaker}
                  </p>
                  <p className="font-heading text-lg sm:text-2xl font-medium text-[#F8FAFC] leading-snug">
                    {current.utterance}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center gap-2.5 shrink-0" role="group" aria-label="Speech scenes">
                {SPEECH_MOMENTS.map((item, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={item.scene.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`View scene ${idx + 1}: ${item.contextProfile}`}
                      className="py-2 px-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
                    >
                      <span
                        className={`relative block h-[2.5px] rounded-full overflow-hidden transition-all duration-300 ${
                          isActive ? 'w-10 bg-white/20' : 'w-4 bg-white/25 hover:bg-white/50'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            key={`fill-${item.scene.id}`}
                            initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration: prefersReducedMotion ? 0 : SCENE_DURATION_MS / 1000,
                              ease: 'linear',
                            }}
                            className="absolute inset-0 origin-left bg-[#38BDF8]"
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
