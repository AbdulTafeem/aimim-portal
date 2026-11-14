// components/desktop/DesktopRecords.tsx
'use client';

import React, { useRef, useCallback } from 'react';
import { useWindowVirtualizer } from '@tanstack/react-virtual';
import {
  Search,
  Download,
  X,
  CheckCircle2,
  Phone,
  ChevronDown,
  ChevronRight,
  ArrowUpDown,
  SearchX,
  Loader2,
} from 'lucide-react';
import { RecordItem, normalizeStatus, formatRef } from '../../lib/utils';
import { DkStatusPill, DkMemberBadge } from './DesktopShared';

export type SortField = 'name' | 'refId' | 'locality' | 'type' | 'status' | 'appliedDate' | 'worker';

const DkSortTh = React.memo(
  ({
    field,
    currentSort,
    currentOrder,
    onSort,
    children,
    className = '',
  }: {
    field: SortField;
    currentSort: SortField;
    currentOrder: 'asc' | 'desc';
    onSort: (f: SortField) => void;
    children: React.ReactNode;
    className?: string;
  }) => (
    <th
      className={`dk-sortable ${className}`}
      onClick={() => onSort(field)}
      aria-sort={
        currentSort === field ? (currentOrder === 'asc' ? 'ascending' : 'descending') : 'none'
      }
    >
      {children}
      <ArrowUpDown
        size={14}
        className={`dk-sort-icon ${currentSort === field ? 'is-active' : ''}`}
      />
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
  }: {
    item: RecordItem;
    isSelected: boolean;
    isChecked: boolean;
    isWriting: boolean;
    onSelect: (item: RecordItem) => void;
    onToggleCheck: (id: string, checked: boolean) => void;
  }) => (
    <tr
      className={isSelected || isChecked ? 'is-selected' : ''}
      onClick={() => onSelect(item)}
    >
      <td
        onClick={(e) => e.stopPropagation()}
        style={{ textAlign: 'center', borderRight: '1px solid var(--dk-border)' }}
      >
        <input
          type="checkbox"
          style={{ width: 16, height: 16, cursor: 'pointer' }}
          checked={isChecked}
          onChange={(e) => onToggleCheck(item.id, e.target.checked)}
        />
      </td>
      <td className="dk-sticky-col">
        <div className="dk-cell-name">
          {item.name}
          {item.isDuplicate && <span className="dk-badge dk-badge-warn">Dup</span>}
          {item.doNotContact && <span className="dk-badge dk-badge-bad">DNC</span>}
        </div>
      </td>
      <td>
        <div className="dk-cell-stack">
          <span className="dk-mono">{formatRef(item.refId)}</span>
          <span className="dk-sub">{item.appliedDate}</span>
        </div>
      </td>
      <td>{item.locality}</td>
      <td>
        <DkStatusPill status={item.status} />
      </td>
      <td>
        {isWriting ? (
          <Loader2 size={16} className="animate-spin dk-muted-text" />
        ) : item.dmSent ? (
          <span className="dk-dm-sent">
            <CheckCircle2 size={14} /> Sent
          </span>
        ) : (
          <span className="dk-dm-unsent">Not sent</span>
        )}
      </td>
      <td className="dk-mono">
        {item.phone !== '—' ? `•••• ••• ${item.phone.slice(-4)}` : '—'}
      </td>
      <td>
        <DkMemberBadge name={item.worker} />
      </td>
      <td className="dk-cell-action">
        <ChevronRight size={18} />
      </td>
    </tr>
  ),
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
    prev.onToggleCheck === next.onToggleCheck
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
  onExportCSV,
  onCopyNumbers,
  onExportSelectedCSV,
  onResetFilters,
}: DesktopRecordsProps) {
  const tableContainerRef = useRef<HTMLDivElement>(null);

  const rowVirtualizer = useWindowVirtualizer({
    count: filteredData.length,
    estimateSize: () => 60,
    overscan: 12,
    scrollMargin: tableContainerRef.current?.offsetTop ?? 0,
  });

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
  const paddingTop =
    virtualItems.length > 0
      ? Math.max(0, virtualItems[0].start - rowVirtualizer.options.scrollMargin)
      : 0;
  const paddingBottom =
    virtualItems.length > 0
      ? Math.max(
          0,
          rowVirtualizer.getTotalSize() -
            (virtualItems[virtualItems.length - 1].end - rowVirtualizer.options.scrollMargin)
        )
      : 0;

  return (
    <div className="dk-records">
      <div className="dk-page-header dk-flex-between">
        <div>
          <h1>Records</h1>
          <p>
            {filteredData.length} of {totalCount} applications found
          </p>
        </div>
        <button className="dk-btn dk-btn-secondary" onClick={onExportCSV}>
          <Download size={18} /> Export CSV
        </button>
      </div>

      {selectedRows.size > 0 && (
        <div
          className="dk-liquid dk-toolbar"
          style={{ background: 'var(--dk-emerald-light)', border: '1px solid var(--dk-emerald)' }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              fontWeight: 600,
              color: 'var(--dk-emerald)',
            }}
          >
            <CheckCircle2 size={20} /> {selectedRows.size} records selected
          </div>
          <div className="dk-btn-group">
            <button className="dk-btn dk-btn-primary" onClick={onCopyNumbers}>
              <Phone size={16} /> Copy Numbers
            </button>
            <button className="dk-btn dk-btn-secondary" onClick={onExportSelectedCSV}>
              <Download size={16} /> Export Selected
            </button>
            <button className="dk-btn dk-btn-secondary" onClick={() => setSelectedRows(new Set())}>
              Clear Selection
            </button>
          </div>
        </div>
      )}

      <div className="dk-liquid dk-toolbar">
        <div className="dk-search-box">
          <Search size={18} />
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search by name, ID or phone... (Press /)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="dk-clear-btn" onClick={() => setSearch('')}>
              <X size={16} />
            </button>
          )}
        </div>
        <div
          className="dk-filters"
          style={{ flex: '1 1 100%', display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}
        >
          <div className="dk-seg">
            {['All', 'Form 6', 'Form 8'].map((ft) => (
              <button
                key={ft}
                className={formTypeFilter === ft ? 'is-active' : ''}
                onClick={() => setFormTypeFilter(ft)}
              >
                {ft}
              </button>
            ))}
          </div>
          <div className="dk-seg">
            {['All', 'Pending', 'Approved', 'Rejected', 'DM Sent', 'Not Sent'].map((st) => (
              <button
                key={st}
                className={statusFilter === st ? 'is-active' : ''}
                onClick={() => setStatusFilter(st)}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="dk-select-wrap" style={{ marginBottom: 0, minWidth: 140 }}>
            <select
              className="dk-select"
              style={{ height: 36, padding: '0 30px 0 12px' }}
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            >
              <option value="All">All Dates</option>
              <option value="Today">Today</option>
              <option value="Last 7 Days">Last 7 Days</option>
              <option value="Last 30 Days">Last 30 Days</option>
            </select>
            <ChevronDown size={14} className="dk-select-icon" style={{ right: 10 }} />
          </div>

          <div className="dk-select-wrap" style={{ marginBottom: 0, minWidth: 140 }}>
            <select
              className="dk-select"
              style={{ height: 36, padding: '0 30px 0 12px' }}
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
            <ChevronDown size={14} className="dk-select-icon" style={{ right: 10 }} />
          </div>

          <div className="dk-select-wrap" style={{ marginBottom: 0, minWidth: 140 }}>
            <select
              className="dk-select"
              style={{ height: 36, padding: '0 30px 0 12px' }}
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
            <ChevronDown size={14} className="dk-select-icon" style={{ right: 10 }} />
          </div>

          {statusFilter === 'Rejected' && (
            <div className="dk-select-wrap" style={{ marginBottom: 0, minWidth: 140 }}>
              <select
                className="dk-select"
                style={{ height: 36, padding: '0 30px 0 12px' }}
                value={rejectFilter}
                onChange={(e) => setRejectFilter(e.target.value)}
              >
                <option value="All">All Reasons</option>
                {Array.from(
                  new Set<string>(
                    data
                      .filter((d) => normalizeStatus(d.status) === 'Rejected' && d.rejectReason !== '—')
                      .map((d) => d.rejectReason.trim())
                  )
                )
                  .sort()
                  .map((r: string) => (
                    <option key={r} value={r}>
                      {r.length > 25 ? r.slice(0, 25) + '...' : r}
                    </option>
                  ))}
              </select>
              <ChevronDown size={14} className="dk-select-icon" style={{ right: 10 }} />
            </div>
          )}

          {(selectedWard !== 'All' ||
            selectedWorker !== 'All' ||
            dateFilter !== 'All' ||
            rejectFilter !== 'All' ||
            statusFilter !== 'All' ||
            formTypeFilter !== 'All') && (
            <button className="dk-btn dk-btn-ghost" onClick={onResetFilters}>
              Clear all
            </button>
          )}
        </div>
      </div>

      {filteredData.length === 0 && !loading ? (
        <div className="dk-empty-state">
          <div className="dk-empty-icon">
            <SearchX size={32} />
          </div>
          <h3>No records found</h3>
          <p>Adjust your search or clear filters to see more results.</p>
          <button className="dk-btn dk-btn-secondary" onClick={onResetFilters}>
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="dk-table-container" ref={tableContainerRef}>
          <table className="dk-table">
            <thead>
              <tr>
                <th style={{ width: 40, textAlign: 'center' }}>
                  <input
                    type="checkbox"
                    style={{ width: 16, height: 16, cursor: 'pointer' }}
                    checked={filteredData.length > 0 && selectedRows.size === filteredData.length}
                    onChange={(e) =>
                      setSelectedRows(
                        e.target.checked ? new Set(filteredData.map((d) => d.id)) : new Set()
                      )
                    }
                  />
                </th>
                <DkSortTh
                  field="name"
                  currentSort={sortField}
                  currentOrder={sortOrder}
                  onSort={onSort}
                >
                  Applicant
                </DkSortTh>
                <DkSortTh
                  field="refId"
                  currentSort={sortField}
                  currentOrder={sortOrder}
                  onSort={onSort}
                >
                  Ref ID & Date
                </DkSortTh>
                <DkSortTh
                  field="locality"
                  currentSort={sortField}
                  currentOrder={sortOrder}
                  onSort={onSort}
                >
                  Ward
                </DkSortTh>
                <DkSortTh
                  field="status"
                  currentSort={sortField}
                  currentOrder={sortOrder}
                  onSort={onSort}
                >
                  Status
                </DkSortTh>
                <th>DM</th>
                <th>Phone</th>
                <DkSortTh
                  field="worker"
                  currentSort={sortField}
                  currentOrder={sortOrder}
                  onSort={onSort}
                >
                  Member
                </DkSortTh>
                <th></th>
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
    </div>
  );
}

const DesktopRecords = React.memo(DesktopRecordsComponent);
export default DesktopRecords;