import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center">
      <h1 className="text-4xl font-bold tracking-tight">404</h1>
      <p className="text-lg text-muted-foreground">This page doesn&apos;t exist.</p>
      <Link
        href="/"
        className="inline-flex h-12 items-center gap-2 rounded-md bg-gradient-brand px-6 text-sm font-semibold text-white shadow-glow transition-all duration-300 hover:scale-[1.04]"
      >
        Back to Home
      </Link>
    </div>
  );
}
