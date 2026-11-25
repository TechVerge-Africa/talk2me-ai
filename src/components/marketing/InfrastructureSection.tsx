'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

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
        <div className="max-w-3xl mb-16 sm:mb-20 space-y-5">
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
        </div>

        {/* Main Split: Clean Data-Centre Imagery + Minimal Technical Illustration */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Clean Data Centre Visual Transitioning to Organisation Space */}
          <div className="lg:col-span-7 relative min-h-[360px] sm:min-h-[460px] rounded-sm overflow-hidden border border-white/[0.1] bg-[#070C17]">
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
              <div className="max-w-lg space-y-1.5">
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
              </div>
            </div>
          </div>

          {/* Right: Minimal Technical Illustration */}
          <div className="lg:col-span-5 border border-white/[0.1] rounded-sm bg-[#070B14] p-7 sm:p-9 flex flex-col justify-between">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#94A3B8]">
              Deployment Choice
            </div>

            {/* Clean Code-Built Tree Diagram */}
            <div className="my-12 flex flex-col items-center">
              {/* Root Node: TALK2ME */}
              <div className="px-6 py-2.5 border border-white/25 bg-[#0B1222] text-xs font-mono font-semibold tracking-[0.24em] text-[#F8FAFC]">
                TALK2ME
              </div>

              {/* Stem & Horizontal Connector */}
              <div aria-hidden="true" className="w-px h-8 bg-white/25" />
              <div aria-hidden="true" className="w-3/5 h-px bg-white/25 relative">
                <span className="absolute left-0 top-0 w-px h-7 bg-white/25" />
                <span className="absolute right-0 top-0 w-px h-7 bg-white/25" />
              </div>

              {/* Branches */}
              <div className="mt-7 grid grid-cols-2 gap-4 w-full">
                <button
                  type="button"
                  onClick={() => setSelectedMode('cloud')}
                  className={`p-4 sm:p-5 rounded-sm border text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B82F6] ${
                    selectedMode === 'cloud'
                      ? 'border-[#3B82F6] bg-[#0B162C]'
                      : 'border-white/[0.1] bg-[#05080F] hover:border-white/25'
                  }`}
                >
                  <div className="text-[11px] font-mono font-semibold tracking-[0.14em] uppercase text-[#F8FAFC]">
                    MANAGED CLOUD
                  </div>
                  <div className="mt-1.5 text-xs text-[#94A3B8]">We operate it</div>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedMode('self-hosted')}
                  className={`p-4 sm:p-5 rounded-sm border text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B82F6] ${
                    selectedMode === 'self-hosted'
                      ? 'border-[#3B82F6] bg-[#0B162C]'
                      : 'border-white/[0.1] bg-[#05080F] hover:border-white/25'
                  }`}
                >
                  <div className="text-[11px] font-mono font-semibold tracking-[0.14em] uppercase text-[#F8FAFC]">
                    SELF-HOSTED
                  </div>
                  <div className="mt-1.5 text-xs text-[#94A3B8]">You control it</div>
                </button>
              </div>
            </div>

            <p className="pt-6 border-t border-white/[0.08] text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
              Choose the simplicity of a managed workspace or keep full ownership in your own environment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
