'use client';

import { motion } from 'framer-motion';
import { Apple, CalendarHeart, Dumbbell, Eye, LineChart, Lock } from 'lucide-react';
import { StaggerGroup, itemVariants } from '@/components/Reveal';
import { Section } from './Section';

const FEATURES = [
  { icon: Dumbbell, title: 'Workout Tracking', body: 'Build programs, log sets and reps fast, see PRs and volume trends without leaving the gym floor.' },
  { icon: Apple, title: 'Nutrition Logging', body: 'Track macros and meals with a clean, fast logger. No clutter, no ads, just data that matters.' },
  { icon: LineChart, title: 'Progress Metrics', body: 'Weight, body comp, lift progression and adherence — all in one dashboard.' },
  { icon: Eye, title: 'Real-Time Coach View', body: 'Your coach sees what you allow, the moment you log it. Adjustments happen in hours, not weeks.' },
  { icon: CalendarHeart, title: 'Cycle Tracking', body: 'Align training and nutrition with your menstrual cycle. Optional, private, deeply integrated.' },
  { icon: Lock, title: 'Privacy by Default', body: 'Granular sharing controls. You decide what your coach sees — workouts, food, both, or nothing.' },
];

export function Features() {
  return (
    <Section
      id="product"
      eyebrow="Features"
      title={
        <>
          One app. <span className="text-gradient">Every rep.</span> Every meal.
        </>
      }
      subtitle="Everything athletes and coaches juggle across three apps and a group chat — finally under one roof."
    >
      <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, body }) => (
          <motion.div
            key={title}
            variants={itemVariants}
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className="group relative overflow-hidden rounded-2xl border border-white/8 bg-surface p-6 transition-colors hover:border-primary/40"
          >
            <div
              className="absolute -right-12 -top-12 size-40 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: 'var(--gradient-brand)' }}
            />
            <div className="relative grid size-11 place-items-center rounded-lg border border-white/10 bg-white/5 text-accent-cyan transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
              <Icon className="size-5" />
            </div>
            <h3 className="relative mt-5 text-lg font-semibold">{title}</h3>
            <p className="relative mt-2 text-sm text-muted-foreground">{body}</p>
          </motion.div>
        ))}
      </StaggerGroup>
    </Section>
  );
}

export default Features;
