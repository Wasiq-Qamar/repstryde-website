'use client';

import { useEffect } from 'react';
import { ScrollProgress } from './ScrollProgress';
import { Hero } from './Hero';
import { Marquee } from './Marquee';
import { Features } from './Features';
import { HowItWorks } from './HowItWorks';
import { UserTypes } from './UserTypes';
import { WhyUs } from './WhyUs';
import { PrivacyBand } from './PrivacyBand';
import { About } from './About';
import { FinalCTA } from './FinalCTA';

export function Home() {
  // Anchor links from other pages land here as `/#section`; scroll to it on mount.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, []);

  return (
    <>
      <ScrollProgress />
      <Hero />
      <Marquee />
      <Features />
      <HowItWorks />
      <UserTypes />
      <WhyUs />
      <PrivacyBand />
      <About />
      <FinalCTA />
    </>
  );
}

export default Home;
