'use client';

import React from 'react';
import Image from 'next/image';

interface LuumLogoProps {
  size?: 'sm' | 'md';
  priority?: boolean;
  className?: string;
}

export function LuumLogo({
  size = 'md',
  priority = false,
  className = '',
}: LuumLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <Image
        src="/assets/logo-symbol.png"
        alt=""
        width={190}
        height={147}
        priority={priority}
        className={`w-auto object-contain transition-all duration-300 ${
          size === 'sm' ? 'h-7 sm:h-8' : 'h-8 sm:h-9'
        }`}
      />
      <span
        className={`font-heading font-extrabold tracking-[0.06em] uppercase text-[#F8FAFC] leading-none -translate-y-[1px] transition-all duration-300 ${
          size === 'sm' ? 'text-lg sm:text-[1.2rem]' : 'text-[1.2rem] sm:text-[1.35rem]'
        }`}
      >
        LUUM
      </span>
    </span>
  );
}
