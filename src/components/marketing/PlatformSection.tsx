'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Hash,
  Home,
  Layout,
  LayoutGrid,
  MessageSquare,
  Mic,
  MonitorUp,
  PhoneOff,
  Pin,
  Sparkles,
  Users,
  Video,
  Wifi,
} from 'lucide-react';

type PlatformPerspective = 'meet' | 'continue' | 'recall';

const PERSPECTIVES: Array<{
  id: PlatformPerspective;
  label: string;
  tagline: string;
}> = [
  {
    id: 'meet',
    label: 'MEET',
    tagline: 'Connect with people in real time.',
  },
  {
    id: 'continue',
    label: 'CONTINUE',
    tagline: 'Keep the conversation going after the meeting.',
  },
  {
    id: 'recall',
    label: 'RECALL',
    tagline: 'Return to decisions, discussions and shared knowledge.',
  },
];

export function PlatformSection() {
  const prefersReducedMotion = useReducedMotion();
  const [perspective, setPerspective] = useState<PlatformPerspective>('meet');

  return (
    <section
      id="platform"
      aria-labelledby="platform-heading"
      className="relative w-full bg-[#070B14] text-[#F8FAFC] py-28 sm:py-36 lg:py-44 border-t border-white/[0.06] scroll-mt-20 overflow-hidden"
    >
      {/* Subtle Photographic Atmosphere Behind Real Product UI */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-20">
        <Image
          src="/images/cinematic/hero-office.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover blur-2xl scale-110 saturate-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070B14] via-[#070B14]/80 to-[#070B14]" />
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-16"
        >
          <div className="max-w-2xl space-y-5">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#38BDF8]">
              08 — The Platform
            </p>
            <h2
              id="platform-heading"
              className="font-heading text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.03em] text-[#F8FAFC] leading-[1.08] text-balance"
            >
              One conversation. A connected workspace.
            </h2>
          </div>

          <Link
            href="/auth"
            className="self-start lg:self-auto group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-sm font-medium text-[#E2E8F0] hover:text-white transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
          >
            <span>Open Talk2Me Workspace</span>
            <ArrowRight
              aria-hidden="true"
              className="size-4 text-[#38BDF8] transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </motion.div>

        {/* Three Perspectives Selector: MEET · CONTINUE · RECALL */}
        <div
          role="tablist"
          aria-label="Talk2Me platform perspectives"
          className="grid grid-cols-1 md:grid-cols-3 border-y border-white/[0.1]"
        >
          {PERSPECTIVES.map((item) => {
            const active = perspective === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setPerspective(item.id)}
                className="relative py-5 sm:py-6 px-4 sm:px-6 text-left transition-colors cursor-pointer hover:bg-white/[0.02] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#3B82F6]"
              >
                {active && (
                  <motion.span
                    layoutId="platform-perspective-underline"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 360, damping: 34 }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#2563EB]"
                  />
                )}
                {active && (
                  <motion.span
                    layoutId="platform-perspective-bg"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 360, damping: 34 }}
                    className="absolute inset-0 bg-white/[0.03] -z-10"
                  />
                )}
                <div
                  className={`text-xs font-mono font-semibold tracking-[0.2em] uppercase transition-colors ${
                    active ? 'text-[#38BDF8]' : 'text-[#94A3B8]'
                  }`}
                >
                  {item.label}
                </div>
                <p
                  className={`mt-1.5 text-sm sm:text-base transition-colors ${
                    active ? 'text-[#F8FAFC] font-medium' : 'text-[#94A3B8]'
                  }`}
                >
                  {item.tagline}
                </p>
              </button>
            );
          })}
        </div>

        {/* Authentic Talk2Me Product Interface Frame */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 rounded-2xl ring-1 ring-white/[0.12] bg-[#0B0F17] shadow-[0_36px_100px_rgba(0,0,0,0.72)] overflow-hidden"
        >
          <AnimatePresence mode="wait">
            {/* MEET: Real Talk2Me Room + Live Transcript Sidebar */}
            {perspective === 'meet' && (
              <motion.div
                key="perspective-meet"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 min-h-[520px] bg-[#202124]"
              >
                {/* Video Stage */}
                <div className="lg:col-span-8 p-4 sm:p-6 flex flex-col justify-between bg-[#181A1F]">
                  {/* Room Top Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="relative flex size-2" aria-hidden="true">
                        {!prefersReducedMotion && (
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        )}
                        <span className="relative inline-flex rounded-full size-2 bg-emerald-400" />
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-white">
                        Weekly Leadership Sync
                      </span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-[11px] font-medium text-emerald-300">
                      <Wifi aria-hidden="true" className="size-3" />
                      <span>Connection Stable · Clear Voice</span>
                    </div>
                  </div>

                  {/* Participant Stage Grid */}
                  <div className="my-5 grid grid-cols-2 gap-3 sm:gap-4 flex-1 min-h-[290px]">
                    {[
                      {
                        initials: 'AM',
                        name: 'Ama Mensah',
                        role: 'Accra · Speaking',
                        speaking: true,
                        tone: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
                      },
                      {
                        initials: 'DK',
                        name: 'David Kamau',
                        role: 'Nairobi',
                        speaking: false,
                        tone: 'bg-cyan-500/15 text-cyan-300 border-white/10',
                      },
                      {
                        initials: 'ZB',
                        name: 'Zainab Bello',
                        role: 'Lagos',
                        speaking: false,
                        tone: 'bg-slate-500/20 text-slate-200 border-white/10',
                      },
                      {
                        initials: 'KB',
                        name: 'Kofi Boateng',
                        role: 'Kumasi · Audio Mode',
                        speaking: false,
                        tone: 'bg-amber-500/15 text-amber-200 border-white/10',
                      },
                    ].map((p) => (
                      <div
                        key={p.name}
                        className={`relative rounded-xl bg-[#202124] border p-4 flex flex-col justify-between transition-shadow ${
                          p.speaking
                            ? 'border-[#3B82F6] ring-1 ring-[#3B82F6]/40 shadow-[0_0_28px_rgba(59,130,246,0.18)]'
                            : 'border-white/[0.08]'
                        }`}
                      >
                        <div className="flex items-center justify-end">
                          <span
                            className={`size-6 rounded-full flex items-center justify-center ${
                              p.speaking ? 'bg-[#2563EB] text-white' : 'bg-white/10 text-white/60'
                            }`}
                          >
                            <Mic aria-hidden="true" className="size-3" />
                          </span>
                        </div>
                        <div className="flex items-center justify-center my-3">
                          <div className="relative">
                            {p.speaking && !prefersReducedMotion && (
                              <motion.span
                                aria-hidden="true"
                                animate={{ scale: [1, 1.24, 1], opacity: [0.55, 0, 0.55] }}
                                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                                className="absolute inset-0 rounded-full border border-[#38BDF8]"
                              />
                            )}
                            <div
                              className={`size-12 sm:size-14 rounded-full border flex items-center justify-center text-sm font-bold ${p.tone}`}
                            >
                              {p.initials}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-white truncate">{p.name}</span>
                          <span className="text-[11px] text-white/50 hidden sm:inline">{p.role}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Real Talk2Me Circular Control Dock */}
                  <div className="pt-2 flex items-center justify-center gap-2.5">
                    <span className="size-10 rounded-full bg-[#3c4043] text-white flex items-center justify-center">
                      <Mic aria-hidden="true" className="size-4" />
                    </span>
                    <span className="size-10 rounded-full bg-[#3c4043] text-white flex items-center justify-center">
                      <Video aria-hidden="true" className="size-4" />
                    </span>
                    <span className="size-10 rounded-full bg-[#3c4043] text-white flex items-center justify-center">
                      <MonitorUp aria-hidden="true" className="size-4" />
                    </span>
                    <span className="size-10 rounded-full bg-[#2563EB] text-white flex items-center justify-center shadow-[0_0_18px_rgba(37,99,235,0.45)]">
                      <Sparkles aria-hidden="true" className="size-4" />
                    </span>
                    <span className="size-10 rounded-full bg-[#3c4043] text-white flex items-center justify-center">
                      <Users aria-hidden="true" className="size-4" />
                    </span>
                    <span className="size-10 rounded-full bg-[#ea4335] text-white flex items-center justify-center">
                      <PhoneOff aria-hidden="true" className="size-4" />
                    </span>
                  </div>
                </div>

                {/* Right Sidebar: Live Transcript */}
                <div className="lg:col-span-4 bg-[#0c0f14] border-t lg:border-t-0 lg:border-l border-white/[0.08] p-5 flex flex-col justify-between">
                  <div>
                    <div className="pb-3.5 mb-4 border-b border-white/[0.08] flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="flex items-end gap-[2px] h-4" aria-hidden="true">
                          {[8, 16, 11, 14].map((h, i) => (
                            <motion.span
                              key={i}
                              style={{ height: `${h}px` }}
                              animate={
                                prefersReducedMotion ? undefined : { scaleY: [0.5, 1.1, 0.65, 1] }
                              }
                              transition={{
                                duration: 1 + i * 0.15,
                                repeat: Infinity,
                                repeatType: 'mirror',
                                ease: 'easeInOut',
                              }}
                              className="w-[2.5px] bg-cyan-400 rounded-full origin-bottom"
                            />
                          ))}
                        </div>
                        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-cyan-300">
                          Live Transcript
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded-full">
                        LIVE
                      </span>
                    </div>

                    <div className="space-y-3.5">
                      {[
                        {
                          speaker: 'Ama Mensah',
                          time: '14:21',
                          text: 'Let’s share the updated onboarding timeline with every regional team before Friday.',
                        },
                        {
                          speaker: 'Kofi Boateng',
                          time: '14:22',
                          text: 'Everything came through clearly here in Kumasi, even while our connection dipped.',
                        },
                        {
                          speaker: 'David Kamau',
                          time: '14:23',
                          text: 'I will post the launch checklist to #regional-launch right after this call.',
                        },
                      ].map((turn) => (
                        <div
                          key={turn.time}
                          className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3.5 space-y-1"
                        >
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-semibold text-white">{turn.speaker}</span>
                            <span className="font-mono text-white/40">{turn.time}</span>
                          </div>
                          <p className="text-xs text-[#CBD5E1] leading-relaxed">{turn.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-white/[0.08] flex items-center justify-between text-[11px] text-[#94A3B8]">
                    <span>Saved to workspace</span>
                    <span className="text-cyan-300 font-mono">Ready to review</span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* CONTINUE: Real Talk2Me Workspace Sidebar + Channel Chat + Action Board */}
            {perspective === 'continue' && (
              <motion.div
                key="perspective-continue"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 min-h-[520px] bg-[#0B0F17]"
              >
                {/* Workspace Navigation Rail */}
                <div className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-slate-800 p-4 space-y-5 bg-[#090D15]">
                  <div className="px-2 py-1.5">
                    <p className="text-xs font-extrabold text-white">Operations Workspace</p>
                    <p className="text-[11px] text-slate-400">Team communication</p>
                  </div>

                  <div className="space-y-1">
                    {[
                      { label: 'Home', icon: Home, active: false },
                      { label: 'Meetings & Syncs', icon: Video, active: false },
                      { label: 'Action Boards', icon: LayoutGrid, active: false },
                      { label: 'Channel Chat', icon: MessageSquare, active: true },
                      { label: 'Visual Canvas', icon: Layout, active: false },
                      { label: 'Talk2Me AI', icon: Sparkles, active: false, pro: true },
                    ].map((nav) => {
                      const Icon = nav.icon;
                      return (
                        <div
                          key={nav.label}
                          className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold ${
                            nav.active ? 'bg-[#2563EB] text-white' : 'text-slate-400'
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <Icon aria-hidden="true" className="size-3.5" />
                            <span>{nav.label}</span>
                          </span>
                          {nav.pro && (
                            <span className="px-1.5 py-0.5 rounded-full bg-cyan-400/20 text-cyan-300 text-[9px] font-bold">
                              PRO
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-3 border-t border-slate-800 space-y-1">
                    <div className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Channels
                    </div>
                    {['general', 'regional-launch', 'campus-teams'].map((ch) => (
                      <div
                        key={ch}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs ${
                          ch === 'regional-launch'
                            ? 'bg-white/10 text-cyan-300 font-bold'
                            : 'text-slate-400'
                        }`}
                      >
                        <Hash aria-hidden="true" className="size-3.5" />
                        <span>{ch}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Channel Chat + Linked Action Board */}
                <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-slate-800">
                  <div className="md:col-span-7 p-5 sm:p-6 flex flex-col justify-between chat-grid-bg">
                    <div>
                      <div className="pb-3.5 mb-5 border-b border-slate-800 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Hash aria-hidden="true" className="size-4 text-cyan-400" />
                          <span className="text-sm font-bold text-white">regional-launch</span>
                        </div>
                        <span className="text-[11px] text-slate-400">
                          Continued from Leadership Sync
                        </span>
                      </div>

                      <div className="space-y-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-[11px]">
                            <span className="font-bold text-slate-200">David Kamau</span>
                            <span className="font-mono text-slate-500">14:28</span>
                          </div>
                          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-3.5 text-xs text-slate-200 leading-relaxed">
                            Meeting wrapped — I’ve added the onboarding tasks to the Action Board so everyone can track progress this week.
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-[11px]">
                            <span className="font-bold text-cyan-300">Talk2Me AI</span>
                            <span className="font-mono text-slate-500">14:28</span>
                          </div>
                          <div className="relative rounded-2xl bg-cyan-950/35 border border-cyan-500/30 p-3.5 text-xs text-cyan-50 leading-relaxed">
                            <span className="absolute -top-2 -right-2 size-5 rounded-full bg-sky-600 text-white flex items-center justify-center">
                              <Pin aria-hidden="true" className="size-2.5" />
                            </span>
                            Summary and action items from <strong>Weekly Leadership Sync</strong> are ready for anyone who missed the call.
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 rounded-xl bg-slate-900/90 border border-slate-800 px-3.5 py-2.5 flex items-center justify-between text-xs text-slate-400">
                      <span>Message #regional-launch or send a voice note...</span>
                      <Mic aria-hidden="true" className="size-4 text-cyan-400" />
                    </div>
                  </div>

                  {/* Linked Workspace Action Board */}
                  <div className="md:col-span-5 p-5 sm:p-6 bg-[#0B0F17] space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                        Action Board
                      </span>
                      <span className="text-[11px] font-mono text-cyan-400">From Meeting</span>
                    </div>

                    {[
                      {
                        title: 'Share updated onboarding timeline',
                        owner: 'Ama Mensah',
                        status: 'In Progress',
                        done: false,
                      },
                      {
                        title: 'Publish launch checklist for regional leads',
                        owner: 'David Kamau',
                        status: 'In Progress',
                        done: false,
                      },
                      {
                        title: 'Confirm Kumasi partner readiness',
                        owner: 'Kofi Boateng',
                        status: 'Done',
                        done: true,
                      },
                    ].map((task) => (
                      <div
                        key={task.title}
                        className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 space-y-1.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs font-semibold text-white leading-snug">
                            {task.title}
                          </p>
                          <CheckCircle2
                            aria-hidden="true"
                            className={`size-4 shrink-0 ${
                              task.done ? 'text-emerald-400' : 'text-slate-600'
                            }`}
                          />
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-slate-400">
                          <span>{task.owner}</span>
                          <span className="font-mono text-slate-300">{task.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* RECALL: Real Talk2Me AI Assistant & Shared Knowledge View */}
            {perspective === 'recall' && (
              <motion.div
                key="perspective-recall"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 min-h-[520px] bg-[#0B0F17]"
              >
                {/* Left: Talk2Me AI Assistant Thread */}
                <div className="lg:col-span-7 p-6 sm:p-8 chat-grid-bg flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800">
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center gap-2 text-lg font-extrabold text-white">
                        <Sparkles aria-hidden="true" className="size-5 text-[#3B82F6]" />
                        <span>Talk2Me AI Assistant</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">
                        Ask questions across past meetings, decisions, and shared team knowledge.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex flex-col items-end">
                        <span className="text-[11px] font-bold text-blue-400 mb-1">You · 09:14</span>
                        <div className="rounded-2xl bg-[#2563EB] text-white px-4 py-3 text-xs sm:text-sm max-w-md">
                          What key decisions were made in our leadership sync?
                        </div>
                      </div>

                      <div className="flex flex-col items-start">
                        <span className="text-[11px] font-bold text-cyan-400 mb-1">
                          Talk2Me AI · 09:14
                        </span>
                        <div className="rounded-2xl bg-cyan-950/40 border border-cyan-500/30 text-cyan-50 p-4 text-xs sm:text-sm leading-relaxed max-w-xl space-y-2">
                          <p>
                            Two decisions were agreed in <strong>Weekly Leadership Sync</strong>:
                          </p>
                          <ol className="list-decimal list-inside space-y-1 text-xs text-slate-200">
                            <li>
                              Share the updated onboarding timeline with all regional teams before Friday (Ama Mensah, 14:21).
                            </li>
                            <li>
                              Track partner readiness items in #regional-launch ahead of next week’s rollout (David Kamau, 14:23).
                            </li>
                          </ol>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Suggestion Chips */}
                  <div className="pt-6 flex flex-wrap items-center gap-2">
                    {[
                      'Summarize key meeting decisions',
                      'List active action items',
                      'What are open questions?',
                    ].map((chip) => (
                      <span
                        key={chip}
                        className="px-3 py-1.5 rounded-full bg-blue-950/50 border border-blue-800/50 text-[11px] font-medium text-blue-200"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Saved Workspace Knowledge */}
                <div className="lg:col-span-5 p-6 sm:p-8 bg-[#090D15] space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                      Shared Knowledge
                    </span>
                    <span className="text-[11px] font-mono text-cyan-400">Saved Automatically</span>
                  </div>

                  {[
                    {
                      category: 'Decision',
                      title: 'Onboarding timeline shared with regional leads by Friday',
                      tags: ['#regional-launch', '#timeline'],
                      source: 'From Meeting · 14:21',
                    },
                    {
                      category: 'Update',
                      title: 'Kumasi partner teams confirmed ready for rollout',
                      tags: ['#campus-teams', '#readiness'],
                      source: 'From Meeting · 14:22',
                    },
                    {
                      category: 'Action Item',
                      title: 'Publish launch checklist for partner teams',
                      tags: ['#operations', '#launch'],
                      source: 'From Meeting · 14:23',
                    },
                  ].map((mem) => (
                    <div
                      key={mem.title}
                      className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2"
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider">
                        <span className="px-2 py-0.5 rounded bg-blue-500/15 text-cyan-300 border border-blue-500/25">
                          {mem.category}
                        </span>
                        <span className="text-slate-400">{mem.source}</span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-white">{mem.title}</p>
                      <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
                        {mem.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
