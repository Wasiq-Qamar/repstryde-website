import type { Metadata } from 'next';
import fs from 'node:fs';
import path from 'node:path';
import { LegalDoc } from '@/components/LegalDoc';
import { LEGAL_LAST_UPDATED } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Read the RepStryde Privacy Policy — what data we collect, how we use it, coach access, and your rights.',
};

export default function PrivacyPage() {
  const content = fs.readFileSync(path.join(process.cwd(), 'docs', 'PRIVACY_POLICY.md'), 'utf-8');

  return <LegalDoc title="Privacy Policy" content={content} lastUpdated={LEGAL_LAST_UPDATED} />;
}
