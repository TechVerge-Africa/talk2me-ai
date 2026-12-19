'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, AudioLines, Captions, Check, Radio } from 'lucide-react';
import { useAuth } from '@/features/auth/use-auth';
import { SessionVerifyingLoader, useDebouncedLoader } from '@/packages/ui/workspace-loader';
import { LuumLogo } from '@/components/marketing/LuumLogo';

const capabilities = [
  {
    icon: Radio,
    title: 'Stay connected when networks change',
    text: 'LUUM adapts the meeting as bandwidth shifts, helping keep voices and captions clear when a connection becomes unreliable.',
  },
  {
    icon: AudioLines,
    title: 'Be understood in your own voice',
    text: 'Live captions are built for natural speech, regional accents and multilingual conversations, including African languages.',
  },
  {
    icon: Captions,
    title: 'Keep what matters after the meeting',
    text: 'Searchable transcripts, meeting summaries and action items help your team return to decisions and follow through.',
  },
];

export default function LandingPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (!loading && user) router.replace('/dashboard');
  }, [user, loading, router]);

  const showSessionLoader = useDebouncedLoader(loading || Boolean(user), 180);
  if (loading || user) {
    return showSessionLoader ? <SessionVerifyingLoader /> : <div className="min-h-dvh bg-[#F7F7F4]" />;
  }

  return (
    <main id="main-content" style={{ '--font-sans': "'LuumClash', ui-sans-serif, system-ui, sans-serif", '--font-heading': "'LuumClash', ui-sans-serif, system-ui, sans-serif" } as React.CSSProperties} className="font-sans min-h-svh bg-[#F7F7F4] text-[#17221E] selection:bg-[#CDE8D7] selection:text-[#17221E]">
      <section className="mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8 sm:pb-28 sm:pt-36 lg:px-12 lg:pt-40">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.88fr] lg:gap-20">
          <div className="max-w-2xl">
            <p className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#426453]">
              <span className="size-2 rounded-full bg-[#4C8062]" />
              LUUM AI · Communication for everyone
            </p>
            <h1 className="font-heading text-[clamp(3rem,7vw,5.7rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[#17221E]">
              Communication that works the way people do.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-[#5B655F] sm:text-xl sm:leading-9">
              LUUM AI helps teams stay connected on unreliable networks, understand natural speech across accents and languages, and keep decisions from getting lost after a meeting.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/auth" className="luum-button group inline-flex min-h-13 items-center justify-center gap-3 bg-[#244B36] px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-[#193D2B]">
                Try LUUM AI <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link href="#how-it-works" className="luum-button inline-flex min-h-13 items-center justify-center border-[#9DA99F] bg-transparent px-6 py-3.5 text-[15px] font-semibold text-[#26352C] shadow-[3px_4px_0_0_#D8DDD7] hover:bg-white">
                See how it works
              </Link>
            </div>
            <p className="mt-5 text-sm text-[#737C75]">Meet, understand and remember — in one workspace.</p>
          </div>

          <div aria-label="Example LUUM AI meeting" className="relative mx-auto w-full max-w-[530px]">
            <div className="overflow-hidden rounded-2xl border border-[#DFE3DC] bg-white shadow-[0_22px_60px_rgba(31,48,37,0.09)]">
              <div className="flex items-center justify-between border-b border-[#E9ECE7] px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <span className="size-2 rounded-full bg-[#4C8062]" />
                  <span className="text-sm font-semibold text-[#28362D]">Weekly team meeting</span>
                </div>
                <span className="text-xs text-[#788179]">00:24:18</span>
              </div>
              <div className="grid grid-cols-2 gap-3 bg-[#F2F4F0] p-4 sm:gap-4 sm:p-5">
                <div className="flex aspect-[1.16] flex-col justify-between rounded-xl bg-[#D9E3DC] p-4">
                  <div className="flex size-10 items-center justify-center rounded-full bg-[#74917D] text-sm font-semibold text-white">AM</div>
                  <span className="text-sm font-medium text-[#26352C]">Ama Mensah</span>
                </div>
                <div className="flex aspect-[1.16] flex-col justify-between rounded-xl bg-[#E8DFD3] p-4">
                  <div className="flex size-10 items-center justify-center rounded-full bg-[#A98564] text-sm font-semibold text-white">JK</div>
                  <span className="text-sm font-medium text-[#39332C]">Jo Kwarteng</span>
                </div>
              </div>
              <div className="px-5 pb-5 pt-2 sm:px-6 sm:pb-6">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-[0.11em] text-[#7A847C]">Live captions</p>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#4C8062]"><span className="size-1.5 rounded-full bg-[#4C8062]" /> Listening</span>
                </div>
                <p className="text-[15px] leading-6 text-[#36423A]">“Let’s confirm the delivery dates, then I can share the updated plan with everyone.”</p>
                <div className="mt-5 flex items-center gap-2 border-t border-[#E9ECE7] pt-4 text-xs text-[#737C75]">
                  <Check className="size-3.5 text-[#4C8062]" /> Captions stay with the meeting notes
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-20 border-y border-[#E5E8E2] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#426453]">Meet · Understand · Remember</p>
            <h2 className="mt-4 font-heading text-3xl font-semibold tracking-[-0.025em] text-[#17221E] sm:text-4xl">Technology should adapt to people.</h2>
            <p className="mt-4 text-base leading-7 text-[#68716B]">From a changing connection to a changing language, LUUM keeps the focus on what people are saying and what the team needs to do next.</p>
          </div>
          <div className="mt-12 grid gap-8 border-t border-[#E9ECE7] pt-8 md:grid-cols-3 md:gap-10">
            {capabilities.map(({ icon: Icon, title, text }, index) => (
              <article key={title} className="max-w-sm">
                <div className="flex size-10 items-center justify-center rounded-lg bg-[#EEF3EE] text-[#426453]"><Icon className="size-5" strokeWidth={1.8} /></div>
                <p className="mt-6 text-xs font-semibold tracking-[0.12em] text-[#859087]">0{index + 1}</p>
                <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-[#26352C]">{title}</h3>
                <p className="mt-2 text-[15px] leading-7 text-[#68716B]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-16 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-20 lg:px-12">
        <div><h2 className="font-heading text-2xl font-semibold tracking-[-0.035em] text-[#17221E] sm:text-3xl">Every conversation should move something forward.</h2><p className="mt-2 text-[#68716B]">Keep people connected, understood and in the loop.</p></div>
        <Link href="/auth" className="luum-button group inline-flex min-h-12 shrink-0 items-center justify-center gap-3 self-start bg-[#244B36] px-5 py-3 text-sm font-semibold text-white hover:bg-[#193D2B] sm:self-auto">Try LUUM AI <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" /></Link>
      </section>

      <footer className="border-t border-[#E5E8E2] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 text-sm text-[#737C75] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <Link href="/" aria-label="LUUM AI home" className="inline-flex items-center"><LuumLogo size="sm" theme="light" /></Link>
          <nav aria-label="Footer" className="flex gap-6"><Link className="hover:text-[#26352C]" href="/resources">Resources</Link><Link className="hover:text-[#26352C]" href="/docs">Documentation</Link><Link className="hover:text-[#26352C]" href="/auth">Sign in</Link></nav>
          <p>© {new Date().getFullYear()} LUUM AI</p>
        </div>
      </footer>
    </main>
  );
}
