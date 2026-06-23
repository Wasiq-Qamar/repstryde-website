import type { Metadata } from 'next';
import { FAQPageClient } from '@/components/FAQPageClient';
import { FAQS } from '@/lib/data';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Answers to common questions about RepStryde — pricing, privacy, coaches, cycle tracking and more.',
  openGraph: {
    title: 'RepStryde FAQ',
    description: 'Pricing, privacy, coaches, cycle tracking — answered.',
  },
};

const faqPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
      />
      <FAQPageClient faqs={FAQS} />
    </>
  );
}
