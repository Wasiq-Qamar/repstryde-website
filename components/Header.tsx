'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const sectionNav = [
  { id: 'product', label: 'Product' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'why-us', label: 'Why Us' },
  { id: 'about', label: 'About' },
] as const;

const pageNav = [
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goToSection = (id: string) => {
    setOpen(false);
    if (pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      router.push(`/#${id}`);
    }
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-colors duration-300',
        scrolled
          ? 'border-white/8 bg-background/85 backdrop-blur-xl'
          : 'border-transparent bg-background/40 backdrop-blur-md'
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <Image src="/logo-icon.png" alt="RepStryde logo" width={32} height={32} priority className="h-8 w-8" />
          <span className="text-lg font-bold tracking-tight">
            Rep<span className="text-gradient">Stryde</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {sectionNav.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => goToSection(n.id)}
              className="group relative text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {n.label}
              <span className="pointer-events-none absolute -bottom-1 left-0 h-px w-0 bg-gradient-brand transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
          {pageNav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={cn(
                'group relative text-sm font-medium text-muted-foreground transition-colors hover:text-foreground',
                pathname === n.href && 'text-foreground'
              )}
            >
              {n.label}
              <span className="pointer-events-none absolute -bottom-1 left-0 h-px w-0 bg-gradient-brand transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/download"
            className="inline-flex h-9 items-center rounded-md bg-gradient-brand px-4 text-sm font-semibold text-white shadow-glow transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_0_50px_-8px_rgba(95,45,254,0.8)]"
          >
            Get the App
          </Link>
        </div>

        <button
          className="rounded-md p-2 text-foreground lg:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/5 bg-background lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
            {sectionNav.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => goToSection(n.id)}
                className="rounded-md px-3 py-2 text-left text-sm font-medium text-muted-foreground hover:bg-white/5 hover:text-foreground"
              >
                {n.label}
              </button>
            ))}
            {pageNav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-white/5 hover:text-foreground"
              >
                {n.label}
              </Link>
            ))}
            <Link
              href="/download"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex h-10 items-center justify-center rounded-md bg-gradient-brand px-4 text-sm font-semibold text-white"
            >
              Get the App
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;
