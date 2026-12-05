// components/desktop/DesktopRecords.tsx
'use client';

import React, { useRef, useCallback, useEffect } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import {
  Download,
  CheckCircle2,
  Phone,
  ChevronDown,
  ChevronRight,
  ArrowUpDown,
  SearchX,
  Loader2,
  MessageCircle,
  Check,
  RotateCcw,
} from 'lucide-react';
import { RecordItem, normalizeStatus, formatRef, cleanPhoneNumber } from '../../lib/utils';
import { DkStatusPill, DkMemberBadge } from './DesktopShared';
import {
  Badge,
  Button,
  Card,
  SearchField,
} from '../UIComponents';

export type SortField = 'name' | 'refId' | 'locality' | 'type' | 'status' | 'appliedDate' | 'worker';

const ROW_HEIGHT = 56;

const DkSortTh = React.memo(
  ({
    field,
    currentSort,
    currentOrder,
    onSort,
    children,
  }: {
    field: SortField;
    currentSort: SortField;
    currentOrder: 'asc' | 'desc';
    onSort: (f: SortField) => void;
    children: React.ReactNode;
  }) => (
    <th
      onClick={() => onSort(field)}
      style={{ top: 0, cursor: 'pointer', userSelect: 'none' }}
      aria-sort={
        currentSort === field ? (currentOrder === 'asc' ? 'ascending' : 'descending') : 'none'
      }
    >
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
        {children}
        <ArrowUpDown
          size={13}
          style={{
            opacity: currentSort === field ? 1 : 0.35,
            color: currentSort === field ? 'var(--accent-periwinkle)' : 'inherit',
          }}
        />
      </span>
    </th>
  )
);
DkSortTh.displayName = 'DkSortTh';

