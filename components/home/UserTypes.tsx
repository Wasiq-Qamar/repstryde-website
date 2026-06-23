'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Activity, Apple, Users } from 'lucide-react';
import { StaggerGroup, itemVariants } from '@/components/Reveal';
import { Section } from './Section';

const USER_TYPES = [
  {
    icon: Activity,
    badge: 'Athlete',
    title: 'Solo or coached. You choose.',
    body: "Log lifts, track macros, watch progress. Connect a coach when you're ready — disconnect anytime.",
    img: '/assets/athlete2.jpg',
  },
  {
    icon: Users,
    badge: 'Trainer',
    title: 'Manage every client from one screen.',
    body: 'Assign programs, watch real-time compliance, deliver feedback before the next session.',
    img: '/assets/coach.jpg',
  },
  {
    icon: Apple,
    badge: 'Nutritionist',
    title: 'Macros that actually get followed.',
    body: "Set targets, review meals as they're logged, tune the plan based on real adherence.",
    img: '/assets/nutrition.jpg',
  },
];

export function UserTypes() {
  return (
    <Section eyebrow="Built for three" title="One platform. Three superpowers." align="center">
      <StaggerGroup className="grid gap-6 lg:grid-cols-3">
        {USER_TYPES.map(({ icon: Icon, badge, title, body, img }) => (
          <motion.article
            key={badge}
            variants={itemVariants}
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            className="group overflow-hidden rounded-2xl border border-white/8 bg-background"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={img}
                alt=""
                fill
                loading="lazy"
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-background/70 px-2.5 py-1 text-xs font-semibold backdrop-blur">
                <Icon className="size-3 text-accent-cyan" /> {badge}
              </span>
            </div>
            <div className="p-6">
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{body}</p>
            </div>
          </motion.article>
        ))}
      </StaggerGroup>
    </Section>
  );
}

export default UserTypes;
