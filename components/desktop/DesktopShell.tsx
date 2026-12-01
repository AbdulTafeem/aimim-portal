// components/desktop/DesktopShell.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  RefreshCw,
  ChevronDown,
  Users,
  LogOut,
  X,
  Phone,
  MessageCircle,
  Loader2,
  Search,
} from 'lucide-react';
import {
  RecordItem,
  normalizeForm,
  isRejected,
  getWhatsAppMessageText,
  cleanPhoneNumber,
} from '../../lib/utils';
import { Avatar } from '../mobile/MobileShared';
import {
  SegmentedControl,
  GroupedList,
  ListRow,
  Skeleton,
  Card,
} from '../UIComponents';
import { DkStatusPill, Overlay } from './DesktopShared';
import DesktopOverview, { DesktopOverviewMetrics } from './DesktopOverview';
import DesktopRecords, { SortField } from './DesktopRecords';
import DesktopPending from './DesktopPending';
import DesktopAnalytics, { DesktopAnalyticsMetrics } from './DesktopAnalytics';
import { AnimatePresence } from 'framer-motion';

export const DESKTOP_TABS = [
  'Overview',
  'Records',
  'Pending DMs',
  'Analytics',
  'KISMATPUR VOTES',
  'DRAFT LIST 2026',
];

type ThemePref = 'system' | 'light' | 'dark';

interface DesktopShellProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  firstName: string;
  activeIdentity: string;
  syncError: string | null;
  lastSuccessfulSyncTime: string | null;
  loading: boolean;
  showSkeleton: boolean;
  fetchData: (silent?: boolean) => Promise<RecordItem[] | null>;
  showUserMenu: boolean;
  setShowUserMenu: (v: boolean) => void;
  setShowIdentityPicker: (v: boolean) => void;
  performLogout: () => void;
  overviewMetrics: DesktopOverviewMetrics;
  analyticsMetrics: DesktopAnalyticsMetrics;
  pct: (n: number) => number;
  goRecords: (status: string, ward?: string, worker?: string, reject?: string) => void;
  data: RecordItem[];
  filteredData: RecordItem[];
  totalCount: number;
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
  uniqueTeamMembers: string[];
  sortField: SortField;
  sortOrder: 'asc' | 'desc';
  onSort: (f: SortField) => void;
  selectedRecord: RecordItem | null;
  setSelectedRecord: (item: RecordItem | null) => void;
  closeRecord: () => void;
  selectedRows: Set<string>;
  setSelectedRows: React.Dispatch<React.SetStateAction<Set<string>>>;
  exportCSV: () => void;
  handleCopyNumbers: () => void;
  exportSelectedCSV: () => void;
  resetFilters: () => void;
  pendingDms: RecordItem[];
  pendingWards: string[];
  filteredPendingDms: RecordItem[];
  pendingSearch: string;
  setPendingSearch: (v: string) => void;
  pendingWardFilter: string;
  setPendingWardFilter: (v: string) => void;
  activePendingDm: RecordItem | null;
  setActivePendingDm: (item: RecordItem | null) => void;
  msgTemplate: string;
  setMsgTemplate: (v: string) => void;
  verifyingDmId: string | null;
  setVerifyingDmId: (v: string | null) => void;
  isWritingDmId: string | null;
  executeDmSentWrite: (item: RecordItem, markState: boolean) => Promise<void>;
  triggerWhatsAppFlow: (item: RecordItem, e?: React.MouseEvent) => void;
  voterRollKismatpurNode: React.ReactNode;
  voterRollDraft2026Node: React.ReactNode;
  footerNode: React.ReactNode;
}

