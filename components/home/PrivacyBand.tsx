'use client';

import { motion } from 'framer-motion';
import { CircleCheck, Lock } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

const POINTS = [
  'Granular per-coach sharing controls',
  'Pause or revoke access in one tap',
  'Cycle data stays private unless you opt in',
  'End-to-end encrypted in transit and at rest',
];

const SHARING_SETTINGS = [
  ['Coach Mike', 'Workouts only', true],
  ['Nutritionist Sara', 'Nutrition + Body comp', true],
  ['Public profile', 'Hidden', false],
] as const;

export function PrivacyBand() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-cyan">
            Privacy
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Your data. <span className="text-gradient">Your rules.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Coaches only see what you decide to share — workouts, nutrition, both, or nothing.
            Flip it back any time. No screenshots. No exports. No surprises.
          </p>
          <ul className="mt-8 space-y-3">
            {POINTS.map((t) => (
              <li key={t} className="flex items-start gap-3 text-sm">
                <CircleCheck className="mt-0.5 size-5 shrink-0 text-accent-cyan" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative">
            <div className="bg-gradient-brand animate-pulse-glow absolute -inset-6 rounded-3xl opacity-15 blur-3xl" />
            <div className="relative rounded-2xl border border-white/10 bg-surface p-6 shadow-glow">
              <div className="flex items-center justify-between border-b border-white/8 pb-4">
                <p className="text-sm font-semibold">Sharing settings</p>
                <Lock className="size-4 text-muted-foreground" />
              </div>
              <div className="mt-4 space-y-3">
                {SHARING_SETTINGS.map(([name, scope, on], i) => (
                  <motion.div
                    key={name}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.08 }}
                    className="flex items-center justify-between rounded-lg border border-white/8 bg-background/40 p-3"
                  >
                    <div>
                      <p className="text-sm font-medium">{name}</p>
                      <p className="text-xs text-muted-foreground">{scope}</p>
                    </div>
                    <div
                      className={`relative h-5 w-9 rounded-full transition-colors ${on ? 'bg-gradient-brand' : 'bg-white/10'}`}
                    >
                      <motion.span
                        layout
                        className="absolute top-0.5 size-4 rounded-full bg-white"
                        style={{ left: on ? '1rem' : '0.125rem' }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default PrivacyBand;
