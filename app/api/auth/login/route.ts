import { NextRequest, NextResponse } from 'next/server';
import { callAppsScript } from '@/lib/apps-script';
import {
  SESSION_COOKIE_NAME,
  buildSessionCookieOptions,
  signSessionToken,
} from '@/lib/session';

// Lightweight per-instance IP brute-force guard (pairs with Apps Script CacheService lockout)
const attempts = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_ATTEMPTS = 8;

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return req.headers.get('x-real-ip') || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (!entry || now > entry.resetAt) {
    attempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_ATTEMPTS;
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);

  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        status: 'rate_limited',
        message: 'Too many login attempts. Please wait 10 minutes and try again.',
      },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { status: 'error', message: 'Invalid request payload.' },
      { status: 400 }
    );
  }

  const rawPasskey =
    typeof body.passkey === 'string'
      ? body.passkey
      : typeof body.password === 'string'
      ? body.password
      : '';

  const passkey = rawPasskey.trim();
  if (!passkey || passkey.length > 128) {
    return NextResponse.json(
      { status: 'unauthorized', message: 'Please enter a valid passkey.' },
      { status: 400 }
    );
  }

  const operatorName =
    typeof body.operatorName === 'string' && body.operatorName.trim()
      ? body.operatorName.trim().slice(0, 60)
      : 'Team';

  const result = await callAppsScript({
    action: 'login',
    password: passkey,
    passkey,
    clientIp: ip,
  });

  if (result.status === 'rate_limited') {
    return NextResponse.json(
      {
        status: 'rate_limited',
        message: result.message || 'Too many failed attempts. Please wait before retrying.',
      },
      { status: 429 }
    );
  }

  if (result.status !== 'success') {
    return NextResponse.json(
      {
        status: 'unauthorized',
        message: result.message || 'Invalid team passkey.',
      },
      { status: 401 }
    );
  }

  // Clear local IP counter upon successful login
  attempts.delete(ip);

  const token = await signSessionToken(operatorName);
  const response = NextResponse.json({
    status: 'success',
    operatorName,
  });

  response.cookies.set(SESSION_COOKIE_NAME, token, buildSessionCookieOptions());
  return response;
}