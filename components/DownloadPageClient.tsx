'use client';

import { useState, type FormEvent, type ReactNode } from 'react';
import { Apple, CircleCheck, Smartphone } from 'lucide-react';
import { PageHero } from '@/components/PageHero';

export function DownloadPageClient() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'joined' | 'error'>('idle');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('sending');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('joined');
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Coming Soon"
        title={
          <>
            The training app you&apos;ve been waiting for.{' '}
            <span className="text-gradient">Almost here.</span>
          </>
        }
        subtitle="RepStryde v1.0 lands on iOS and Android shortly. Join the waitlist for early access."
      />

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-4">
          <StoreButton icon={<Apple className="size-7" />} label="Download on the" store="App Store" />
          <StoreButton icon={<Smartphone className="size-7" />} label="Get it on" store="Google Play" />
        </div>
        <p className="mt-4 text-center text-xs uppercase tracking-wider text-muted-foreground">
          App store buttons coming soon
        </p>
      </section>

      <section className="border-t border-white/5 bg-surface/30 py-20">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Join the <span className="text-gradient">waitlist</span>
          </h2>
          <p className="mt-3 text-muted-foreground">
            Get notified the moment we go live — plus early-bird perks for the first cohort.
          </p>

          <form
            onSubmit={onSubmit}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="h-12 flex-1 rounded-md border border-white/10 bg-background px-4 text-sm placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex h-12 items-center justify-center rounded-md bg-gradient-brand px-6 text-sm font-semibold text-white shadow-glow disabled:opacity-60"
            >
              {status === 'sending' ? 'Joining…' : 'Get early access'}
            </button>
          </form>

          {status === 'joined' && (
            <p className="mt-5 inline-flex items-center gap-2 text-sm text-accent-cyan">
              <CircleCheck className="size-4" />
              You&apos;re on the list. We&apos;ll be in touch.
            </p>
          )}
          {status === 'error' && (
            <p className="mt-5 text-sm text-destructive">Something went wrong. Please try again.</p>
          )}
        </div>
      </section>
    </>
  );
}

function StoreButton({ icon, label, store }: { icon: ReactNode; label: string; store: string }) {
  return (
    <button
      type="button"
      className="group inline-flex min-w-[210px] items-center gap-3 rounded-xl border border-white/10 bg-surface px-5 py-3 text-left transition-colors hover:border-primary/40"
    >
      <span className="text-foreground">{icon}</span>
      <span className="flex flex-col leading-tight">
        <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</span>
        <span className="text-base font-semibold">{store}</span>
      </span>
      <span className="ml-auto rounded-md border border-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-accent-cyan">
        Soon
      </span>
    </button>
  );
}

export default DownloadPageClient;
