import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { z } from 'zod';
import { CONTACT_FORM_DESTINATION_EMAIL } from '@/lib/constants';

const contactSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().min(1).email(),
  subject: z.string().min(1).max(150),
  message: z.string().min(1).max(1000),
});

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);
  if (!entry || entry.resetAt < now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }
  entry.count += 1;
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for') ?? 'unknown';

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { success: false, message: 'Too many submissions. Please try again later.' },
      { status: 429 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { success: false, message: 'Please check your input and try again.' },
      { status: 400 }
    );
  }

  const { name, email, subject, message } = parsed.data;
  const ticketId = `TICKET-${Date.now()}`;

  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    const resend = new Resend(resendApiKey);
    const { error } = await resend.emails.send({
      from: 'RepStryde Contact Form <contact@repstryde.com>',
      to: CONTACT_FORM_DESTINATION_EMAIL,
      replyTo: email,
      subject: `REPSTRYDE CONTACT - ${subject}`,
      html: `
        <p><strong>Ticket:</strong> ${ticketId}</p>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, '<br />')}</p>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json(
        { success: false, message: 'Something went wrong sending your message. Please try again.' },
        { status: 502 }
      );
    }
  } else {
    console.warn('RESEND_API_KEY not set — contact form submission was not emailed.', {
      ticketId,
      name,
      email,
      subject,
    });
  }

  return NextResponse.json({
    success: true,
    message: 'Message sent! We will reply within 24-48 hours.',
    data: { ticketId },
  });
}
