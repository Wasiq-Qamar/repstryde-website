import type { Metadata } from 'next';
import fs from 'node:fs';
import path from 'node:path';
import { LegalDoc } from '@/components/LegalDoc';
import { LEGAL_LAST_UPDATED } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Read the RepStryde Terms of Service — user responsibilities, liability, data ownership, and more.',
};

export default function TermsPage() {
  const content = fs.readFileSync(path.join(process.cwd(), 'docs', 'TERMS_OF_SERVICE.md'), 'utf-8');

  return <LegalDoc title="Terms of Service" content={content} lastUpdated={LEGAL_LAST_UPDATED} />;
}
