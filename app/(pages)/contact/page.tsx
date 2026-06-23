import type { Metadata } from 'next';
import { ContactPageClient } from '@/components/ContactPageClient';
import { SUPPORT_EMAIL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with the RepStryde team — feedback, partnerships, press, support.',
  openGraph: {
    title: 'Contact RepStryde',
    description: "We'd love to hear from athletes, coaches and partners.",
  },
};

const contactPointSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPoint',
  contactType: 'Customer Service',
  email: SUPPORT_EMAIL,
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPointSchema) }}
      />
      <ContactPageClient />
    </>
  );
}
