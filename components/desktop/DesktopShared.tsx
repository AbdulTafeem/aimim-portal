// components/desktop/DesktopShared.tsx
'use client';

import React from 'react';
import { m } from 'framer-motion';
import { isApproved, isRejected } from '../../lib/utils';
import { Badge } from '../UIComponents';
import { Avatar } from '../mobile/MobileShared';
import { backdropVariants, modalVariants, drawerVariants } from '../../lib/motion';

export const DkStatusPill = React.memo(({ status }: { status: string }) => {
  if (isApproved(status)) {
    return <Badge tone="approved">Approved</Badge>;
  }
  if (isRejected(status)) {
    return <Badge tone="rejected">Rejected</Badge>;
  }
  return <Badge tone="pending">Pending</Badge>;
});
DkStatusPill.displayName = 'DkStatusPill';

export const DkMemberBadge = React.memo(({ name }: { name: string }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
    <Avatar name={name} size={26} />
    <span>{name}</span>
  </span>
));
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
          visible: {
            y: 0,
            transition: { type: 'spring' as const, stiffness: 400, damping: 35 },
          },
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
        className={`panel panel-${variant}`}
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