import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { PageHero } from '@/components/PageHero';
import { formatDate } from '@/lib/utils';
import { SUPPORT_EMAIL } from '@/lib/constants';

interface LegalDocProps {
  title: string;
  content: string;
  lastUpdated: Date;
}

export const LegalDoc: React.FC<LegalDocProps> = ({ title, content, lastUpdated }) => {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} subtitle={`Last updated: ${formatDate(lastUpdated)}`} />
      <article className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="prose-legal space-y-5 text-sm leading-relaxed text-muted-foreground">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
        </div>
        <div className="mt-10 rounded-2xl border border-white/10 bg-surface p-6 text-sm text-muted-foreground">
          Questions about this document? Contact us at{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-accent-cyan underline">
            {SUPPORT_EMAIL}
          </a>
          .
        </div>
      </article>
    </>
  );
};

export default LegalDoc;
