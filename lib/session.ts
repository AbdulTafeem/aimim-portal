import 'server-only';
import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

export const SESSION_COOKIE_NAME = 'aimim_portal_session';
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface PortalSession {
  role: 'staff';
  operatorName: string;
  iat?: number;
  exp?: number;
}

function getSessionSecretKey(): Uint8Array {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.trim().length < 32) {
    throw new Error('Server configuration error: SESSION_SECRET is missing or too short.');
  }
  return new TextEncoder().encode(secret.trim());
}

export async function signSessionToken(operatorName = 'Team'): Promise<string> {
  const cleanName = String(operatorName || 'Team')
    .replace(/[\r\n\t]/g, ' ')
    .trim()
    .slice(0, 60) || 'Team';

  return new SignJWT({
    role: 'staff',
    operatorName: cleanName,
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(getSessionSecretKey());
}

export async function verifySessionToken(token: string | undefined | null): Promise<PortalSession | null> {
  if (!token || typeof token !== 'string') return null;
  try {
    const { payload } = await jwtVerify(token, getSessionSecretKey(), {
      algorithms: ['HS256'],
    });
    if (payload.role !== 'staff') return null;
    return {
      role: 'staff',
      operatorName: typeof payload.operatorName === 'string' && payload.operatorName.trim()
        ? payload.operatorName.trim().slice(0, 60)
        : 'Team',
      iat: payload.iat,
      exp: payload.exp,
    };
  } catch {
    return null;
  }
}

export async function getServerSession(): Promise<PortalSession | null> {
  const cookieStore = cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function buildSessionCookieOptions(maxAge: number = SESSION_TTL_SECONDS) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge,
  };
}