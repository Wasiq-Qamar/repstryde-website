'use client';

import { motion } from 'framer-motion';
import { Compass, Heart, Shield, Zap } from 'lucide-react';
import { StaggerGroup, itemVariants } from '@/components/Reveal';
import { Section } from './Section';

const VALUES = [
  { icon: Zap, title: 'Speed in the gym', body: "Logging is faster than the rest timer. Or it isn't shipping." },
  { icon: Shield, title: 'Privacy by default', body: 'Your data belongs to you. Sharing is opt-in, granular, and reversible.' },
  { icon: Heart, title: 'Honest tools', body: 'No ads, no dark patterns, no upsells in the middle of a set.' },
  { icon: Compass, title: 'Built with athletes', body: 'Every feature comes from a real training problem, not a roadmap committee.' },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={
        <>
          We&apos;re building the app <span className="text-gradient">we wanted.</span>
        </>
      }
      subtitle="RepStryde exists because the tools serious lifters and coaches actually use are scattered across four apps and a group chat. We thought it could be one."
    >
      <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {VALUES.map(({ icon: Icon, title, body }) => (
          <motion.div
            key={title}
            variants={itemVariants}
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-white/8 bg-surface p-6"
          >
            <Icon className="size-5 text-accent-cyan" />
            <h3 className="mt-4 text-base font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{body}</p>
          </motion.div>
        ))}
      </StaggerGroup>
    </Section>
  );
}

export default About;
