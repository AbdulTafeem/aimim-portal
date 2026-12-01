import { NextRequest, NextResponse } from 'next/server';
import { callAppsScript } from '@/lib/apps-script';
import {
  SESSION_COOKIE_NAME,
  buildSessionCookieOptions,
  signSessionToken,
} from '@/lib/session';

const failedAttempts = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_FAILED_ATTEMPTS = 15;

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return req.headers.get('x-real-ip') || 'unknown';
}

function isBlocked(ip: string): boolean {
  const now = Date.now();
  const entry = failedAttempts.get(ip);
  if (!entry) return false;
  if (now > entry.resetAt) {
    failedAttempts.delete(ip);
    return false;
  }
  return entry.count >= MAX_FAILED_ATTEMPTS;
}

function recordFailure(ip: string): void {
  const now = Date.now();
  const entry = failedAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    failedAttempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);

    if (isBlocked(ip)) {
      return NextResponse.json(
        {
          status: 'rate_limited',
          message: 'Too many failed attempts. Please wait 10 minutes and try again.',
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
      action: 'VERIFY_PASSKEY',
      passkey,
      clientBucket: ip,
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
      recordFailure(ip);
      return NextResponse.json(
        {
          status: 'unauthorized',
          message: result.message || 'Invalid executive passkey.',
        },
        { status: 401 }
      );
    }

    failedAttempts.delete(ip);

    const token = await signSessionToken(operatorName);
    const response = NextResponse.json({
      status: 'success',
      operatorName,
    });

    response.cookies.set(SESSION_COOKIE_NAME, token, buildSessionCookieOptions());
    return response;
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unexpected server error';
    return NextResponse.json(
      { status: 'error', message: msg },
      { status: 500 }
    );
  }
}
