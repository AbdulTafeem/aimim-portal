// components/desktop/DesktopShared.tsx
'use client';

import React from 'react';
import { m } from 'framer-motion';
import { ShieldCheck, UserX, Clock } from 'lucide-react';
import { isApproved, isRejected } from '../../lib/utils';
import { getInitialAndColor } from '../mobile/MobileShared';
import { backdropVariants, modalVariants, drawerVariants } from '../../lib/motion';

export const DkStatusPill = React.memo(({ status }: { status: string }) => {
  if (isApproved(status)) {
    return (
      <span className="dk-status dk-status-ok">
        <ShieldCheck size={14} /> Approved
      </span>
    );
  }
  if (isRejected(status)) {
    return (
      <span className="dk-status dk-status-bad">
        <UserX size={14} /> Rejected
      </span>
    );
  }
  return (
    <span className="dk-status dk-status-warn">
      <Clock size={14} /> Pending
    </span>
  );
});
DkStatusPill.displayName = 'DkStatusPill';

export const DkMemberBadge = React.memo(({ name }: { name: string }) => {
  const { initial, color } = getInitialAndColor(name);
  return (
    <span className="dk-member">
      <div className="dk-avatar" style={{ background: color }}>
        {initial}
      </div>
      {name}
    </span>
  );
});
DkMemberBadge.displayName = 'DkMemberBadge';

export type OverlayVariant = 'center' | 'sheet' | 'drawer';

export const Overlay = ({
  variant,
  onClose,
  label,
  z = 2000,
  children,
}: {
  variant: OverlayVariant;
  onClose: () => void;
  label: string;
  z?: number;
  children: React.ReactNode;
}) => {
  const panelVariants =
    variant === 'drawer'
      ? drawerVariants
      : variant === 'sheet'
      ? {
          hidden: { y: '100%' },
          visible: { y: 0, transition: { type: 'spring' as const, stiffness: 360, damping: 34 } },
          exit: { y: '100%', transition: { duration: 0.2 } },
        }
      : modalVariants;

  return (
    <div
      className={`overlay overlay-${variant}`}
      style={{ zIndex: z }}
      role="dialog"
      aria-modal="true"
      aria-label={label}
    >
      <m.div
        className="overlay-back"
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onPointerDown={onClose}
      />
      <m.div
        className={`glass glass-strong panel panel-${variant}`}
        variants={panelVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
      >
        {variant === 'sheet' && <div className="grabber" />}
        {children}
      </m.div>
    </div>
  );
};