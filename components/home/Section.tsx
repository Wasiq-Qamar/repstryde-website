import type { ReactNode } from 'react';
import { Reveal } from '@/components/Reveal';

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  tone = 'default',
  align = 'left',
}: {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children: ReactNode;
  tone?: 'default' | 'surface';
  align?: 'left' | 'center';
}) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-24 py-24 sm:py-32 ${
        tone === 'surface' ? 'border-y border-white/5 bg-surface/30' : ''
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
          {eyebrow && (
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-cyan">
              {eyebrow}
            </span>
          )}
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{title}</h2>
          {subtitle && <p className="mt-4 text-muted-foreground">{subtitle}</p>}
        </Reveal>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}

export default Section;
