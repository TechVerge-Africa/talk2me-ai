'use client';

import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { LuumLogo } from '@/components/marketing/LuumLogo';

interface WorkspaceLoadingShellProps {
  statusMessage?: string;
}

const DEFAULT_STAGES = [
  { text: 'Connecting to your account', hint: 'Checking your workspace access' },
  { text: 'Loading your teams and meetings', hint: 'Gathering recent activity' },
  { text: 'Finishing up', hint: 'Your workspace is nearly ready' },
];

function LoadingIndicator() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.span
      aria-hidden="true"
      animate={prefersReducedMotion ? undefined : { rotate: 360 }}
      transition={{ duration: 1, ease: 'linear', repeat: Infinity }}
      className="inline-block size-7 shrink-0 rounded-full border-2 border-indigo-100 border-t-primary"
    />
  );
}

/** A restrained dashboard shell shown while account and workspace data load. */
export function WorkspaceLoadingShell({ statusMessage }: WorkspaceLoadingShellProps) {
  const [stageIndex, setStageIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (statusMessage) return;

    const secondStage = window.setTimeout(() => setStageIndex(1), 1400);
    const finalStage = window.setTimeout(() => setStageIndex(2), 3200);
    return () => {
      window.clearTimeout(secondStage);
      window.clearTimeout(finalStage);
    };
  }, [statusMessage]);

  const currentStage = statusMessage
    ? { text: statusMessage, hint: 'This should only take a moment' }
    : DEFAULT_STAGES[stageIndex];

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Preparing your LUUM workspace"
      className="relative min-h-dvh overflow-hidden bg-background font-sans text-foreground"
    >
      <header className="relative z-10 flex h-[68px] items-center justify-between border-b border-border bg-card px-5 sm:px-8">
        <LuumLogo size="sm" theme="auto" priority />
      </header>

      <main aria-hidden="true" className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-2.5">
            <div className="h-7 w-48 rounded-md bg-slate-200 dark:bg-slate-800 motion-safe:animate-pulse sm:w-64" />
            <div className="h-3.5 w-56 rounded bg-slate-100 dark:bg-slate-800 motion-safe:animate-pulse sm:w-80" />
          </div>
          <div className="hidden h-10 w-36 rounded-full border border-border bg-card motion-safe:animate-pulse sm:block" />
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div key={item} className="rounded-xl border border-border bg-card p-5">
              <div className="size-9 rounded-lg bg-secondary motion-safe:animate-pulse" />
              <div className="mt-5 h-4 w-32 rounded bg-slate-200 dark:bg-slate-800 motion-safe:animate-pulse" />
              <div className="mt-2 h-3 w-48 max-w-full rounded bg-slate-100 dark:bg-slate-800 motion-safe:animate-pulse" />
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-border bg-card p-5 sm:p-6">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div className="h-4 w-36 rounded bg-slate-200 dark:bg-slate-800 motion-safe:animate-pulse" />
            <div className="h-7 w-20 rounded-lg bg-slate-100 dark:bg-slate-800 motion-safe:animate-pulse" />
          </div>
          <div className="divide-y divide-border">
            {[0, 1, 2].map((item) => (
              <div key={item} className="flex h-[68px] items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3">
                    <div className="size-9 shrink-0 rounded-lg bg-secondary motion-safe:animate-pulse" />
                  <div className="space-y-2">
                      <div className="h-3.5 w-36 max-w-[42vw] rounded bg-slate-200 dark:bg-slate-800 motion-safe:animate-pulse" />
                      <div className="h-2.5 w-24 rounded bg-slate-100 dark:bg-slate-800 motion-safe:animate-pulse" />
                  </div>
                </div>
                <div className="h-7 w-16 shrink-0 rounded-lg bg-slate-100 dark:bg-slate-800 motion-safe:animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      </main>

      <div className="fixed inset-0 z-20 grid place-items-center px-5 pt-[68px]">
        <div className="w-full max-w-[360px] rounded-2xl border border-border bg-card p-6 shadow-lg sm:p-7">
          <div className="flex items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-secondary">
              <LoadingIndicator />
            </div>
            <div className="min-w-0 pt-0.5">
              <h1 className="font-heading text-base font-semibold tracking-[-0.02em]">Getting your workspace ready</h1>
              <p className="mt-1 text-sm text-primary">{currentStage.text}</p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">{currentStage.hint}</p>
            </div>
          </div>
          <div className="mt-5 h-1 overflow-hidden rounded-full bg-secondary">
            <motion.div
              className="h-full w-[32%] rounded-full bg-primary"
              initial={{ x: '-110%' }}
              animate={prefersReducedMotion ? { x: '0%' } : { x: ['-110%', '320%'] }}
              transition={prefersReducedMotion ? { duration: 0 } : { duration: 1.8, ease: 'easeInOut', repeat: Infinity }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Compact session check used while the landing page redirects a signed-in user. */
export function SessionVerifyingLoader({ message = 'Checking your session' }: { message?: string }) {
  return (
    <main role="status" aria-live="polite" className="grid min-h-dvh place-items-center bg-background px-5 font-sans text-foreground">
      <div className="flex w-full max-w-sm flex-col items-center rounded-2xl border border-border bg-card px-8 py-9 text-center shadow-lg">
        <LuumLogo size="md" theme="auto" priority />
        <div className="mt-8 flex size-12 items-center justify-center rounded-xl bg-secondary">
          <LoadingIndicator />
        </div>
        <h1 className="mt-5 font-heading text-base font-semibold">{message}</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">Opening your workspace</p>
      </div>
    </main>
  );
}

/** Debounce visual loading on quick transitions and keep it visible long enough to read. */
export function useDebouncedLoader(
  isLoading: boolean,
  debounceMs = 200,
  minDisplayMs = 300
): boolean {
  const [showLoader, setShowLoader] = useState(false);

  useEffect(() => {
    let debounceTimer: ReturnType<typeof setTimeout> | undefined;
    let minDisplayTimer: ReturnType<typeof setTimeout> | undefined;

    if (isLoading) {
      debounceTimer = setTimeout(() => {
        setShowLoader(true);
      }, debounceMs);
    } else if (!showLoader) {
      clearTimeout(debounceTimer);
    } else {
      minDisplayTimer = setTimeout(() => {
        setShowLoader(false);
      }, minDisplayMs);
    }

    return () => {
      clearTimeout(debounceTimer);
      clearTimeout(minDisplayTimer);
    };
  }, [isLoading, debounceMs, minDisplayMs, showLoader]);

  return showLoader;
}
