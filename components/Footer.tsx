import Link from 'next/link';
import Image from 'next/image';
import { Instagram, Mail } from 'lucide-react';
import { WhatsAppIcon } from '@/components/icons/WhatsAppIcon';
import { WHATSAPP_LINK } from '@/lib/constants';

const SOCIAL_LINKS = [
  { Icon: Instagram, href: '#', external: true },
  { Icon: WhatsAppIcon, href: WHATSAPP_LINK, external: true },
  { Icon: Mail, href: '/contact', external: false },
];

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-2">
          <Link href="/" className="flex items-center gap-2.5">
            <Image src="/logo-icon.png" alt="RepStryde logo" width={32} height={32} className="h-8 w-8" />
            <span className="text-lg font-bold">
              Rep<span className="text-gradient">Stryde</span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Workouts, nutrition and coach connection in one place. Built for serious lifters and
            the coaches they trust.
          </p>
          <div className="mt-6 flex gap-3">
            {SOCIAL_LINKS.map(({ Icon, href, external }, i) => (
              <a
                key={i}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="grid size-9 place-items-center rounded-md border border-white/10 text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <FooterCol
          title="Product"
          links={[
            ['Features', '/#product'],
            ['How It Works', '/#how-it-works'],
            ['Why RepStryde', '/#why-us'],
            ['Download', '/download'],
          ]}
        />
        <FooterCol
          title="Company"
          links={[
            ['About', '/#about'],
            ['Contact', '/contact'],
            ['FAQ', '/faq'],
          ]}
        />
        <FooterCol
          title="Legal"
          links={[
            ['Terms of Service', '/terms'],
            ['Privacy Policy', '/privacy'],
          ]}
        />
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>&copy; {new Date().getFullYear()} RepStryde. All rights reserved.</p>
          <p>Built for athletes. Trusted by coaches.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h4 className="text-sm font-semibold text-foreground">{title}</h4>
      <ul className="mt-4 space-y-2.5">
        {links.map(([label, href]) => (
          <li key={href}>
            <Link href={href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Footer;
