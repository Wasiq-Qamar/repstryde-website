'use client';

import { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center">
      <h1 className="text-4xl font-bold tracking-tight">500</h1>
      <p className="text-lg text-muted-foreground">Something went wrong on our end.</p>
      <button
        type="button"
        onClick={reset}
        className="inline-flex h-12 items-center gap-2 rounded-md bg-gradient-brand px-6 text-sm font-semibold text-white shadow-glow transition-all duration-300 hover:scale-[1.04]"
      >
        Try Again
      </button>
    </div>
  );
}
