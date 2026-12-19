'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Inbox,
  Loader2,
  Lock,
  Mail,
  Phone,
  RefreshCw,
  ShieldCheck,
  User,
} from 'lucide-react';
import { supabase } from '@/services/supabase/client';
import { LuumLogo } from '@/components/marketing/LuumLogo';

const inputClassName =
  'h-12 w-full rounded-xl border border-[#D8DDD7] bg-white pl-11 pr-4 text-sm text-[#17221E] outline-none transition placeholder:text-[#9BA69E] focus:border-[#5145D4] focus:ring-4 focus:ring-indigo-100';

const meetingTiles = [
  { title: 'Team sync', image: '/images/cinematic/speech-ghana-meeting.jpg' },
  { title: 'Design review', image: '/images/cinematic/speech-collaboration.jpg' },
  { title: 'Workspace', image: '/images/cinematic/hero-office.jpg' },
  { title: 'Remote team', image: '/images/cinematic/hero-remote.jpg' },
  { title: 'Classroom', image: '/images/cinematic/hero-lecture.jpg' },
  { title: 'Connected', image: '/images/cinematic/network-call.jpg' },
  { title: 'Team meeting', image: '/images/cinematic/sector-businesses.jpg' },
  { title: 'Learning together', image: '/images/cinematic/sector-education.jpg' },
  { title: 'Community', image: '/images/cinematic/hero-rural.jpg' },
  { title: 'Shared notes', image: '/images/cinematic/problem-continuity.jpg' },
  { title: 'Better understood', image: '/images/cinematic/problem-understanding.jpg' },
  { title: 'One conversation', image: '/images/cinematic/sector-institutions.jpg' },
];

const globeBands = [
  { latitude: -61, count: 6 },
  { latitude: -35, count: 8 },
  { latitude: -9, count: 10 },
  { latitude: 17, count: 10 },
  { latitude: 43, count: 8 },
  { latitude: 66, count: 6 },
];