const DesktopRecordRow = React.memo(
  ({
    item,
    isSelected,
    isChecked,
    isWriting,
    onSelect,
    onToggleCheck,
    onWhatsApp,
    onMarkSent,
  }: {
    item: RecordItem;
    isSelected: boolean;
    isChecked: boolean;
    isWriting: boolean;
    onSelect: (item: RecordItem) => void;
    onToggleCheck: (id: string, checked: boolean) => void;
    onWhatsApp: (item: RecordItem, e?: React.MouseEvent) => void;
    onMarkSent: (item: RecordItem, markState: boolean) => Promise<void>;
  }) => {
    const canContact = cleanPhoneNumber(item.phone).isValid && !item.doNotContact;

    return (
      <tr
        style={{ height: ROW_HEIGHT }}
        className={`group ${isSelected || isChecked ? 'is-selected' : ''}`}
        onClick={() => onSelect(item)}
      >
        <td onClick={(e) => e.stopPropagation()} style={{ height: ROW_HEIGHT, textAlign: 'center', width: 44 }}>
          <input
            type="checkbox"
            style={{ width: 16, height: 16, cursor: 'pointer', accentColor: 'var(--accent)' }}
            checked={isChecked}
            onChange={(e) => onToggleCheck(item.id, e.target.checked)}
            aria-label={`Select ${item.name}`}
          />
        </td>
        <td style={{ height: ROW_HEIGHT, fontWeight: 480 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span>{item.name}</span>
            {item.isDuplicate && <Badge tone="pending">Dup</Badge>}
            {item.doNotContact && <Badge tone="rejected">DNC</Badge>}
          </div>
        </td>
        <td style={{ height: ROW_HEIGHT }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span className="tabular-nums">{formatRef(item.refId)}</span>
            <span className="fine-print tabular-nums">{item.appliedDate}</span>
          </div>
        </td>
        <td style={{ height: ROW_HEIGHT }}>{item.locality}</td>
        <td style={{ height: ROW_HEIGHT }}>
          <DkStatusPill status={item.status} />
        </td>
        <td style={{ height: ROW_HEIGHT }}>
          {isWriting ? (
            <Loader2 size={16} className="animate-spin" style={{ color: 'var(--ink-secondary)' }} />
          ) : item.dmSent ? (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                color: 'var(--status-ok)',
                fontWeight: 460,
              }}
            >
              <CheckCircle2 size={14} /> Sent
            </span>
          ) : (
            <span style={{ color: 'var(--ink-tertiary)' }}>Not sent</span>
          )}
        </td>
        <td className="tabular-nums" style={{ height: ROW_HEIGHT, color: 'var(--ink-secondary)' }}>
          {item.phone !== '—' ? `•••• ••• ${item.phone.slice(-4)}` : '—'}
        </td>
        <td style={{ height: ROW_HEIGHT }}>
          <DkMemberBadge name={item.worker} />
        </td>
        <td
          onClick={(e) => e.stopPropagation()}
          style={{ height: ROW_HEIGHT, textAlign: 'right', whiteSpace: 'nowrap', width: 112 }}
        >
          <div className="inline-flex items-center justify-end gap-1">
            <div className="opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity inline-flex items-center gap-1">
              <button
                type="button"
                className="dk-icon-btn"
                style={{ width: 32, height: 32 }}
                disabled={!canContact}
                onClick={(e) => onWhatsApp(item, e)}
                title={canContact ? 'Send WhatsApp' : 'Cannot contact'}
                aria-label={`Send WhatsApp to ${item.name}`}
              >
                <MessageCircle size={14} />
              </button>
              <button
                type="button"
                className="dk-icon-btn"
                style={{ width: 32, height: 32 }}
                disabled={isWriting}
                onClick={() => onMarkSent(item, !item.dmSent)}
                title={item.dmSent ? 'Undo DM sent' : 'Mark DM sent'}
                aria-label={item.dmSent ? `Undo sent for ${item.name}` : `Mark sent for ${item.name}`}
              >
                {item.dmSent ? <RotateCcw size={14} /> : <Check size={14} />}
              </button>
            </div>
            <button
              type="button"
              onClick={() => onSelect(item)}
              aria-label={`Open ${item.name}`}
              style={{
                width: 28,
                height: 32,
                display: 'inline-grid',
                placeItems: 'center',
                color: 'var(--ink-tertiary)',
              }}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </td>
      </tr>
    );
  },
  (prev, next) =>
    prev.item.id === next.item.id &&
    prev.item.name === next.item.name &&
    prev.item.refId === next.item.refId &&
    prev.item.appliedDate === next.item.appliedDate &&
    prev.item.locality === next.item.locality &&
    prev.item.status === next.item.status &&
    prev.item.dmSent === next.item.dmSent &&
    prev.item.phone === next.item.phone &&
    prev.item.worker === next.item.worker &&
    prev.item.isDuplicate === next.item.isDuplicate &&
    prev.item.doNotContact === next.item.doNotContact &&
    prev.isSelected === next.isSelected &&
    prev.isChecked === next.isChecked &&
    prev.isWriting === next.isWriting &&
    prev.onSelect === next.onSelect &&
    prev.onToggleCheck === next.onToggleCheck &&
    prev.onWhatsApp === next.onWhatsApp &&
    prev.onMarkSent === next.onMarkSent
);
DesktopRecordRow.displayName = 'DesktopRecordRow';

interface DesktopRecordsProps {
  data: RecordItem[];
  filteredData: RecordItem[];
  totalCount: number;
  loading: boolean;
  search: string;
  setSearch: (v: string) => void;
  searchInputRef: React.RefObject<HTMLInputElement>;
  formTypeFilter: string;
  setFormTypeFilter: (v: string) => void;
  statusFilter: string;
  setStatusFilter: (v: string) => void;
  dateFilter: string;
  setDateFilter: (v: string) => void;
  selectedWard: string;
  setSelectedWard: (v: string) => void;
  selectedWorker: string;
  setSelectedWorker: (v: string) => void;
  rejectFilter: string;
  setRejectFilter: (v: string) => void;
  wardSummaries: { name: string; total: number; pending: number }[];
  uniqueTeamMembers: string[];
  sortField: SortField;
  sortOrder: 'asc' | 'desc';
  onSort: (f: SortField) => void;
  selectedRecordId: string | undefined;
  onSelectRecord: (item: RecordItem) => void;
  selectedRows: Set<string>;
  setSelectedRows: React.Dispatch<React.SetStateAction<Set<string>>>;
  isWritingDmId: string | null;
  onWhatsApp: (item: RecordItem, e?: React.MouseEvent) => void;
  onMarkSent: (item: RecordItem, markState: boolean) => Promise<void>;
  onExportCSV: () => void;
  onCopyNumbers: () => void;
  onExportSelectedCSV: () => void;
  onResetFilters: () => void;
}

function DesktopRecordsComponent({
  data,
  filteredData,
  totalCount,
  loading,
  search,
  setSearch,
  searchInputRef,
  formTypeFilter,
  setFormTypeFilter,
  statusFilter,
  setStatusFilter,
  dateFilter,
  setDateFilter,
  selectedWard,
  setSelectedWard,
  selectedWorker,
  setSelectedWorker,
  rejectFilter,
  setRejectFilter,
  wardSummaries,
  uniqueTeamMembers,
  sortField,
  sortOrder,
  onSort,
  selectedRecordId,
  onSelectRecord,
  selectedRows,
  setSelectedRows,
  isWritingDmId,
  onWhatsApp,
  onMarkSent,
  onExportCSV,
  onCopyNumbers,
  onExportSelectedCSV,
  onResetFilters,
}: DesktopRecordsProps) {
  const scrollParentRef = useRef<HTMLDivElement>(null);

  const rowVirtualizer = useVirtualizer({
    count: filteredData.length,
    getScrollElement: () => scrollParentRef.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: 12,
  });

  useEffect(() => {
    if (scrollParentRef.current) {
      scrollParentRef.current.scrollTop = 0;
    }
  }, [
    search,
    statusFilter,
    formTypeFilter,
    selectedWard,
    selectedWorker,
    dateFilter,
    rejectFilter,
    sortField,
    sortOrder,
  ]);

  const handleToggleCheck = useCallback(
    (id: string, checked: boolean) => {
      setSelectedRows((prev) => {
        const next = new Set(prev);
        if (checked) next.add(id);
        else next.delete(id);
        return next;
      });
    },
    [setSelectedRows]
  );

  const virtualItems = rowVirtualizer.getVirtualItems();
  const paddingTop = virtualItems.length > 0 ? virtualItems[0].start : 0;
  const paddingBottom =
    virtualItems.length > 0
      ? rowVirtualizer.getTotalSize() - virtualItems[virtualItems.length - 1].end
      : 0;

  const selectStyle: React.CSSProperties = {
    height: 40,
    padding: '0 32px 0 14px',
    borderRadius: 'var(--r-pill)',
    backgroundColor: 'var(--bg-elevated)',
    border: '1px solid var(--hairline)',
    color: 'var(--ink-primary)',
    fontSize: 13,
    fontWeight: 460,
    appearance: 'none',
    WebkitAppearance: 'none',
    cursor: 'pointer',
  };

  const hasActiveFilters =
    selectedWard !== 'All' ||
    selectedWorker !== 'All' ||
    dateFilter !== 'All' ||
    rejectFilter !== 'All' ||
    statusFilter !== 'All' ||
    formTypeFilter !== 'All' ||
    !!search;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="dk-page-header dk-flex-between" style={{ marginBottom: 4 }}>
        <div>
          <h1>Records</h1>
          <p className="tabular-nums">
            {filteredData.length} of {totalCount} applications found
          </p>
        </div>
        <Button type="button" variant="secondary" onClick={onExportCSV}>
          <Download size={16} /> Export CSV
        </Button>
      </div>

      {/* Single Clean Unified Filter Toolbar */}
      <Card
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '12px 16px',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ flex: '1 1 240px', minWidth: 220 }}>
          <SearchField
            inputRef={searchInputRef}
            value={search}
            onChange={setSearch}
            placeholder="Search name, ref ID, or phone (/)"
            ariaLabel="Search records"
          />
        </div>

        <div style={{ position: 'relative' }}>
          <select
            aria-label="Status filter"
            style={{
              ...selectStyle,
              backgroundColor:
                statusFilter !== 'All' ? 'var(--accent-soft)' : 'var(--bg-elevated)',
              color:
                statusFilter !== 'All' ? 'var(--accent-periwinkle)' : 'var(--ink-primary)',
            }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
            <option value="DM Sent">DM Sent</option>
            <option value="Not Sent">Not Sent</option>
          </select>
          <ChevronDown
            size={14}
            style={{
              position: 'absolute',
              right: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--ink-tertiary)',
              pointerEvents: 'none',
            }}
          />
        </div>

        <div style={{ position: 'relative' }}>
          <select
            aria-label="Form type filter"
            style={{
              ...selectStyle,
              backgroundColor:
                formTypeFilter !== 'All' ? 'var(--accent-soft)' : 'var(--bg-elevated)',
              color:
                formTypeFilter !== 'All' ? 'var(--accent-periwinkle)' : 'var(--ink-primary)',
            }}
            value={formTypeFilter}
            onChange={(e) => setFormTypeFilter(e.target.value)}
          >
            <option value="All">All Forms</option>
            <option value="Form 6">Form 6</option>
            <option value="Form 8">Form 8</option>
          </select>
          <ChevronDown
            size={14}
            style={{
              position: 'absolute',
              right: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--ink-tertiary)',
              pointerEvents: 'none',
            }}
          />
        </div>

        <div style={{ position: 'relative' }}>
          <select
            aria-label="Ward filter"
            style={{
              ...selectStyle,
              backgroundColor:
                selectedWard !== 'All' ? 'var(--accent-soft)' : 'var(--bg-elevated)',
              color:
                selectedWard !== 'All' ? 'var(--accent-periwinkle)' : 'var(--ink-primary)',
            }}
            value={selectedWard}
            onChange={(e) => setSelectedWard(e.target.value)}
          >
            <option value="All">All Wards</option>
            {wardSummaries.map((w) => (
              <option key={w.name} value={w.name}>
                {w.name}
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            style={{
              position: 'absolute',
              right: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--ink-tertiary)',
              pointerEvents: 'none',
            }}
          />
        </div>

        <div style={{ position: 'relative' }}>
          <select
            aria-label="Member filter"
            style={{
              ...selectStyle,
              backgroundColor:
                selectedWorker !== 'All' ? 'var(--accent-soft)' : 'var(--bg-elevated)',
              color:
                selectedWorker !== 'All' ? 'var(--accent-periwinkle)' : 'var(--ink-primary)',
            }}
            value={selectedWorker}
            onChange={(e) => setSelectedWorker(e.target.value)}
          >
            <option value="All">All Members</option>
            {uniqueTeamMembers.map((member) => (
              <option key={member} value={member}>
                {member}
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            style={{
              position: 'absolute',
              right: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--ink-tertiary)',
              pointerEvents: 'none',
            }}
          />
        </div>

        <div style={{ position: 'relative' }}>
          <select
            aria-label="Date filter"
            style={{
              ...selectStyle,
              backgroundColor:
                dateFilter !== 'All' ? 'var(--accent-soft)' : 'var(--bg-elevated)',
              color:
                dateFilter !== 'All' ? 'var(--accent-periwinkle)' : 'var(--ink-primary)',
            }}
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          >
            <option value="All">All Dates</option>
            <option value="Today">Today</option>
            <option value="Last 7 Days">Last 7 Days</option>
            <option value="Last 30 Days">Last 30 Days</option>
          </select>
          <ChevronDown
            size={14}
            style={{
              position: 'absolute',
              right: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--ink-tertiary)',
              pointerEvents: 'none',
            }}
          />
        </div>

        {statusFilter === 'Rejected' && (
          <div style={{ position: 'relative' }}>
            <select
              aria-label="Rejection reason filter"
              style={selectStyle}
              value={rejectFilter}
              onChange={(e) => setRejectFilter(e.target.value)}
            >
              <option value="All">All Reasons</option>
              {Array.from(
                new Set<string>(
                  data
                    .filter(
                      (d) =>
                        normalizeStatus(d.status) === 'Rejected' &&
                        d.rejectReason !== '—'
                    )
                    .map((d) => d.rejectReason.trim())
                )
              )
                .sort()
                .map((r: string) => (
                  <option key={r} value={r}>
                    {r.length > 26 ? r.slice(0, 26) + '…' : r}
                  </option>
                ))}
            </select>
            <ChevronDown
              size={14}
              style={{
                position: 'absolute',
                right: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--ink-tertiary)',
                pointerEvents: 'none',
              }}
            />
          </div>
        )}

        {hasActiveFilters && (
          <Button type="button" variant="ghost" onClick={onResetFilters}>
            Reset
          </Button>
        )}
      </Card>

      {/* Dense Virtualized Table Container */}
      {filteredData.length === 0 && !loading ? (
        <Card
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            padding: 48,
            gap: 12,
          }}
        >
          <SearchX size={32} style={{ color: 'var(--ink-tertiary)' }} />
          <h3>No records found</h3>
          <p className="caption">Adjust your search or clear filters to see more results.</p>
          <Button type="button" variant="secondary" onClick={onResetFilters}>
            Clear all filters
          </Button>
        </Card>
      ) : (
        <div
          ref={scrollParentRef}
          className="dk-table-container"
          style={{
            maxHeight: 'calc(100dvh - 250px)',
            minHeight: 280,
            overflowY: 'auto',
            position: 'relative',
          }}
        >
          <table className="dk-table">
            <thead>
              <tr>
                <th style={{ top: 0, width: 44, textAlign: 'center' }}>
                  <input
                    type="checkbox"
                    style={{ width: 16, height: 16, cursor: 'pointer', accentColor: 'var(--accent)' }}
                    checked={filteredData.length > 0 && selectedRows.size === filteredData.length}
                    onChange={(e) =>
                      setSelectedRows(
                        e.target.checked ? new Set(filteredData.map((d) => d.id)) : new Set()
                      )
                    }
                    aria-label="Select all records"
                  />
                </th>
                <DkSortTh field="name" currentSort={sortField} currentOrder={sortOrder} onSort={onSort}>
                  Applicant
                </DkSortTh>
                <DkSortTh field="refId" currentSort={sortField} currentOrder={sortOrder} onSort={onSort}>
                  Ref ID &amp; Date
                </DkSortTh>
                <DkSortTh field="locality" currentSort={sortField} currentOrder={sortOrder} onSort={onSort}>
                  Ward
                </DkSortTh>
                <DkSortTh field="status" currentSort={sortField} currentOrder={sortOrder} onSort={onSort}>
                  Status
                </DkSortTh>
                <th style={{ top: 0 }}>DM</th>
                <th style={{ top: 0 }}>Phone</th>
                <DkSortTh field="worker" currentSort={sortField} currentOrder={sortOrder} onSort={onSort}>
                  Member
                </DkSortTh>
                <th style={{ top: 0, width: 112 }}></th>
              </tr>
            </thead>
            <tbody>
              {paddingTop > 0 && (
                <tr aria-hidden="true">
                  <td colSpan={9} style={{ height: paddingTop, padding: 0, border: 0 }} />
                </tr>
              )}
              {virtualItems.map((virtualRow) => {
                const item = filteredData[virtualRow.index];
                return (
                  <DesktopRecordRow
                    key={item.id}
                    item={item}
                    isSelected={selectedRecordId === item.id}
                    isChecked={selectedRows.has(item.id)}
                    isWriting={isWritingDmId === item.id}
                    onSelect={onSelectRecord}
                    onToggleCheck={handleToggleCheck}
                    onWhatsApp={onWhatsApp}
                    onMarkSent={onMarkSent}
                  />
                );
              })}
              {paddingBottom > 0 && (
                <tr aria-hidden="true">
                  <td colSpan={9} style={{ height: paddingBottom, padding: 0, border: 0 }} />
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Floating Bulk Action Bar */}
      {selectedRows.size > 0 && (
        <div
          role="region"
          aria-label="Bulk actions"
          style={{
            position: 'fixed',
            bottom: 24,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1200,
            backgroundColor: 'var(--bg-elevated)',
            border: '1px solid var(--hairline)',
            borderRadius: 'var(--r-pill)',
            boxShadow: 'var(--shadow-float)',
            padding: '8px 12px 8px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            maxWidth: 'calc(100vw - 32px)',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 14,
              fontWeight: 480,
              color: 'var(--accent-periwinkle)',
              whiteSpace: 'nowrap',
            }}
          >
            <CheckCircle2 size={16} />
            <span className="tabular-nums">{selectedRows.size} selected</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Button
              type="button"
              variant="primary"
              style={{ minHeight: 36, padding: '6px 16px', fontSize: 13 }}
              onClick={onCopyNumbers}
            >
              <Phone size={14} /> Copy Numbers
            </Button>
            <Button
              type="button"
              variant="secondary"
              style={{ minHeight: 36, padding: '6px 16px', fontSize: 13 }}
              onClick={onExportSelectedCSV}
            >
              <Download size={14} /> Export CSV
            </Button>
            <Button
              type="button"
              variant="ghost"
              style={{ minHeight: 36, padding: '6px 12px', fontSize: 13 }}
              onClick={() => setSelectedRows(new Set())}
            >
              Clear
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

const DesktopRecords = React.memo(DesktopRecordsComponent);
export default DesktopRecords;