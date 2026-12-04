// components/mobile/MobileShared.tsx
'use client';

import React from 'react';
import { isApproved, isRejected } from '../../lib/utils';
import { Badge } from '../UIComponents';

const AVATAR_TOKENS = [
  'var(--avatar-1)',
  'var(--avatar-2)',
  'var(--avatar-3)',
  'var(--avatar-4)',
  'var(--avatar-5)',
  'var(--avatar-6)',
];

export function getInitialAndColor(name: string) {
  const clean = (name || 'M').trim();
  const initial = clean.charAt(0).toUpperCase() || 'M';
  let hash = 0;
  for (let i = 0; i < clean.length; i++) {
    hash = clean.charCodeAt(i) + ((hash << 5) - hash);
  }
  const color = AVATAR_TOKENS[Math.abs(hash) % AVATAR_TOKENS.length];
  return { initial, color };
}

export const Avatar = React.memo(
  ({ name, size = 32 }: { name: string; size?: number }) => {
    const { initial, color } = getInitialAndColor(name);
    return (
      <span
        aria-hidden="true"
        style={{
          width: size,
          height: size,
          minWidth: size,
          minHeight: size,
          borderRadius: '9999px',
          backgroundColor: color,
          color: '#ffffff',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: Math.round(size * 0.44),
          fontWeight: 500,
          lineHeight: 1,
          flexShrink: 0,
          userSelect: 'none',
        }}
      >
        {initial}
      </span>
    );
  }
);
Avatar.displayName = 'Avatar';

export const StatusPill = React.memo(({ status }: { status: string }) => {
  if (isApproved(status)) {
    return <Badge tone="approved">Approved</Badge>;
  }
  if (isRejected(status)) {
    return <Badge tone="rejected">Rejected</Badge>;
  }
  return <Badge tone="pending">Pending</Badge>;
});
StatusPill.displayName = 'StatusPill';

export function todayLabel(): string {
  try {
    return new Date().toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'short',
      timeZone: 'Asia/Kolkata',
    });
  } catch {
    return 'Today';
  }
}

export function greetingFor(): string {
  try {
    const hourStr = new Date().toLocaleString('en-US', {
      hour: 'numeric',
      hour12: false,
      timeZone: 'Asia/Kolkata',
    });
    const h = parseInt(hourStr, 10);
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  } catch {
    return 'Welcome';
  }
}