function MeetingGlobe() {
  const [rotation, setRotation] = useState({ x: -8, y: 0 });
  const drag = useRef<{ x: number; y: number; rotationX: number; rotationY: number } | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      if (!drag.current) setRotation((current) => ({ ...current, y: (current.y + 0.12) % 360 }));
    }, 32);
    return () => window.clearInterval(timer);
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    drag.current = { x: event.clientX, y: event.clientY, rotationX: rotation.x, rotationY: rotation.y };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    setRotation({
      x: Math.max(-35, Math.min(35, drag.current.rotationX - (event.clientY - drag.current.y) * 0.35)),
      y: drag.current.rotationY + (event.clientX - drag.current.x) * 0.45,
    });
  };

  return (
    <section aria-label="A rotating globe of team meetings, captions, and shared notes" className="relative mx-auto hidden w-full max-w-[570px] select-none lg:block">
      <div className="relative grid aspect-square w-full place-items-center [perspective:1100px]">
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={() => { drag.current = null; }}
          onPointerCancel={() => { drag.current = null; }}
          onKeyDown={(event) => {
            const step = event.shiftKey ? 18 : 8;
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
              event.preventDefault();
              setRotation((current) => ({ ...current, y: current.y + (event.key === 'ArrowLeft' ? -step : step) }));
            } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
              event.preventDefault();
              setRotation((current) => ({ ...current, x: Math.max(-35, Math.min(35, current.x + (event.key === 'ArrowUp' ? -step : step))) }));
            }
          }}
          role="group"
          aria-label="Interactive meeting globe. Drag to rotate, or use the arrow keys."
          tabIndex={0}
          className="relative size-[min(41vw,490px)] max-h-[490px] max-w-[490px] cursor-grab touch-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#5145D4] focus-visible:ring-offset-4 active:cursor-grabbing"
          style={{ transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`, transformStyle: 'preserve-3d' }}
        >
          <div className="absolute inset-0 rounded-full border border-[#E4E7E1] bg-[#F7F7F4] shadow-[0_28px_70px_rgba(23,34,30,0.12)]" />
          {globeBands.flatMap((band, bandIndex) =>
            Array.from({ length: band.count }, (_, tileIndex) => {
              const tile = meetingTiles[(tileIndex + bandIndex * 2) % meetingTiles.length];
              const longitude = (tileIndex * 360) / band.count + (bandIndex % 2) * (180 / band.count);
              const scale = 0.68 + Math.cos((band.latitude * Math.PI) / 180) * 0.32;
              return (
                <div
                  key={`${bandIndex}-${tileIndex}`}
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 overflow-hidden rounded-[7px] border border-white/80 bg-white shadow-[0_3px_12px_rgba(23,34,30,0.12)] [backface-visibility:hidden]"
                  style={{
                    width: `${112 * scale}px`,
                    height: `${84 * scale}px`,
                    transform: `translate(-50%, -50%) rotateY(${longitude}deg) rotateX(${-band.latitude}deg) translateZ(207px)`,
                  }}
                >
                  <img src={tile.image} alt="" draggable="false" className="h-full w-full object-cover" />
                  <span className="absolute inset-x-0 bottom-0 bg-white/95 px-1.5 py-1 text-[8px] font-medium leading-none text-[#26352C]">{tile.title}</span>
                </div>
              );
            }),
          )}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-5 flex items-center justify-center gap-2 text-xs font-medium text-[#737C75]">
        <span className="size-1.5 rounded-full bg-[#5145D4]" />
        Drag to rotate
      </div>
    </section>
  );
}

export default function AuthPage() {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resetSuccess, setResetSuccess] = useState(false);
  const [signUpSuccess, setSignUpSuccess] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);
  const router = useRouter();

  const clearNotices = () => {
    setError(null);
    setResetSuccess(false);
    setSignUpSuccess(false);
    setResendSuccess(false);
  };

  const changeMode = (signUp: boolean) => {
    setIsSignUp(signUp);
    setIsForgotPassword(false);
    clearNotices();
  };

  const handleResendEmail = async () => {
    if (!email) return;
    setResending(true);
    setError(null);
    try {
      const { error: resendError } = await supabase.auth.resend({
        type: 'signup',
        email,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
      });
      if (resendError) throw resendError;
      setResendSuccess(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Could not resend the confirmation email.');
    } finally {
      setResending(false);
    }
  };

  const handleAuth = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setResetSuccess(false);

    if (isForgotPassword) {
      try {
        const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/auth/reset-password`,
        });
        if (resetError) throw resetError;
        setResetSuccess(true);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Could not send a password reset link.');
      } finally {
        setLoading(false);
      }
      return;
    }

    if (isSignUp) {
      if (!username.trim()) {
        setError('Enter a username to create your account.');
        setLoading(false);
        return;
      }
      if (!contact.trim()) {
        setError('Enter a contact number for meeting reminders.');
        setLoading(false);
        return;
      }
      if (password !== confirmPassword) {
        setError('Your passwords do not match.');
        setLoading(false);
        return;
      }
      if (password.length < 6) {
        setError('Your password must be at least 6 characters.');
        setLoading(false);
        return;
      }
    }

    try {
      if (isSignUp) {
        const cleanUsername = username.trim().toLowerCase().replace(/[^a-z0-9_.-]/g, '');
        const cleanContact = contact.trim();
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
            data: {
              username: cleanUsername,
              contact: cleanContact,
              phone_number: cleanContact,
              full_name: cleanUsername,
            },
          },
        });
        if (signUpError) throw signUpError;

        if (data.user?.id) {
          try {
            await supabase.from('profiles').upsert({
              id: data.user.id,
              email: email.trim(),
              username: cleanUsername,
              contact: cleanContact,
              phone_number: cleanContact,
              full_name: cleanUsername,
              updated_at: new Date().toISOString(),
            });
          } catch (syncError) {
            console.warn('[SignUp] Profile sync note:', syncError);
          }
        }
        setSignUpSuccess(true);
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (signInError) throw signInError;
        router.push('/dashboard');
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main id="main-content" className="min-h-dvh bg-[#F7F7F4] px-5 text-[#17221E] sm:px-8">
      <div className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col">
        <header className="flex h-[76px] shrink-0 items-center justify-between">
          <Link href="/" aria-label="LUUM AI home" className="inline-flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5145D4]">
            <LuumLogo size="sm" theme="light" priority />
          </Link>
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-[#68716B] transition hover:text-[#17221E]">
            <ArrowLeft aria-hidden="true" className="size-4" />
            <span className="hidden sm:inline">Back to home</span>
            <span className="sm:hidden">Home</span>
          </Link>
        </header>

        <div className="grid flex-1 items-center gap-10 py-8 lg:grid-cols-[1fr_440px] lg:gap-20 lg:py-12">
          <MeetingGlobe />

          <section className="mx-auto w-full max-w-[440px]" aria-labelledby="auth-form-title">
            <div className="rounded-2xl border border-[#E1E5DE] bg-white p-6 shadow-[0_12px_40px_rgba(23,34,30,0.06)] sm:p-9">
              {signUpSuccess ? (
                <div className="py-3 text-center">
                  <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#F0EEFA] text-[#5145D4]">
                    <Mail aria-hidden="true" className="size-6" />
                  </div>
                  <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#F0EEFA] px-3 py-1.5 text-xs font-semibold text-[#5145D4]">
                    <CheckCircle2 aria-hidden="true" className="size-3.5" /> Account created
                  </div>
                  <h1 id="auth-form-title" className="mt-4 font-heading text-2xl font-semibold tracking-[-0.03em]">Check your inbox</h1>
                  <p className="mt-2 text-sm leading-6 text-[#68716B]">We sent a confirmation link to:</p>
                  <p className="mt-3 break-all rounded-xl border border-[#E1E5DE] bg-[#F7F7F4] px-4 py-3 text-sm font-medium text-[#26352C]">{email}</p>

                  <div className="mt-5 space-y-3 text-left">
                    <div className="flex gap-3 rounded-xl bg-[#F7F7F4] p-3.5">
                      <Inbox aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#5145D4]" />
                      <p className="text-xs leading-5 text-[#68716B]">Open the email and follow the link to verify your address and activate your account.</p>
                    </div>
                    <div className="flex gap-3 rounded-xl bg-[#F7F7F4] p-3.5">
                      <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#5145D4]" />
                      <p className="text-xs leading-5 text-[#68716B]">If it doesn&apos;t arrive soon, check your spam folder.</p>
                    </div>
                  </div>

                  {resendSuccess && <p role="status" className="mt-4 rounded-lg bg-[#F0EEFA] px-3 py-2 text-sm font-medium text-[#4237BB]">Confirmation email sent again.</p>}
                  {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

                  <button type="button" onClick={handleResendEmail} disabled={resending} className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[#D8DDD7] bg-white px-4 text-sm font-semibold text-[#26352C] transition hover:bg-[#F7F7F4] disabled:opacity-50">
                    {resending ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : <RefreshCw aria-hidden="true" className="size-4" />}
                    Resend confirmation email
                  </button>
                  <button type="button" onClick={() => changeMode(false)} className="mt-4 text-sm font-semibold text-[#5145D4] hover:underline">Return to sign in</button>
                </div>
              ) : (
                <>
                  <div className="mb-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5145D4]">Your LUUM workspace</p>
                    <h1 id="auth-form-title" className="mt-2 font-heading text-2xl font-semibold tracking-[-0.035em] sm:text-[1.75rem]">
                      {isForgotPassword ? 'Reset your password' : isSignUp ? 'Create your account' : 'Welcome back'}
                    </h1>
                    <p className="mt-2 text-sm leading-6 text-[#68716B]">
                      {isForgotPassword
                        ? 'Enter your email and we’ll send you a secure reset link.'
                        : isSignUp
                          ? 'Set up your account to bring your team together.'
                          : 'Sign in to pick up where your team left off.'}
                    </p>
                  </div>

                  {!isForgotPassword && (
                    <div role="group" aria-label="Account type" className="mb-6 grid grid-cols-2 gap-1 rounded-xl border border-[#E1E5DE] bg-[#F7F7F4] p-1">
                      <button type="button" aria-pressed={!isSignUp} onClick={() => changeMode(false)} className={`min-h-10 rounded-lg px-3 text-sm font-semibold transition ${!isSignUp ? 'bg-white text-[#17221E] shadow-sm' : 'text-[#68716B] hover:text-[#17221E]'}`}>Sign in</button>
                      <button type="button" aria-pressed={isSignUp} onClick={() => changeMode(true)} className={`min-h-10 rounded-lg px-3 text-sm font-semibold transition ${isSignUp ? 'bg-white text-[#17221E] shadow-sm' : 'text-[#68716B] hover:text-[#17221E]'}`}>Create account</button>
                    </div>
                  )}

                  <form onSubmit={handleAuth} className="space-y-4">
                    {isSignUp && !isForgotPassword && (
                      <div>
                        <label htmlFor="auth-username" className="mb-1.5 block text-sm font-medium text-[#26352C]">Username</label>
                        <div className="relative">
                          <User aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#89948C]" />
                          <input id="auth-username" type="text" required autoComplete="username" placeholder="e.g. ama_mensah" value={username} onChange={(event) => setUsername(event.target.value.toLowerCase().replace(/\s+/g, '_'))} className={inputClassName} />
                        </div>
                      </div>
                    )}

                    <div>
                      <label htmlFor="auth-email" className="mb-1.5 block text-sm font-medium text-[#26352C]">Email address</label>
                      <div className="relative">
                        <Mail aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#89948C]" />
                        <input id="auth-email" type="email" required autoComplete="email" inputMode="email" placeholder="you@company.com" value={email} onChange={(event) => setEmail(event.target.value)} className={inputClassName} />
                      </div>
                    </div>

                    {isSignUp && !isForgotPassword && (
                      <div>
                        <label htmlFor="auth-contact" className="mb-1.5 block text-sm font-medium text-[#26352C]">Contact number <span className="font-normal text-[#89948C]">For meeting reminders</span></label>
                        <div className="relative">
                          <Phone aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#89948C]" />
                          <input id="auth-contact" type="tel" required autoComplete="tel" inputMode="tel" placeholder="+233 24 123 4567" value={contact} onChange={(event) => setContact(event.target.value)} className={inputClassName} />
                        </div>
                      </div>
                    )}

                    {!isForgotPassword && (
                      <div>
                        <div className="mb-1.5 flex items-center justify-between">
                          <label htmlFor="auth-password" className="text-sm font-medium text-[#26352C]">Password</label>
                          {!isSignUp && <button type="button" onClick={() => { setIsForgotPassword(true); clearNotices(); }} className="text-xs font-semibold text-[#5145D4] hover:underline">Forgot password?</button>}
                        </div>
                        <div className="relative">
                          <Lock aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#89948C]" />
                          <input id="auth-password" type={showPassword ? 'text' : 'password'} required autoComplete={isSignUp ? 'new-password' : 'current-password'} placeholder="At least 6 characters" value={password} onChange={(event) => setPassword(event.target.value)} className={`${inputClassName} pr-12`} />
                          <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'} className="absolute right-2 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#89948C] transition hover:bg-[#F0EEFA] hover:text-[#5145D4] focus-visible:outline-2 focus-visible:outline-[#5145D4]">
                            {showPassword ? <EyeOff aria-hidden="true" className="size-4" /> : <Eye aria-hidden="true" className="size-4" />}
                          </button>
                        </div>
                      </div>
                    )}

                    {isSignUp && !isForgotPassword && (
                      <div>
                        <label htmlFor="auth-confirm-password" className="mb-1.5 block text-sm font-medium text-[#26352C]">Confirm password</label>
                        <div className="relative">
                          <Lock aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#89948C]" />
                          <input id="auth-confirm-password" type={showPassword ? 'text' : 'password'} required autoComplete="new-password" placeholder="Re-enter your password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} className={inputClassName} />
                        </div>
                      </div>
                    )}

                    {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">{error}</p>}
                    {resetSuccess && <p role="status" className="rounded-lg border border-[#D8D1FA] bg-[#F0EEFA] px-3.5 py-2.5 text-sm text-[#4237BB]">If an account exists for this email, a reset link is on its way.</p>}

                    <button type="submit" disabled={loading} className="luum-button group mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[#5145D4] px-5 text-sm font-semibold text-white hover:bg-[#4237BB] disabled:cursor-not-allowed disabled:opacity-60">
                      {loading ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : isForgotPassword ? 'Send reset link' : isSignUp ? 'Create account' : 'Sign in'}
                      {!loading && <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />}
                    </button>
                  </form>

                  <p className="mt-6 text-center text-xs leading-5 text-[#89948C]">
                    {isForgotPassword
                      ? <button type="button" onClick={() => { setIsForgotPassword(false); clearNotices(); }} className="font-semibold text-[#5145D4] hover:underline">Back to sign in</button>
                      : isSignUp
                        ? 'By creating an account, you agree to use LUUM responsibly.'
                        : 'Your team, meetings and notes are waiting for you.'}
                  </p>
                </>
              )}
            </div>

            <p className="mt-5 text-center text-xs text-[#89948C]">© {new Date().getFullYear()} LUUM AI</p>
          </section>
        </div>
      </div>
    </main>
  );
}
