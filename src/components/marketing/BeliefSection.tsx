'use client';

import React, { useRef } from 'react';
import { motion, MotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const BELIEF_HEADLINE =
  'Communication technology should adapt to people — not the other way around.';
const BELIEF_WORDS = BELIEF_HEADLINE.split(' ');

function ScrollWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / total) * 0.78;
  const end = start + 0.22;
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.27em] will-change-[opacity]">
      {word}
    </motion.span>
  );
}

export function BeliefSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'end 0.5'],
  });

  return (
    <section
      ref={sectionRef}
      id="belief"
      aria-labelledby="belief-heading"
      className="relative w-full bg-[#04060C] text-[#F8FAFC] py-32 sm:py-44 lg:py-56 border-t border-white/[0.06] scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
        <p className="text-xs font-mono uppercase tracking-[0.24em] text-[#94A3B8] mb-10">
          10 — Our Belief
        </p>

        <h2
          id="belief-heading"
          className="font-heading text-3xl sm:text-5xl lg:text-[4rem] font-semibold tracking-[-0.035em] text-[#F8FAFC] leading-[1.08] text-balance"
        >
          {prefersReducedMotion ? (
            BELIEF_HEADLINE
          ) : (
            <>
              <span className="sr-only">{BELIEF_HEADLINE}</span>
              <span aria-hidden="true">
                {BELIEF_WORDS.map((word, idx) => (
                  <ScrollWord
                    key={`${word}-${idx}`}
                    word={word}
                    index={idx}
                    total={BELIEF_WORDS.length}
                    progress={scrollYProgress}
                  />
                ))}
              </span>
            </>
          )}
        </h2>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 sm:mt-12 text-lg sm:text-xl lg:text-2xl text-[#94A3B8] max-w-3xl leading-[1.6] font-normal text-pretty"
        >
          Different networks. Different languages. Different environments. One fundamental human need to communicate, understand and be understood.
        </motion.p>
      </div>
    </section>
  );
}
