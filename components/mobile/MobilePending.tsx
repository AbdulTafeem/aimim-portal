// components/mobile/MobilePending.tsx
'use client';

import React, { useEffect, useRef } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { Bell, ShieldCheck } from 'lucide-react';
import { RecordItem } from '../../lib/utils';
import { GlassSurface } from '../LiquidGlass';
import SwipeRow from '../SwipeRow';
import { SPRING_SNAPPY, listItemVariants, stagger } from '../../lib/motion';
import { Avatar, StatusPill } from './MobileShared';

interface MobilePendingProps {
  pendingDms: RecordItem[];
  loading: boolean;
  visibleCount: number;
  setVisibleCount: React.Dispatch<React.SetStateAction<number>>;
  onSelectRecord: (item: RecordItem) => void;
  onWhatsApp: (item: RecordItem, e?: React.MouseEvent) => void;
  onMarkSent: (item: RecordItem, markState: boolean) => void;
}

const MobilePendingRowItem = React.memo(
  ({
    item,
    index,
    onSelect,
    onWhatsApp,
    onMarkSent,
  }: {
    item: RecordItem;
    index: number;
    onSelect: (item: RecordItem) => void;
    onWhatsApp: (item: RecordItem, e?: React.MouseEvent) => void;
    onMarkSent: (item: RecordItem, markState: boolean) => void;
  }) => {
    return (
      <m.div
        layout="position"
        variants={listItemVariants}
        custom={index}
        initial={index < 8 ? 'hidden' : false}
        animate="visible"
        exit="exit"
      >
        <SwipeRow item={item} onSelect={onSelect} onWhatsApp={onWhatsApp} onMarkSent={onMarkSent}>
          <Avatar name={item.worker} size={46} />
          <div className="body">
            <h4>{item.name}</h4>
            <small>{item.locality}</small>
          </div>
          <div className="end">
            <StatusPill status={item.status} />
          </div>
        </SwipeRow>
      </m.div>
    );
  },
  (prev, next) =>
    prev.item.id === next.item.id &&
    prev.item.name === next.item.name &&
    prev.item.locality === next.item.locality &&
    prev.item.status === next.item.status &&
    prev.item.dmSent === next.item.dmSent &&
    prev.item.worker === next.item.worker &&
    prev.item.phone === next.item.phone &&
    prev.item.doNotContact === next.item.doNotContact &&
    prev.onSelect === next.onSelect &&
    prev.onWhatsApp === next.onWhatsApp &&
    prev.onMarkSent === next.onMarkSent
);
MobilePendingRowItem.displayName = 'MobilePendingRowItem';

function MobilePendingComponent({
  pendingDms,
  loading,
  visibleCount,
  setVisibleCount,
  onSelectRecord,
  onWhatsApp,
  onMarkSent,
}: MobilePendingProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const hasMore = pendingDms.length > visibleCount;

  useEffect(() => {
    if (!hasMore || !sentinelRef.current) return;
    const el = sentinelRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) => prev + 30);
        }
      },
      { rootMargin: '240px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, setVisibleCount]);

  return (
    <m.div
      key="pending"
      initial={{ opacity: 0, y: 10, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.985 }}
      transition={SPRING_SNAPPY}
      className="m-stack"
    >
      <GlassSurface
        variant="card"
        className="m-card reveal"
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 16,
          borderColor: 'rgba(239,68,68,0.4)',
          boxShadow: '0 4px 12px rgba(239,68,68,0.1)',
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: '50%',
            background: 'rgba(239,68,68,0.1)',
            display: 'grid',
            placeItems: 'center',
            color: '#ef4444',
          }}
        >
          <Bell size={26} />
        </div>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 800 }}>Action desk</h2>
          <span style={{ fontSize: 13, fontWeight: 800, color: '#ef4444' }}>
            {pendingDms.length} updates pending
          </span>
        </div>
      </GlassSurface>

      {pendingDms.length === 0 && !loading ? (
        <GlassSurface
          variant="card"
          className="m-card reveal"
          style={{ alignItems: 'center', textAlign: 'center', padding: '40px 20px' }}
          {...stagger(1)}
        >
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              background: '#fff',
              border: '1px solid #e5e7eb',
              display: 'grid',
              placeItems: 'center',
              color: '#10b981',
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
              marginBottom: 12,
            }}
          >
            <ShieldCheck size={42} />
          </div>
          <h3 style={{ fontSize: 24, fontWeight: 800 }}>Inbox zero</h3>
          <p style={{ color: 'var(--ink-3)', maxWidth: 260 }}>
            Every applicant is caught up with their status updates.
          </p>
        </GlassSurface>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <AnimatePresence mode="popLayout" initial={false}>
            {pendingDms.slice(0, visibleCount).map((item, i) => (
              <MobilePendingRowItem
                key={item.id}
                item={item}
                index={i}
                onSelect={onSelectRecord}
                onWhatsApp={onWhatsApp}
                onMarkSent={onMarkSent}
              />
            ))}
          </AnimatePresence>
          {hasMore && (
            <div ref={sentinelRef} className="load-more">
              <button
                className="btn btn-block"
                style={{ maxWidth: 340 }}
                onClick={() => setVisibleCount((prev) => prev + 30)}
              >
                Load more
              </button>
            </div>
          )}
        </div>
      )}
    </m.div>
  );
}

const MobilePending = React.memo(MobilePendingComponent);
export default MobilePending;