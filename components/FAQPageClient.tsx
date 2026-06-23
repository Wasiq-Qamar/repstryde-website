'use client';

import { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { FaqItem } from '@/lib/types';

export function FAQPageClient({ faqs }: { faqs: FaqItem[] }) {
  const [q, setQ] = useState('');
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return faqs;
    return faqs.filter(
      (x) => x.question.toLowerCase().includes(term) || x.answer.toLowerCase().includes(term)
    );
  }, [faqs, q]);

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title={
          <>
            Questions, <span className="text-gradient">answered.</span>
          </>
        }
        subtitle="Can't find what you're looking for? Reach out via the contact page."
      />

      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search FAQs"
            className="h-12 w-full rounded-md border border-white/10 bg-surface pl-11 pr-4 text-sm placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>

        <div className="mt-8 divide-y divide-white/8 rounded-2xl border border-white/8 bg-surface">
          {filtered.length === 0 && (
            <p className="px-6 py-10 text-center text-sm text-muted-foreground">
              No matches. Try different keywords.
            </p>
          )}
          {filtered.map((x, idx) => {
            const open = openIdx === idx;
            return (
              <div key={x.id}>
                <button
                  onClick={() => setOpenIdx(open ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-base font-semibold">{x.question}</span>
                  <ChevronDown
                    className={`size-5 shrink-0 text-muted-foreground transition-transform ${open ? 'rotate-180' : ''}`}
                  />
                </button>
                {open && <div className="px-6 pb-5 text-sm text-muted-foreground">{x.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default FAQPageClient;
