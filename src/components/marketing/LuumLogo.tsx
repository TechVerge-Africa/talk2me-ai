'use client';

import React from 'react';
import Image from 'next/image';

interface LuumLogoProps {
  size?: 'sm' | 'md' | 'lg';
  theme?: 'dark' | 'light' | 'auto';
  priority?: boolean;
  className?: string;
}

export function LuumLogo({
  size = 'md',
  theme = 'dark',
  priority = false,
  className = '',
}: LuumLogoProps) {
  const iconHeightClass =
    size === 'sm'
      ? 'h-7 sm:h-8'
      : size === 'lg'
      ? 'h-9 sm:h-11'
      : 'h-8 sm:h-9';

  const textSizeClass =
    size === 'sm'
      ? 'text-lg sm:text-[1.2rem]'
      : size === 'lg'
      ? 'text-xl sm:text-[1.55rem]'
      : 'text-[1.2rem] sm:text-[1.35rem]';

  const textColorClass =
    theme === 'light'
      ? 'text-[#0F172A]'
      : theme === 'auto'
      ? 'text-slate-900 dark:text-[#F8FAFC]'
      : 'text-[#F8FAFC]';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <Image
        src="/assets/logo-symbol.png"
        alt=""
        width={190}
        height={147}
        priority={priority}
        className={`w-auto object-contain transition-all duration-300 ${iconHeightClass}`}
      />
      <span
        className={`font-heading font-extrabold tracking-[0.06em] uppercase leading-none -translate-y-[1px] transition-all duration-300 ${textSizeClass} ${textColorClass}`}
      >
        LUUM
      </span>
      <span className={`-ml-1 self-center font-sans text-[0.58rem] font-bold tracking-[0.12em] ${textColorClass}`}>
        AI
      </span>
    </span>
  );
}
