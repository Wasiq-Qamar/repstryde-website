import { NextResponse } from 'next/server';
import { FAQS } from '@/lib/data';

export const dynamic = 'force-static';

export async function GET() {
  return NextResponse.json({ faqs: FAQS });
}
