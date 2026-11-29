'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

type DeploymentMode = 'cloud' | 'self-hosted';

export function InfrastructureSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedMode, setSelectedMode] = useState<DeploymentMode>('self-hosted');

  return (
    <section
      id="infrastructure"
      aria-labelledby="infrastructure-heading"
      className="relative w-full bg-[#05080F] text-[#F8FAFC] py-28 sm:py-36 lg:py-44 border-t border-white/[0.06] scroll-mt-20"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-16 sm:mb-20 space-y-5"
        >
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#38BDF8]">
            07 — Your Infrastructure. Your Control.
          </p>
          <h2
            id="infrastructure-heading"
            className="font-heading text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.03em] text-[#F8FAFC] leading-[1.08] text-balance"
          >
            Communication infrastructure that belongs where you need it.
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed text-pretty">
            Every organisation is different. Talk2Me is being designed to support managed deployments and self-hosted environments, giving organisations greater control over their communication infrastructure and data.
          </p>
        </motion.div>

        {/* Main Split: Clean Data-Centre Imagery + Animated Routing Topology */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Clean Data Centre Visual Transitioning to Organisation Space */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative min-h-[360px] sm:min-h-[460px] rounded-2xl overflow-hidden ring-1 ring-white/[0.1] bg-[#070C17] shadow-[0_28px_80px_rgba(0,0,0,0.6)]"
          >
            <motion.div
              initial={prefersReducedMotion ? { scale: 1 } : { scale: 1.01 }}
              whileInView={prefersReducedMotion ? { scale: 1 } : { scale: 1.055 }}
              viewport={{ once: false, amount: 0.35 }}
              transition={{ duration: 11, ease: 'linear' }}
              className="relative h-full w-full min-h-[360px] sm:min-h-[460px]"
            >
              <Image
                src="/images/cinematic/infrastructure-datacenter.jpg"
                alt="Clean architectural corridor of modern matte-black server racks"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover brightness-[0.84] contrast-[1.06] saturate-[0.85]"
              />
            </motion.div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05080F]/95 via-[#05080F]/25 to-[#05080F]/35"
            />

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedMode}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  className="max-w-lg space-y-1.5"
                >
                  <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#38BDF8]">
                    {selectedMode === 'self-hosted'
                      ? 'Organisation-Controlled Environment'
                      : 'Managed Cloud'}
                  </p>
                  <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                    {selectedMode === 'self-hosted'
                      ? 'Host Talk2Me within your own environment to keep conversations and institutional knowledge where your policies require.'
                      : 'Start immediately on managed infrastructure operated and maintained by Talk2Me.'}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Right: Interactive Animated Routing Diagram */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 ring-1 ring-white/[0.1] rounded-2xl bg-[#070B14] p-7 sm:p-9 flex flex-col justify-between shadow-[0_24px_70px_rgba(0,0,0,0.5)]"
          >
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#94A3B8]">
              Deployment Choice
            </div>

            {/* Clean Animated SVG Circuit + Branch Cards */}
            <div className="my-10 flex flex-col items-center w-full">
              {/* Root Node: TALK2ME */}
              <div className="px-7 py-2.5 rounded-lg border border-white/25 bg-[#0B1222] text-xs font-mono font-semibold tracking-[0.24em] text-[#F8FAFC] shadow-[0_0_24px_rgba(56,189,248,0.12)]">
                TALK2ME
              </div>

              {/* Animated SVG Branch Connector */}
              <svg
                aria-hidden="true"
                viewBox="0 0 320 68"
                fill="none"
                className="w-full max-w-[320px] h-16 overflow-visible"
              >
                {/* Base structural rails */}
                <path
                  d="M 160 0 L 160 28 L 72 28 L 72 68"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="1.25"
                />
                <path
                  d="M 160 0 L 160 28 L 248 28 L 248 68"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="1.25"
                />

                {/* Active electric-blue signal trace */}
                <motion.path
                  key={selectedMode}
                  d={
                    selectedMode === 'cloud'
                      ? 'M 160 0 L 160 28 L 72 28 L 72 68'
                      : 'M 160 0 L 160 28 L 248 28 L 248 68'
                  }
                  stroke="#38BDF8"
                  strokeWidth="1.75"
                  initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>

              {/* Branches */}
              <div className="grid grid-cols-2 gap-4 w-full">
                <button
                  type="button"
                  onClick={() => setSelectedMode('cloud')}
                  className="relative p-4 sm:p-5 rounded-xl border border-white/[0.1] bg-[#05080F] hover:border-white/25 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
                >
                  {selectedMode === 'cloud' && (
                    <motion.span
                      layoutId="infra-mode-frame"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl border border-[#38BDF8] bg-[#0B162C] shadow-[0_0_30px_rgba(56,189,248,0.14)]"
                    />
                  )}
                  <div className="relative z-10">
                    <div className="text-[11px] font-mono font-semibold tracking-[0.14em] uppercase text-[#F8FAFC]">
                      MANAGED CLOUD
                    </div>
                    <div className="mt-1.5 text-xs text-[#94A3B8]">We operate it</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedMode('self-hosted')}
                  className="relative p-4 sm:p-5 rounded-xl border border-white/[0.1] bg-[#05080F] hover:border-white/25 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
                >
                  {selectedMode === 'self-hosted' && (
                    <motion.span
                      layoutId="infra-mode-frame"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl border border-[#38BDF8] bg-[#0B162C] shadow-[0_0_30px_rgba(56,189,248,0.14)]"
                    />
                  )}
                  <div className="relative z-10">
                    <div className="text-[11px] font-mono font-semibold tracking-[0.14em] uppercase text-[#F8FAFC]">
                      SELF-HOSTED
                    </div>
                    <div className="mt-1.5 text-xs text-[#94A3B8]">You control it</div>
                  </div>
                </button>
              </div>
            </div>

            <p className="pt-6 border-t border-white/[0.08] text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
              Choose the simplicity of a managed workspace or keep full ownership in your own environment.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
