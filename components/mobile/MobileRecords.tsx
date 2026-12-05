// components/mobile/MobileRecords.tsx
'use client';

import React, { useEffect, useRef } from 'react';
import { m, MotionValue } from 'framer-motion';
import { SlidersHorizontal, ChevronRight, SearchX } from 'lucide-react';
import { RecordItem, normalizeForm } from '../../lib/utils';
import SwipeRow from '../SwipeRow';
import {
  SearchField,
  IconButton,
  Button,
  Card,
} from '../UIComponents';
import { listItemVariants } from '../../lib/motion';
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
  titleY?: MotionValue<number>;
  titleOpacity?: MotionValue<number>;
}

const STATUS_OPTIONS = ['All', 'Pending', 'Approved', 'Rejected', 'DM Sent', 'Not Sent'];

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
    const formLabel = normalizeForm(item.type);
    const subParts = [
      item.locality,
      formLabel !== 'Unknown' ? formLabel : null,
      item.appliedDate !== '—' ? item.appliedDate : null,
    ].filter(Boolean);

    const row = (
      <SwipeRow
        item={item}
        onSelect={onSelect}
        onWhatsApp={onWhatsApp}
        onMarkSent={onMarkSent}
      >
        <div className="ios-rec-row">
          <Avatar name={item.name} size={36} />

          <div className="ios-rec-row__main">
            <div className="ios-rec-row__line1">
              <div className="ios-rec-row__name">{item.name}</div>
              <StatusPill status={item.status} />
            </div>

            <div className="ios-rec-row__line2">
              <div className="ios-rec-row__sub">{subParts.join(' · ')}</div>
              {item.dmSent && <span className="ios-rec-row__sent">✓ Sent</span>}
            </div>
          </div>

          <ChevronRight
            size={18}
            style={{ color: 'var(--ink-tertiary)', flexShrink: 0 }}
            aria-hidden="true"
          />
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
          className="ios-grouped-item"
        >
          {row}
        </m.div>
      );
    }

    return <div className="ios-grouped-item">{row}</div>;
  },
  (prev, next) =>
    prev.item.id === next.item.id &&
    prev.item.name === next.item.name &&
    prev.item.refId === next.item.refId &&
    prev.item.status === next.item.status &&
    prev.item.dmSent === next.item.dmSent &&
    prev.item.locality === next.item.locality &&
    prev.item.type === next.item.type &&
    prev.item.appliedDate === next.item.appliedDate &&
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
    <div className="ios-m-stack">
      {/* Sticky Search & Scrollable Filter Chips with Edge Fade */}
      <div className="ios-m-records-sticky">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <SearchField
              value={search}
              onChange={setSearch}
              placeholder="Name, ref ID, or phone"
              ariaLabel="Search records"
            />
          </div>
          <IconButton
            label="Filter records"
            onClick={onOpenFilters}
            style={{ position: 'relative' }}
          >
            <SlidersHorizontal size={18} />
            {hasExtraFilters && <span className="ios-filter-dot" aria-hidden="true" />}
          </IconButton>
        </div>

        <div className="ios-chip-scroll-wrap">
          <div className="ios-chip-strip" role="group" aria-label="Filter by status">
            {STATUS_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                className="ios-chip"
                aria-pressed={statusFilter === opt}
                onClick={() => setStatusFilter(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grouped Inset List of Records */}
      {filteredData.length === 0 ? (
        <Card
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            padding: '32px 16px',
            gap: 8,
          }}
        >
          <SearchX size={28} style={{ color: 'var(--ink-tertiary)' }} />
          <h3>No matching records</h3>
          <p className="caption">Try clearing your search or status filter.</p>
        </Card>
      ) : (
        <div className="ios-grouped-list">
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
      )}

      {hasMore && (
        <div ref={sentinelRef} className="load-more">
          <Button
            variant="secondary"
            block
            onClick={() => setVisibleCount((prev) => prev + 30)}
          >
            Load more ({filteredData.length - visibleCount} remaining)
          </Button>
        </div>
      )}
    </div>
  );
}

const MobileRecords = React.memo(MobileRecordsComponent);
export default MobileRecords;