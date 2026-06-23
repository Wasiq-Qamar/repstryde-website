'use client';

import { motion } from 'framer-motion';
import { Activity, Apple, Users } from 'lucide-react';
import { StaggerGroup, itemVariants } from '@/components/Reveal';
import { Section } from './Section';

const FLOWS = [
  {
    icon: Activity,
    role: 'Athletes',
    steps: [
      ['Build or pick a program', 'Start from a template or build a custom split. Edit on the fly.'],
      ['Log on the gym floor', 'Fast set entry, plate calc, rest timer. Offline-first.'],
      ['Log meals as you eat', 'Macros in seconds. Photos optional.'],
      ['Invite your coach', 'Pick what they see. Pull the plug any time.'],
    ],
  },
  {
    icon: Users,
    role: 'Trainers',
    steps: [
      ['Onboard clients', 'Send an invite link. Athletes opt in to share.'],
      ['Assign programs', 'Template once, deploy to many. Edit per athlete.'],
      ['Watch sessions live', 'See compliance the moment a set is logged.'],
      ['Comment and adjust', "Inline feedback. Update next week's plan in seconds."],
    ],
  },
  {
    icon: Apple,
    role: 'Nutritionists',
    steps: [
      ['Set macro targets', 'Per client, per phase. Adjust without a phone call.'],
      ['Review logged meals', 'See adherence and timing as it happens.'],
      ['Flag and educate', 'Quick notes on individual meals or weekly trends.'],
      ['Iterate the plan', 'Tune calories, macros and meal timing in app.'],
    ],
  },
];

export function HowItWorks() {
  return (
    <Section
      id="how-it-works"
      eyebrow="How It Works"
      title={
        <>
          Three roles. <span className="text-gradient">One workflow.</span>
        </>
      }
      subtitle="Whether you're logging your first set or coaching your 60th client — here's the path."
      tone="surface"
    >
      <StaggerGroup className="grid gap-8 lg:grid-cols-3" stagger={0.12}>
        {FLOWS.map(({ icon: Icon, role, steps }) => (
          <motion.div
            key={role}
            variants={itemVariants}
            className="relative overflow-hidden rounded-2xl border border-white/8 bg-background p-7"
          >
            <div className="flex items-center gap-3">
              <div className="bg-gradient-brand grid size-10 place-items-center rounded-lg text-white shadow-glow">
                <Icon className="size-5" />
              </div>
              <h3 className="text-xl font-semibold">{role}</h3>
            </div>
            <ol className="mt-6 space-y-5">
              {steps.map(([t, b], i) => (
                <li key={t} className="flex gap-4">
                  <div className="grid size-8 shrink-0 place-items-center rounded-md border border-white/10 bg-surface text-sm font-semibold text-accent-cyan">
                    {i + 1}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{t}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{b}</p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>
        ))}
      </StaggerGroup>
    </Section>
  );
}

export default HowItWorks;
