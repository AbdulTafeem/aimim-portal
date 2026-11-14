// components/mobile/MobileRecords.tsx
'use client';

import React, { useEffect, useRef } from 'react';
import { m, MotionValue } from 'framer-motion';
import { Search, Filter } from 'lucide-react';
import { RecordItem, formatRef } from '../../lib/utils';
import { GlassSurface } from '../LiquidGlass';
import SwipeRow from '../SwipeRow';
import { SPRING_SNAPPY, listItemVariants } from '../../lib/motion';
import { Avatar, StatusPill } from './MobileShared';

interface MobileRecordsProps {
  filteredData: RecordItem[];
  visibleCount: number;
  setVisibleCount: React.Dispatch<React.SetStateAction<number>>;
  search: string;
  setSearch: (val: string) => void;
  statusFilter: string;
  setStatusFilter: (val: string) => void;
  hasExtraFilters: boolean;
  onOpenFilters: () => void;
  onSelectRecord: (item: RecordItem) => void;
  onWhatsApp: (item: RecordItem, e?: React.MouseEvent) => void;
  onMarkSent: (item: RecordItem, markState: boolean) => void;
  titleY: MotionValue<number>;
  titleOpacity: MotionValue<number>;
}

const MobileRecordRowItem = React.memo(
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
    const content = (
      <SwipeRow item={item} onSelect={onSelect} onWhatsApp={onWhatsApp} onMarkSent={onMarkSent}>
        <Avatar name={item.worker} size={46} />
        <div className="body">
          <h4>{item.name}</h4>
          <small className="font-mono">{formatRef(item.refId)}</small>
        </div>
        <div className="end">
          <StatusPill status={item.status} />
          {item.dmSent && <span className="sent">✓ Sent</span>}
        </div>
      </SwipeRow>
    );

    if (index < 8) {
      return (
        <m.div
          variants={listItemVariants}
          custom={index}
          initial="hidden"
          animate="visible"
        >
          {content}
        </m.div>
      );
    }

    return <div>{content}</div>;
  },
  (prev, next) =>
    prev.item.id === next.item.id &&
    prev.item.name === next.item.name &&
    prev.item.refId === next.item.refId &&
    prev.item.status === next.item.status &&
    prev.item.dmSent === next.item.dmSent &&
    prev.item.worker === next.item.worker &&
    prev.item.phone === next.item.phone &&
    prev.item.doNotContact === next.item.doNotContact &&
    prev.onSelect === next.onSelect &&
    prev.onWhatsApp === next.onWhatsApp &&
    prev.onMarkSent === next.onMarkSent
);
MobileRecordRowItem.displayName = 'MobileRecordRowItem';

function MobileRecordsComponent({
  filteredData,
  visibleCount,
  setVisibleCount,
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  hasExtraFilters,
  onOpenFilters,
  onSelectRecord,
  onWhatsApp,
  onMarkSent,
  titleY,
  titleOpacity,
}: MobileRecordsProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const hasMore = filteredData.length > visibleCount;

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
      key="records"
      initial={{ opacity: 0, y: 10, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.985 }}
      transition={SPRING_SNAPPY}
      className="m-stack"
    >
      <m.div style={{ y: titleY, opacity: titleOpacity }} className="m-greet">
        <h1 className="m-title">Records</h1>
        <p className="m-sub">{filteredData.length} matches found</p>
      </m.div>

      <div
        style={{
          position: 'sticky',
          top: '80px',
          zIndex: 40,
          background: 'var(--bg)',
          paddingBottom: '8px',
          paddingTop: '8px',
          marginTop: '-8px',
        }}
      >
        <div style={{ display: 'flex', gap: '8px' }}>
          <GlassSurface
            variant="pill"
            className="m-search lg-scrim"
            style={{ flex: 1, display: 'flex', alignItems: 'center', padding: '12px 16px', margin: 0, gap: 12 }}
          >
            <Search size={20} color="var(--ink-3)" />
            <input
              type="search"
              style={{
                border: 0,
                background: 'transparent',
                outline: 'none',
                width: '100%',
                fontWeight: 700,
                color: 'var(--ink)',
              }}
              placeholder="Search applicant..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </GlassSurface>
          <GlassSurface
            as="button"
            variant="pill"
            className="icon-btn lg-scrim"
            style={{ width: 48, height: 48, flexShrink: 0, margin: 0, position: 'relative' }}
            onClick={onOpenFilters}
            aria-label="Open filters"
          >
            <Filter size={20} />
            {hasExtraFilters && (
              <span
                style={{
                  position: 'absolute',
                  top: 10,
                  right: 10,
                  width: 10,
                  height: 10,
                  background: '#ef4444',
                  borderRadius: '50%',
                  border: '2px solid #fff',
                }}
              />
            )}
          </GlassSurface>
        </div>
        <div className="seg" style={{ marginTop: '12px', display: 'flex' }}>
          {['All', 'Pending', 'Approved', 'Rejected', 'DM Sent', 'Not Sent'].map((st) => (
            <button key={st} aria-pressed={statusFilter === st} onClick={() => setStatusFilter(st)}>
              {st}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {filteredData.slice(0, visibleCount).map((item, i) => (
          <MobileRecordRowItem
            key={item.id}
            item={item}
            index={i}
            onSelect={onSelectRecord}
            onWhatsApp={onWhatsApp}
            onMarkSent={onMarkSent}
          />
        ))}
      </div>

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
    </m.div>
  );
}

const MobileRecords = React.memo(MobileRecordsComponent);
export default MobileRecords;