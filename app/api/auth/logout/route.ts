import { NextResponse } from 'next/server';
import { SESSION_COOKIE_NAME, buildSessionCookieOptions } from '@/lib/session';

export async function POST() {
  const response = NextResponse.json({ status: 'success' });
  response.cookies.set(SESSION_COOKIE_NAME, '', buildSessionCookieOptions(0));
  return response;
}