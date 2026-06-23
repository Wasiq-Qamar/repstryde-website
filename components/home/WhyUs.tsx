import { Check, X } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { Section } from './Section';

const ROWS = [
  ['Workout tracking', true, false, true, true],
  ['Nutrition logging', true, true, false, false],
  ['Coach connection (real-time)', true, false, false, true],
  ['Cycle tracking', true, false, false, false],
  ['Granular privacy controls', true, false, false, false],
  ['Free in v1.0', true, 'partial', true, false],
  ['No ads', true, false, true, true],
] as const;
const COLS = ['RepStryde', 'MyFitnessPal', 'Strong', 'Trainerize'];

function Cell({ v }: { v: boolean | 'partial' }) {
  if (v === true) return <Check className="mx-auto size-5 text-accent-cyan" />;
  if (v === 'partial') return <span className="text-xs font-medium text-muted-foreground">Limited</span>;
  return <X className="mx-auto size-5 text-muted-foreground/40" />;
}

export function WhyUs() {
  return (
    <Section
      id="why-us"
      eyebrow="Why Us"
      title={
        <>
          Stop juggling four apps. <span className="text-gradient">Use one.</span>
        </>
      }
      subtitle="Most tools do one thing. RepStryde does the whole job — training, nutrition and the coach relationship — without ads or a paywall."
      tone="surface"
    >
      <Reveal>
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-background">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="bg-surface-elevated">
                  <th className="px-5 py-4 text-left font-semibold">Feature</th>
                  {COLS.map((c, i) => (
                    <th
                      key={c}
                      className={`px-5 py-4 text-center font-semibold ${i === 0 ? 'text-gradient' : 'text-muted-foreground'}`}
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([label, ...vals], idx) => (
                  <tr key={String(label)} className={idx % 2 ? 'bg-surface/40' : ''}>
                    <td className="px-5 py-4 font-medium">{label as string}</td>
                    {vals.map((v, i) => (
                      <td key={i} className="px-5 py-4 text-center">
                        <Cell v={v as boolean | 'partial'} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

export default WhyUs;
