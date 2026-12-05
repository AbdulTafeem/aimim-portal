// components/mobile/MobilePending.tsx
'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import {
  MessageCircle,
  Check,
  CheckCircle2,
  Loader2,
  ChevronRight,
} from 'lucide-react';
import {
  RecordItem,
  normalizeStatus,
  normalizeForm,
  cleanPhoneNumber,
} from '../../lib/utils';
import { Button, Card } from '../UIComponents';
import { Avatar, StatusPill } from './MobileShared';

interface MobilePendingProps {
  pendingDms: RecordItem[];
  loading: boolean;
  visibleCount: number;
  setVisibleCount: React.Dispatch<React.SetStateAction<number>>;
  isWritingDmId: string | null;
  onSelectRecord: (item: RecordItem) => void;
  onWhatsApp: (item: RecordItem, e?: React.MouseEvent) => void;
  onMarkSent: (item: RecordItem, markState: boolean) => void;
}

const TEMPLATE_GROUPS: {
  key: 'Approved' | 'Rejected' | 'Pending';
  header: string;
}[] = [
  { key: 'Approved', header: 'Approval Announcement' },
  { key: 'Rejected', header: 'Correction Request' },
  { key: 'Pending', header: 'Review Underway Update' },
];

const PendingDmRow = React.memo(
  ({
    item,
    isWriting,
    onSelect,
    onWhatsApp,
    onMarkSent,
  }: {
    item: RecordItem;
    isWriting: boolean;
    onSelect: (item: RecordItem) => void;
    onWhatsApp: (item: RecordItem, e?: React.MouseEvent) => void;
    onMarkSent: (item: RecordItem, markState: boolean) => void;
  }) => {
    const phoneData = cleanPhoneNumber(item.phone);
    const canContact = phoneData.isValid && !item.doNotContact;
    const formLabel = normalizeForm(item.type);
    const subParts = [
      item.locality,
      formLabel !== 'Unknown' ? formLabel : null,
      item.refId !== '—' ? item.refId : null,
    ].filter(Boolean);

    return (
      <div className="ios-dm-row m-row-item">
        <button
          type="button"
          className="ios-dm-row__top"
          onClick={() => onSelect(item)}
          aria-label={`Open details for ${item.name}`}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0, flex: 1 }}>
            <Avatar name={item.name} size={38} />
            <div className="ios-dm-row__info">
              <div className="ios-dm-row__name">{item.name}</div>
              <div className="ios-dm-row__sub">{subParts.join(' · ')}</div>
            </div>
          </div>
          <div className="ios-dm-row__right">
            <StatusPill status={item.status} />
            <ChevronRight
              size={18}
              style={{ color: 'var(--ink-tertiary)' }}
              aria-hidden="true"
            />
          </div>
        </button>

        <div className="ios-dm-row__actions">
          <Button
            type="button"
            variant="primary"
            className="ios-dm-row__wa"
            disabled={!canContact || isWriting}
            onClick={(e) => onWhatsApp(item, e)}
          >
            <MessageCircle size={17} />
            <span>Send on WhatsApp</span>
          </Button>

          <Button
            type="button"
            variant="secondary"
            className="ios-dm-row__mark"
            disabled={isWriting}
            onClick={() => onMarkSent(item, true)}
          >
            {isWriting ? (
              <Loader2 size={17} className="animate-spin" />
            ) : (
              <>
                <Check size={17} />
                <span>Mark sent</span>
              </>
            )}
          </Button>
        </div>
      </div>
    );
  },
  (prev, next) =>
    prev.item.id === next.item.id &&
    prev.item.name === next.item.name &&
    prev.item.refId === next.item.refId &&
    prev.item.status === next.item.status &&
    prev.item.locality === next.item.locality &&
    prev.item.type === next.item.type &&
    prev.item.phone === next.item.phone &&
    prev.item.doNotContact === next.item.doNotContact &&
    prev.isWriting === next.isWriting &&
    prev.onSelect === next.onSelect &&
    prev.onWhatsApp === next.onWhatsApp &&
    prev.onMarkSent === next.onMarkSent
);
PendingDmRow.displayName = 'PendingDmRow';

function MobilePendingComponent({
  pendingDms,
  loading,
  visibleCount,
  setVisibleCount,
  isWritingDmId,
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

  const groupedSections = useMemo(() => {
    const slice = pendingDms.slice(0, visibleCount);
    const buckets: Record<'Approved' | 'Rejected' | 'Pending', RecordItem[]> = {
      Approved: [],
      Rejected: [],
      Pending: [],
    };
    for (let i = 0; i < slice.length; i++) {
      const item = slice[i];
      const st = normalizeStatus(item.status) as 'Approved' | 'Rejected' | 'Pending';
      buckets[st].push(item);
    }
    return TEMPLATE_GROUPS.map((g) => ({
      ...g,
      items: buckets[g.key],
    })).filter((g) => g.items.length > 0);
  }, [pendingDms, visibleCount]);

  if (pendingDms.length === 0 && !loading) {
    return (
      <div className="ios-m-stack">
        <Card className="ios-dm-empty">
          <div className="ios-dm-empty__icon" aria-hidden="true">
            <CheckCircle2 size={32} />
          </div>
          <h2>All caught up</h2>
          <p className="caption">
            Every applicant has received their latest Voter ID status update.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="ios-m-stack">
      {groupedSections.map((group) => (
        <section key={group.key} className="ios-group-wrap">
          <div className="ios-group-header">
            {group.header} ({group.items.length})
          </div>
          <div className="ios-grouped-list">
            {group.items.map((item) => (
              <PendingDmRow
                key={item.id}
                item={item}
                isWriting={isWritingDmId === item.id}
                onSelect={onSelectRecord}
                onWhatsApp={onWhatsApp}
                onMarkSent={onMarkSent}
              />
            ))}
          </div>
        </section>
      ))}

      {hasMore && (
        <div ref={sentinelRef} className="load-more">
          <Button
            type="button"
            variant="secondary"
            block
            onClick={() => setVisibleCount((prev) => prev + 30)}
          >
            Load more ({pendingDms.length - visibleCount} remaining)
          </Button>
        </div>
      )}
    </div>
  );
}

const MobilePending = React.memo(MobilePendingComponent);
export default MobilePending;