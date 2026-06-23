const ITEMS = [
  'Workouts',
  'Nutrition',
  'Progress',
  'Coach Sync',
  'Cycle Tracking',
  'Privacy',
  'PR Detection',
  'Macros',
  'Programs',
];

export function Marquee() {
  return (
    <section className="relative overflow-hidden border-y border-white/5 bg-surface/40 py-8">
      <div className="animate-marquee flex whitespace-nowrap">
        {[...ITEMS, ...ITEMS, ...ITEMS].map((item, idx) => (
          <span
            key={idx}
            className="mx-10 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground"
          >
            <span className="bg-gradient-brand size-1.5 rounded-full" />
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}

export default Marquee;
