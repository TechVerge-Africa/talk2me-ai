'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, QrCode, X } from 'lucide-react';
import { QrScanner } from '@/packages/ui/qr-scanner';
import { useAuth } from '@/features/auth/use-auth';
import { LuumLogo } from '@/components/marketing/LuumLogo';

export default function JoinPage() {
  const [code, setCode] = useState('');
  const [showScanner, setShowScanner] = useState(false);
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && !user) router.push('/auth');
  }, [user, authLoading, router]);

  const handleClose = React.useCallback(() => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push('/');
    }
  }, [router]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleClose]);

  const formatRoomCode = (raw: string) => {
    const clean = raw.replace(/[^A-Z0-9]/gi, '').toUpperCase().slice(0, 7);
    if (clean.length <= 1) return clean;
    if (clean.length <= 4) return `${clean[0]}-${clean.slice(1)}`;
    return `${clean[0]}-${clean.slice(1, 4)}-${clean.slice(4)}`;
  };

  const rawCode = code.replace(/-/g, '');
  const valid = rawCode.length === 7;

  const handleScan = (scannedText: string) => {
    let extractedCode = scannedText;
    if (scannedText.includes('/room/')) {
      extractedCode = scannedText.split('/room/').pop() || scannedText;
    } else if (scannedText.includes('code=')) {
      extractedCode = scannedText.split('code=').pop() || scannedText;
    }

    setShowScanner(false);
    router.push(`/room/${extractedCode.trim().toUpperCase()}`);
  };

  return (
    <main
      onClick={(event) => {
        if (event.target === event.currentTarget) handleClose();
      }}
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-[#F7F7F4] p-4 sm:p-6"
    >
      {showScanner && <QrScanner onScan={handleScan} onClose={() => setShowScanner(false)} />}

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="join-heading"
        className="relative my-auto w-full max-w-[420px] rounded-2xl border border-[#E1E5DE] bg-white p-6 shadow-[0_12px_40px_rgba(23,34,30,0.06)] sm:p-8"
      >
        <header className="flex items-center justify-between">
          <Link href="/" aria-label="LUUM AI home" className="inline-flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5145D4]">
            <LuumLogo size="sm" theme="light" priority />
          </Link>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close join dialog"
            className="inline-flex size-9 items-center justify-center rounded-full text-[#68716B] transition hover:bg-[#F0EEFA] hover:text-[#17221E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5145D4]"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </header>

        <div className="mt-8">
          <h1 id="join-heading" className="font-heading text-2xl font-semibold tracking-[-0.035em] text-[#17221E]">
            Join a meeting
          </h1>
          <p className="mt-1.5 text-sm text-[#68716B]">Enter the room code your host shared.</p>
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (valid) router.push(`/room/${rawCode}`);
          }}
          className="mt-6 space-y-3"
        >
          <label htmlFor="room-code" className="block text-sm font-medium text-[#26352C]">Room code</label>
          <input
            id="room-code"
            autoFocus
            type="text"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            value={code}
            onChange={(event) => setCode(formatRoomCode(event.target.value))}
            maxLength={9}
            placeholder="S-521-F7G"
            aria-describedby="room-code-hint"
            className="h-14 w-full rounded-xl border border-[#D8DDD7] bg-white px-4 text-center font-mono text-lg font-semibold tracking-[0.2em] text-[#17221E] outline-none transition placeholder:text-[#B7BDB7] focus:border-[#5145D4] focus:ring-4 focus:ring-indigo-100"
          />
          <p id="room-code-hint" className="text-xs text-[#89948C]">7 characters, including letters and numbers.</p>

          <button
            type="submit"
            disabled={!valid}
            className="luum-button mt-2 inline-flex h-12 w-full items-center justify-center gap-2 bg-[#5145D4] px-5 text-sm font-semibold text-white hover:bg-[#4237BB] disabled:cursor-not-allowed disabled:opacity-45"
          >
            Join meeting <ArrowRight aria-hidden="true" className="size-4" />
          </button>
        </form>

        <div className="my-5 flex items-center gap-3" aria-hidden="true">
          <span className="h-px flex-1 bg-[#E1E5DE]" />
          <span className="text-xs text-[#89948C]">or</span>
          <span className="h-px flex-1 bg-[#E1E5DE]" />
        </div>

        <button
          type="button"
          onClick={() => setShowScanner(true)}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#D8DDD7] bg-white text-sm font-semibold text-[#26352C] transition hover:bg-[#F7F7F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5145D4]"
        >
          <QrCode aria-hidden="true" className="size-4" />
          Scan QR code
        </button>
      </section>
    </main>
  );
}
