import type { Metadata } from 'next';
import { DownloadPageClient } from '@/components/DownloadPageClient';

export const metadata: Metadata = {
  title: 'Download — Join the Waitlist',
  description: 'RepStryde launches soon on iOS and Android. Join the waitlist to be first in.',
  openGraph: {
    title: 'Download RepStryde',
    description: 'Coming soon to iOS and Android. Join the waitlist.',
  },
};

export default function DownloadPage() {
  return <DownloadPageClient />;
}
