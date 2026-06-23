'use client';

import { useState, type FormEvent, type InputHTMLAttributes } from 'react';
import { Instagram, Mail, MapPin } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';
import { SUPPORT_EMAIL, WHATSAPP_LINK } from '@/lib/constants';

export function ContactPageClient() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          subject: data.get('subject') || 'General',
          message: data.get('message'),
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s <span className="text-gradient">talk.</span>
          </>
        }
        subtitle="Questions, feedback, partnership ideas, or press inquiries — drop us a line."
      />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold">Get in touch</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            We read every message. Expect a reply within 1–2 business days.
          </p>

          <div className="mt-8 space-y-5">
            <div className="flex items-start gap-3">
              <div className="grid size-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-accent-cyan">
                <Mail className="size-4" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Email</p>
                <a className="text-sm font-medium hover:text-gradient" href={`mailto:${SUPPORT_EMAIL}`}>
                  {SUPPORT_EMAIL}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="grid size-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-accent-cyan">
                <MapPin className="size-4" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Based in</p>
                <p className="text-sm font-medium">Islamabad, Pakistan</p>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">Follow</p>
            <div className="mt-3 flex gap-2">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="grid size-9 place-items-center rounded-md border border-white/10 text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              >
                <Instagram className="size-4" />
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="grid size-9 place-items-center rounded-md border border-white/10 text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              >
                <WhatsAppIcon className="size-4" />
              </a>
            </div>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="rounded-2xl border border-white/10 bg-surface p-6 sm:p-8 lg:col-span-3"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Name" name="name" placeholder="Your name" required />
            <Field label="Email" name="email" type="email" placeholder="you@example.com" required />
          </div>
          <div className="mt-5">
            <Field label="Subject" name="subject" placeholder="What's this about?" />
          </div>
          <div className="mt-5">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Message
            </label>
            <textarea
              required
              name="message"
              rows={6}
              placeholder="Tell us what's on your mind…"
              className="mt-2 w-full rounded-md border border-white/10 bg-background px-4 py-3 text-sm placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-md bg-gradient-brand text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.01] disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          {status === 'sent' && (
            <p className="mt-4 text-center text-sm text-accent-cyan">
              Thanks — we&apos;ll be in touch soon.
            </p>
          )}
          {status === 'error' && (
            <p className="mt-4 text-center text-sm text-destructive">
              Something went wrong. Please try again.
            </p>
          )}
        </form>
      </div>
    </>
  );
}

function Field({
  label,
  ...rest
}: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <input
        {...rest}
        className="mt-2 h-11 w-full rounded-md border border-white/10 bg-background px-4 text-sm placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
      />
    </label>
  );
}

export default ContactPageClient;
