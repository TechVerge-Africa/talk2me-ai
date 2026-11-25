'use client';

import React from 'react';

export function BeliefSection() {
  return (
    <section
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
          Communication technology should adapt to people — not the other way around.
        </h2>

        <p className="mt-10 sm:mt-12 text-lg sm:text-xl lg:text-2xl text-[#94A3B8] max-w-3xl leading-[1.6] font-normal text-pretty">
          Different networks. Different languages. Different environments. One fundamental human need to communicate, understand and be understood.
        </p>
      </div>
    </section>
  );
}
