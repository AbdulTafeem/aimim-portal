// components/mobile/MobileShared.tsx
'use client';

import React from 'react';
import { ShieldCheck, UserX, Clock } from 'lucide-react';
import { isApproved, isRejected } from '../../lib/utils';

export const StatusPill = React.memo(({ status }: { status: string }) => {
  if (isApproved(status)) {
    return (
      <span className="status status-ok">
        <ShieldCheck size={13} /> Approved
      </span>
    );
  }
  if (isRejected(status)) {
    return (
      <span className="status status-bad">
        <UserX size={13} /> Rejected
      </span>
    );
  }
  return (
    <span className="status status-warn">
      <Clock size={13} /> Pending
    </span>
  );
});
StatusPill.displayName = 'StatusPill';

export const getInitialAndColor = (name: string) => {
  const initial = name && name !== 'Unassigned' ? name.charAt(0).toUpperCase() : '?';
  const colors = ['#10B981', '#3B82F6', '#8B5CF6', '#EC4899', '#F43F5E', '#06B6D4'];
  const color = name === 'Unassigned' ? '#9CA3AF' : colors[name ? name.charCodeAt(0) % colors.length : 0];
  return { initial, color };
};

export const Avatar = React.memo(({ name, size = 40 }: { name: string; size?: number }) => {
  const { initial, color } = getInitialAndColor(name);
  return (
    <div
      className="avatar"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.4,
        background: `linear-gradient(135deg, ${color}cc, ${color})`,
      }}
    >
      {initial}
    </div>
  );
});
Avatar.displayName = 'Avatar';

export const MemberBadge = React.memo(({ name }: { name: string }) => (
  <span className="member">
    <Avatar name={name} size={30} />
    {name}
  </span>
));
MemberBadge.displayName = 'MemberBadge';

export const todayLabel = () =>
  new Date().toLocaleDateString('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

export const greetingFor = () => {
  const h = parseInt(
    new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata', hour: 'numeric', hour12: false }),
    10
  );
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
};