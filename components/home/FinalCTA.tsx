'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: 'var(--gradient-radial)' }}
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <Reveal className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-6xl">
          Ready to <span className="text-gradient">level up</span>?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
          Join the waitlist. Be first to train on RepStryde when v1.0 drops.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/download"
            className="group inline-flex h-12 items-center gap-2 rounded-md bg-gradient-brand px-6 text-sm font-semibold text-white shadow-glow transition-all hover:scale-[1.04] hover:shadow-[0_0_60px_-8px_rgba(95,45,254,0.85)]"
          >
            Join the Waitlist
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <a
            href="#why-us"
            className="inline-flex h-12 items-center rounded-md border border-white/15 bg-white/5 px-6 text-sm font-semibold transition-colors hover:bg-white/10"
          >
            Why RepStryde?
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export default FinalCTA;
