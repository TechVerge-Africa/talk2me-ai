'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/features/auth/use-auth';
import { SessionVerifyingLoader, useDebouncedLoader } from '@/packages/ui/workspace-loader';
import { HeroSection } from '@/components/marketing/HeroSection';
import { ProblemSection } from '@/components/marketing/ProblemSection';
import { NetworkIntelligenceSection } from '@/components/marketing/NetworkIntelligenceSection';
import { SpeechIntelligenceSection } from '@/components/marketing/SpeechIntelligenceSection';
import { MemorySection } from '@/components/marketing/MemorySection';
import { InfrastructureSection } from '@/components/marketing/InfrastructureSection';
import { PlatformSection } from '@/components/marketing/PlatformSection';
import { WhoWeBuildForSection } from '@/components/marketing/WhoWeBuildForSection';
import { BeliefSection } from '@/components/marketing/BeliefSection';
import { ClosingSection } from '@/components/marketing/ClosingSection';
import { Footer } from '@/components/marketing/Footer';

export default function LandingPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (!loading && user) {
      router.replace('/dashboard');
    }
  }, [user, loading, router]);

  const isRedirecting = loading || Boolean(user);
  const showSessionLoader = useDebouncedLoader(isRedirecting, 180);

  if (loading || user) {
    if (showSessionLoader) {
      return <SessionVerifyingLoader />;
    }
    return <div className="min-h-dvh w-full bg-[#05080F]" />;
  }

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-svh w-full overflow-x-clip flex flex-col bg-[#05080F] text-[#F8FAFC] antialiased focus:outline-none selection:bg-[#2563EB]/40 selection:text-white"
    >
      <HeroSection />
      <ProblemSection />
      <NetworkIntelligenceSection />
      <SpeechIntelligenceSection />
      <MemorySection />
      <InfrastructureSection />
      <PlatformSection />
      <WhoWeBuildForSection />
      <BeliefSection />
      <ClosingSection />
      <Footer />
    </main>
  );
}