export default function DesktopShell({
  activeTab,
  onTabChange,
  firstName,
  activeIdentity,
  syncError,
  lastSuccessfulSyncTime,
  loading,
  showSkeleton,
  fetchData,
  showUserMenu,
  setShowUserMenu,
  setShowIdentityPicker,
  performLogout,
  overviewMetrics,
  analyticsMetrics,
  pct,
  goRecords,
  data,
  filteredData,
  totalCount,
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
  uniqueTeamMembers,
  sortField,
  sortOrder,
  onSort,
  selectedRecord,
  setSelectedRecord,
  closeRecord,
  selectedRows,
  setSelectedRows,
  exportCSV,
  handleCopyNumbers,
  exportSelectedCSV,
  resetFilters,
  pendingDms,
  pendingWards,
  filteredPendingDms,
  pendingSearch,
  setPendingSearch,
  pendingWardFilter,
  setPendingWardFilter,
  activePendingDm,
  setActivePendingDm,
  msgTemplate,
  setMsgTemplate,
  verifyingDmId,
  setVerifyingDmId,
  isWritingDmId,
  executeDmSentWrite,
  triggerWhatsAppFlow,
  voterRollKismatpurNode,
  voterRollDraft2026Node,
  footerNode,
}: DesktopShellProps) {
  const userBtnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [menuCoords, setMenuCoords] = useState<{ top: number; right: number } | null>(null);
  const [themePref, setThemePref] = useState<ThemePref>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('aimim_theme');
        if (saved === 'light' || saved === 'dark') return saved;
      } catch {}
    }
    return 'system';
  });

  const applyTheme = (next: ThemePref) => {
    setThemePref(next);
    try {
      const root = document.documentElement;
      root.classList.remove('light', 'dark');
      if (next === 'system') {
        localStorage.removeItem('aimim_theme');
      } else {
        root.classList.add(next);
        localStorage.setItem('aimim_theme', next);
      }
    } catch {}
  };

  useEffect(() => {
    if (!showUserMenu) return;
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (userBtnRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      setShowUserMenu(false);
    };
    const updateCoords = () => {
      if (userBtnRef.current) {
        const rect = userBtnRef.current.getBoundingClientRect();
        setMenuCoords({ top: rect.bottom + 8, right: window.innerWidth - rect.right });
      }
    };
    updateCoords();
    document.addEventListener('pointerdown', handleOutsideClick);
    window.addEventListener('resize', updateCoords);
    window.addEventListener('scroll', updateCoords, true);
    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick);
      window.removeEventListener('resize', updateCoords);
      window.removeEventListener('scroll', updateCoords, true);
    };
  }, [showUserMenu, setShowUserMenu]);

  const openSpotlight = () => {
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }));
  };

  const renderDesktopTab = () => {
    if (activeTab === 'KISMATPUR VOTES') return voterRollKismatpurNode;
    if (activeTab === 'DRAFT LIST 2026') return voterRollDraft2026Node;

    if (showSkeleton) {
      return (
        <div className="dk-grid">
          <div className="dk-col-12">
            <Skeleton height={120} />
          </div>
          <div className="dk-col-8">
            <Skeleton height={280} />
          </div>
          <div className="dk-col-4">
            <Skeleton height={280} />
          </div>
        </div>
      );
    }

    if (activeTab === 'Overview') {
      return (
        <DesktopOverview
          firstName={firstName}
          metrics={overviewMetrics}
          pct={pct}
          onGoRecords={goRecords}
          onNavigateTab={onTabChange}
          onSelectRecent={(r) => {
            setSelectedRecord(r);
            onTabChange('Records');
          }}
        />
      );
    }

    if (activeTab === 'Records') {
      return (
        <DesktopRecords
          data={data}
          filteredData={filteredData}
          totalCount={totalCount}
          loading={loading}
          search={search}
          setSearch={setSearch}
          searchInputRef={searchInputRef}
          formTypeFilter={formTypeFilter}
          setFormTypeFilter={setFormTypeFilter}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          dateFilter={dateFilter}
          setDateFilter={setDateFilter}
          selectedWard={selectedWard}
          setSelectedWard={setSelectedWard}
          selectedWorker={selectedWorker}
          setSelectedWorker={setSelectedWorker}
          rejectFilter={rejectFilter}
          setRejectFilter={setRejectFilter}
          wardSummaries={overviewMetrics.wardSummaries}
          uniqueTeamMembers={uniqueTeamMembers}
          sortField={sortField}
          sortOrder={sortOrder}
          onSort={onSort}
          selectedRecordId={selectedRecord?.id}
          onSelectRecord={setSelectedRecord}
          selectedRows={selectedRows}
          setSelectedRows={setSelectedRows}
          isWritingDmId={isWritingDmId}
          onExportCSV={exportCSV}
          onCopyNumbers={handleCopyNumbers}
          onExportSelectedCSV={exportSelectedCSV}
          onResetFilters={resetFilters}
        />
      );
    }

    if (activeTab === 'Pending DMs') {
      return (
        <DesktopPending
          pendingDms={pendingDms}
          pendingWards={pendingWards}
          filteredPendingDms={filteredPendingDms}
          loading={loading}
          pendingSearch={pendingSearch}
          setPendingSearch={setPendingSearch}
          pendingWardFilter={pendingWardFilter}
          setPendingWardFilter={setPendingWardFilter}
          activePendingDm={activePendingDm}
          setActivePendingDm={setActivePendingDm}
          msgTemplate={msgTemplate}
          setMsgTemplate={setMsgTemplate}
          verifyingDmId={verifyingDmId}
          setVerifyingDmId={setVerifyingDmId}
          isWritingDmId={isWritingDmId}
          onExecuteDmSent={executeDmSentWrite}
          onTriggerWhatsApp={triggerWhatsAppFlow}
          onViewFullRecord={(item) => {
            setSelectedRecord(item);
            onTabChange('Records');
          }}
        />
      );
    }

    return (
      <DesktopAnalytics
        metrics={analyticsMetrics}
        pct={pct}
        onGoRecords={goRecords}
      />
    );
  };

  return (
    <div className="dk-root">
      {/* Apple Top Navigation Bar (52px, Frosted, Hairline Border) */}
      <header className="dk-header ios-frosted">
        <div className="dk-header-left">
          <div className="dk-brand">
            <img src="/images.jpg" alt="AIMIM" width={30} height={30} />
            <div className="dk-brand-text">
              <h2>Bandlaguda Jagir</h2>
              <span>AIMIM · DEV 121</span>
            </div>
          </div>
        </div>

        <div className="dk-header-center">
          <nav className="dk-nav-horiz" role="navigation" aria-label="Primary Desktop Navigation">
            {DESKTOP_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  className={`dk-nav-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => onTabChange(tab)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span>{tab}</span>
                  {tab === 'Pending DMs' && pendingDms.length > 0 && (
                    <span className="dk-nav-badge">{pendingDms.length}</span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="dk-header-right">
          <div
            className="dk-sync-status"
            title={syncError || `Synced ${lastSuccessfulSyncTime || ''}`}
          >
            <div
              className="dk-sync-dot"
              style={{
                backgroundColor: syncError ? 'var(--status-bad)' : 'var(--status-ok)',
              }}
            />
            <span>{syncError ? 'Sync failed' : 'Live'}</span>
          </div>

          <button
            type="button"
            className="dk-icon-btn"
            onClick={openSpotlight}
            title="Search (Ctrl+K)"
            aria-label="Open Spotlight Search"
          >
            <Search size={16} />
          </button>

          <button
            type="button"
            className="dk-icon-btn"
            onClick={() => fetchData()}
            title="Refresh Data"
            aria-label="Refresh Data"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          </button>

          <button
            type="button"
            className="dk-user-card"
            ref={userBtnRef}
            onClick={(e) => {
              e.stopPropagation();
              setShowUserMenu(!showUserMenu);
            }}
          >
            <Avatar name={activeIdentity} size={28} />
            <span>{activeIdentity || 'Member'}</span>
            <ChevronDown size={14} style={{ color: 'var(--ink-secondary)' }} />
          </button>

          {showUserMenu &&
            menuCoords &&
            typeof document !== 'undefined' &&
            createPortal(
              <div
                ref={menuRef}
                className="dk-popover"
                style={{
                  position: 'fixed',
                  top: menuCoords.top,
                  right: menuCoords.right,
                  zIndex: 9999,
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: 'var(--ink-secondary)',
                      padding: '0 4px',
                    }}
                  >
                    Appearance
                  </span>
                  <SegmentedControl
                    value={themePref}
                    onChange={(v) => applyTheme(v as ThemePref)}
                    ariaLabel="Appearance theme"
                    options={[
                      { label: 'System', value: 'system' },
                      { label: 'Light', value: 'light' },
                      { label: 'Dark', value: 'dark' },
                    ]}
                  />
                </div>

                <div style={{ height: 1, backgroundColor: 'var(--divider)', margin: '4px 0' }} />

                <button
                  type="button"
                  className="dk-btn dk-btn-ghost dk-w-full"
                  style={{ justifyContent: 'flex-start' }}
                  onClick={() => {
                    setShowIdentityPicker(true);
                    setShowUserMenu(false);
                  }}
                >
                  <Users size={16} /> Switch Member
                </button>
                <button
                  type="button"
                  className="dk-btn dk-btn-ghost dk-w-full"
                  style={{ justifyContent: 'flex-start', color: 'var(--status-bad)' }}
                  onClick={() => {
                    performLogout();
                    setShowUserMenu(false);
                  }}
                >
                  <LogOut size={16} /> Log out
                </button>
              </div>,
              document.body
            )}
        </div>
      </header>

      <main className="dk-content" role="main">
        {renderDesktopTab()}
      </main>

      {footerNode}

      {/* Desktop Record Details Drawer */}
      <AnimatePresence>
        {selectedRecord && (
          <Overlay variant="drawer" z={2500} label="Record details" onClose={closeRecord}>
            <div className="dk-drawer-content">
              <div className="dk-drawer-header">
                <div>
                  <DkStatusPill status={selectedRecord.status} />
                  <h2 style={{ margin: '8px 0 4px' }}>{selectedRecord.name}</h2>
                  <span className="caption tabular-nums">Ref: {selectedRecord.refId}</span>
                </div>
                <button
                  type="button"
                  className="dk-icon-btn"
                  onClick={closeRecord}
                  aria-label="Close drawer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="dk-drawer-body">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <GroupedList header="Application Details">
                    <ListRow
                      title="Ward"
                      trailing={
                        <span style={{ color: 'var(--ink-secondary)' }}>
                          {selectedRecord.locality}
                        </span>
                      }
                    />
                    <ListRow
                      title="Form Type"
                      trailing={
                        <span style={{ color: 'var(--ink-secondary)' }}>
                          {normalizeForm(selectedRecord.type)}
                        </span>
                      }
                    />
                    <ListRow
                      title="Applied Date"
                      trailing={
                        <span className="tabular-nums" style={{ color: 'var(--ink-secondary)' }}>
                          {selectedRecord.appliedDate}
                        </span>
                      }
                    />
                    <ListRow
                      title="Member"
                      trailing={
                        <span style={{ color: 'var(--ink-secondary)' }}>
                          {selectedRecord.worker}
                        </span>
                      }
                    />
                    {selectedRecord.dmSent && (
                      <ListRow
                        title="DM Sent"
                        subtitle={`${selectedRecord.dmSentBy || '—'} · ${
                          selectedRecord.dmSentAt || ''
                        }`}
                      />
                    )}
                    {isRejected(selectedRecord.status) &&
                      selectedRecord.rejectReason !== '—' && (
                        <ListRow
                          title={
                            <span style={{ color: 'var(--status-bad)' }}>Rejection Reason</span>
                          }
                          subtitle={selectedRecord.rejectReason}
                        />
                      )}
                    {selectedRecord.remarks !== '—' && (
                      <ListRow title="Remarks" subtitle={selectedRecord.remarks} />
                    )}
                  </GroupedList>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <label htmlFor="dk-drawer-template" className="ios-group-header">
                      Communication Template
                    </label>
                    <div style={{ position: 'relative' }}>
                      <select
                        id="dk-drawer-template"
                        value={msgTemplate}
                        onChange={(e) => setMsgTemplate(e.target.value)}
                        style={{
                          width: '100%',
                          height: 44,
                          padding: '0 40px 0 14px',
                          borderRadius: 'var(--r-md)',
                          border: '1px solid var(--hairline)',
                          backgroundColor: 'var(--bg-page)',
                          color: 'var(--ink-primary)',
                          fontSize: 14,
                          appearance: 'none',
                          WebkitAppearance: 'none',
                        }}
                      >
                        <option value="auto">Auto-Detect Status</option>
                        <option value="approved">Approval Announcement</option>
                        <option value="rejected">Correction Request</option>
                        <option value="pending">Review Underway Update</option>
                      </select>
                      <ChevronDown
                        size={16}
                        style={{
                          position: 'absolute',
                          right: 12,
                          top: '50%',
                          transform: 'translateY(-50%)',
                          color: 'var(--ink-secondary)',
                          pointerEvents: 'none',
                        }}
                      />
                    </div>

                    <Card style={{ backgroundColor: 'var(--bg-page)', padding: 16 }}>
                      <p style={{ whiteSpace: 'pre-line', fontSize: 14 }}>
                        {getWhatsAppMessageText(selectedRecord, msgTemplate)}
                      </p>
                    </Card>
                  </div>
                </div>
              </div>

              <div className="dk-drawer-actions">
                <button
                  type="button"
                  className="dk-btn dk-btn-secondary dk-w-full"
                  style={{ marginBottom: 8 }}
                  onClick={() => executeDmSentWrite(selectedRecord, !selectedRecord.dmSent)}
                  disabled={isWritingDmId === selectedRecord.id}
                >
                  {isWritingDmId === selectedRecord.id ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : selectedRecord.dmSent ? (
                    'Undo DM Sent status'
                  ) : (
                    'Mark as sent manually'
                  )}
                </button>

                <div className="dk-btn-group">
                  <button
                    type="button"
                    className="dk-btn dk-btn-primary dk-w-full"
                    onClick={() => triggerWhatsAppFlow(selectedRecord)}
                    disabled={
                      selectedRecord.doNotContact ||
                      !cleanPhoneNumber(selectedRecord.phone).isValid
                    }
                  >
                    <MessageCircle size={16} /> WhatsApp
                  </button>
                  <a
                    href={
                      !cleanPhoneNumber(selectedRecord.phone).isValid ||
                      selectedRecord.doNotContact
                        ? '#'
                        : `tel:+91${cleanPhoneNumber(selectedRecord.phone).cleanPhone}`
                    }
                    className={`dk-btn dk-btn-secondary dk-w-full ${
                      !cleanPhoneNumber(selectedRecord.phone).isValid ||
                      selectedRecord.doNotContact
                        ? 'is-disabled'
                        : ''
                    }`}
                  >
                    <Phone size={16} /> Call
                  </a>
                </div>
              </div>
            </div>
          </Overlay>
        )}
      </AnimatePresence>
    </div>
  );
}