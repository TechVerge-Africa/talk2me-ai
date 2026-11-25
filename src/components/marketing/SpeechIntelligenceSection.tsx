'use client';

import React, { useState } from 'react';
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

export function SpeechIntelligenceSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SPEECH_MOMENTS[activeIdx] || SPEECH_MOMENTS[0];

  return (
    <section
      id="speech-intelligence"
      aria-labelledby="speech-intelligence-heading"
      className="relative w-full bg-[#05080F] text-[#F8FAFC] py-28 sm:py-36 lg:py-44 border-t border-white/[0.06] scroll-mt-20"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Copy */}
        <div className="max-w-3xl mb-14 sm:mb-18 space-y-5">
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
        </div>

        {/* Human Cinematic Reel with Restrained Transcription Telemetry */}
        <div className="relative w-full aspect-[16/10] sm:aspect-[21/10] min-h-[430px] rounded-sm overflow-hidden border border-white/[0.1] bg-[#080E1C]">
          <CinematicSequence
            scenes={SPEECH_MOMENTS.map((m) => m.scene)}
            intervalMs={5600}
            showNetworkSignal={false}
            activeIndexOverride={undefined}
            onSceneChange={setActiveIdx}
            className="absolute inset-0 h-full w-full"
            overlayClassName="bg-[linear-gradient(180deg,rgba(5,8,15,0.45)_0%,rgba(5,8,15,0.18)_42%,rgba(5,8,15,0.88)_100%)]"
          />

          {/* Subtle Minimal Telemetry (Not giant dashboard UI) */}
          <div className="relative z-10 h-full min-h-[430px] p-5 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div className="max-w-md bg-[#05080F]/72 backdrop-blur-xs border-l-2 border-[#38BDF8] px-4 py-3 font-mono text-xs space-y-1">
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
            </div>

            {/* Bottom Spoken Utterance + Scene Switcher */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-8">
              <div className="max-w-2xl space-y-2">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#94A3B8]">
                  {current.speaker}
                </p>
                <p className="font-heading text-lg sm:text-2xl font-medium text-[#F8FAFC] leading-snug">
                  {current.utterance}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0" role="group" aria-label="Speech scenes">
                {SPEECH_MOMENTS.map((item, idx) => (
                  <button
                    key={item.scene.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`View scene ${idx + 1}: ${item.contextProfile}`}
                    className="py-2 px-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
                  >
                    <span
                      className={`block h-[2px] transition-all duration-300 ${
                        idx === activeIdx ? 'w-8 bg-[#38BDF8]' : 'w-4 bg-white/30 hover:bg-white/55'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
