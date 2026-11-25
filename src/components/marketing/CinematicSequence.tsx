'use client';

import React, { useEffect, useId, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export interface CinematicScene {
  id: string;
  src: string;
  alt: string;
  label?: string;
  /** Subtle Ken Burns start/end transform coordinates for deliberate camera motion */
  motionFrom?: { scale: number; x: string; y: string };
  motionTo?: { scale: number; x: string; y: string };
}

interface CinematicSequenceProps {
  scenes: CinematicScene[];
  intervalMs?: number;
  priorityFirst?: boolean;
  showNetworkSignal?: boolean;
  signalIntensity?: 'subtle' | 'medium';
  activeIndexOverride?: number;
  onSceneChange?: (index: number) => void;
  className?: string;
  overlayClassName?: string;
}

/**
 * Thin, surgical electric-blue network signal trace.
 * Zero orbs, zero glowing particles — pure technical signal geometry.
 */
export function NetworkSignalTrace({
  intensity = 'subtle',
  className = '',
}: {
  intensity?: 'subtle' | 'medium';
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const prefersReducedMotion = useReducedMotion();
  const baseOpacity = intensity === 'medium' ? 'opacity-50' : 'opacity-30';

  const primaryGradId = `t2m-sig-primary-${uid}`;
  const secondaryGradId = `t2m-sig-secondary-${uid}`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 600"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 h-full w-full ${baseOpacity} ${className}`}
    >
      <defs>
        <linearGradient id={primaryGradId} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#1E3A8A" stopOpacity="0" />
          <stop offset="26%" stopColor="#3B82F6" stopOpacity="0.65" />
          <stop offset="52%" stopColor="#38BDF8" stopOpacity="0.95" />
          <stop offset="80%" stopColor="#2563EB" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={secondaryGradId} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0" />
          <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Primary thin carrier filament */}
      <motion.path
        d="M -40 390 C 260 355, 490 430, 760 340 C 1020 255, 1210 315, 1480 265"
        stroke={`url(#${primaryGradId})`}
        strokeWidth="1.2"
        strokeLinecap="round"
        initial={prefersReducedMotion ? { pathLength: 1, opacity: 0.7 } : { pathLength: 0.3, opacity: 0.4 }}
        animate={
          prefersReducedMotion
            ? { pathLength: 1, opacity: 0.7 }
            : {
                pathLength: [0.4, 1, 0.65, 1],
                opacity: [0.4, 0.9, 0.55, 0.9],
              }
        }
        transition={{
          duration: 12,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut',
        }}
      />

      {/* Secondary harmonic trace */}
      <path
        d="M -40 422 C 310 395, 560 448, 830 368 C 1080 292, 1260 340, 1480 302"
        stroke={`url(#${secondaryGradId})`}
        strokeWidth="0.75"
        strokeDasharray="5 9"
      />

      {/* Minimal coordinate relay ticks */}
      <g stroke="#38BDF8" strokeOpacity="0.55" strokeWidth="1">
        <line x1="360" y1="378" x2="360" y2="390" />
        <line x1="354" y1="384" x2="366" y2="384" />
        <line x1="760" y1="334" x2="760" y2="346" />
        <line x1="754" y1="340" x2="766" y2="340" />
        <line x1="1140" y1="288" x2="1140" y2="300" />
        <line x1="1134" y1="294" x2="1146" y2="294" />
      </g>
    </svg>
  );
}

export function CinematicSequence({
  scenes,
  intervalMs = 6200,
  priorityFirst = false,
  showNetworkSignal = true,
  signalIntensity = 'subtle',
  activeIndexOverride,
  onSceneChange,
  className = '',
  overlayClassName = '',
}: CinematicSequenceProps) {
  const prefersReducedMotion = useReducedMotion();
  const [internalIdx, setInternalIdx] = useState(0);

  const isControlled = typeof activeIndexOverride === 'number';
  const activeIdx = isControlled
    ? activeIndexOverride % scenes.length
    : prefersReducedMotion
    ? 0
    : internalIdx % scenes.length;

  useEffect(() => {
    if (prefersReducedMotion || isControlled || scenes.length <= 1) return;

    const timer = window.setInterval(() => {
      setInternalIdx((prev) => {
        const next = (prev + 1) % scenes.length;
        onSceneChange?.(next);
        return next;
      });
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [intervalMs, isControlled, onSceneChange, prefersReducedMotion, scenes.length]);

  const currentScene = scenes[activeIdx] || scenes[0];
  if (!currentScene) return null;

  const from = currentScene.motionFrom || { scale: 1.01, x: '0%', y: '0%' };
  const to = currentScene.motionTo || { scale: 1.065, x: '-1.2%', y: '-0.8%' };

  return (
    <div className={`relative overflow-hidden bg-[#05080F] select-none ${className}`}>
      <AnimatePresence initial={false}>
        <motion.div
          key={currentScene.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 1.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? { scale: 1, x: '0%', y: '0%' }
                : { scale: from.scale, x: from.x, y: from.y }
            }
            animate={
              prefersReducedMotion
                ? { scale: 1, x: '0%', y: '0%' }
                : { scale: to.scale, x: to.x, y: to.y }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : intervalMs / 1000 + 1.8,
              ease: 'linear',
            }}
            className="relative h-full w-full will-change-transform"
          >
            <Image
              src={currentScene.src}
              alt={currentScene.alt}
              fill
              sizes="100vw"
              priority={priorityFirst && activeIdx === 0}
              loading={priorityFirst && activeIdx === 0 ? 'eager' : 'lazy'}
              className="object-cover object-center brightness-[0.86] contrast-[1.05] saturate-[0.88]"
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Unified Deep Navy & Cool Neutral Documentary Grade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#081226]/28 mix-blend-multiply"
      />

      {showNetworkSignal && <NetworkSignalTrace intensity={signalIntensity} />}

      {/* Custom directional vignette / scrim */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          overlayClassName ||
          'bg-gradient-to-t from-[#05080F] via-[#05080F]/45 to-[#05080F]/55'
        }`}
      />
    </div>
  );
}
