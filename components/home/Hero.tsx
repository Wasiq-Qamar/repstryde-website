'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Reveal, StaggerGroup, itemVariants } from '@/components/Reveal';

const STATS = [
  ['3', 'User types'],
  ['100%', 'Privacy control'],
  ['$0', 'Forever in v1.0'],
];

export function Hero() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-50, 50], [6, -6]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-50, 50], [-6, 6]), { stiffness: 120, damping: 18 });

  return (
    <section className="relative overflow-hidden">
      <div className="grid-bg absolute inset-0 opacity-30" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-[700px] w-[1200px] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: 'var(--gradient-radial)' }}
        animate={reduce ? undefined : { opacity: [0.45, 0.7, 0.45] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pt-16 pb-20 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:pt-24 lg:pb-28">
        <div className="flex flex-col justify-center">
          <Reveal>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              <Sparkles className="size-3 text-accent-cyan" />
              Free in v1.0
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              Train hard. <br />
              <span className="text-gradient">Track everything.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
              RepStryde puts workouts, nutrition and your coach in one app. Log your sets, log
              your meals — your coach sees it live. No more WhatsApp screenshots.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/download"
                className="group inline-flex h-12 items-center gap-2 rounded-md bg-gradient-brand px-6 text-sm font-semibold text-white shadow-glow transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_0_60px_-8px_rgba(95,45,254,0.85)]"
              >
                Join the Waitlist
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#product"
                className="inline-flex h-12 items-center gap-2 rounded-md border border-white/15 bg-white/5 px-6 text-sm font-semibold text-foreground transition-colors hover:bg-white/10"
              >
                See the Product
              </a>
            </div>
          </Reveal>

          <StaggerGroup className="mt-12 grid grid-cols-3 gap-6 border-t border-white/5 pt-8">
            {STATS.map(([k, v]) => (
              <motion.div key={v} variants={itemVariants}>
                <p className="text-2xl font-bold text-gradient">{k}</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{v}</p>
              </motion.div>
            ))}
          </StaggerGroup>
        </div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.96, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            mx.set(e.clientX - r.left - r.width / 2);
            my.set(e.clientY - r.top - r.height / 2);
          }}
          onMouseLeave={() => {
            mx.set(0);
            my.set(0);
          }}
          style={{ perspective: 1200 }}
        >
          <motion.div
            style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
          >
            <div className="bg-gradient-brand animate-pulse-glow absolute -inset-4 rounded-3xl opacity-20 blur-2xl" />
            <div className="glass relative aspect-[5/4] overflow-hidden rounded-2xl border border-white/10">
              <Image
                src="/assets/hero-athlete.jpg"
                alt="Athlete performing a deadlift in a dimly lit gym"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="animate-float absolute -bottom-6 -left-6 hidden w-64 rounded-xl border border-white/10 bg-surface-elevated/90 p-4 backdrop-blur-md sm:block"
            >
              <div className="flex items-center gap-2 text-xs font-medium text-accent-cyan">
                <span className="size-2 animate-pulse rounded-full bg-accent-cyan" />
                Live with coach
              </div>
              <p className="mt-2 text-sm font-semibold">Bench Press · 4×8</p>
              <p className="text-xs text-muted-foreground">Set 3 logged · 185 lb</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
