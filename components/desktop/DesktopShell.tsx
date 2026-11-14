// components/desktop/DesktopShell.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { m, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  LayoutDashboard,
  FileText,
  Bell,
  Layers,
  RefreshCw,
  ChevronDown,
  Users,
  LogOut,
  X,
  Phone,
  MessageCircle,
  Loader2,
} from 'lucide-react';
import {
  RecordItem,
  normalizeForm,
  isRejected,
  getWhatsAppMessageText,
  cleanPhoneNumber,
} from '../../lib/utils';
import { Avatar } from '../mobile/MobileShared';
import { SPRING_SNAPPY } from '../../lib/motion';
import { DkStatusPill, Overlay } from './DesktopShared';
import DesktopOverview, { DesktopOverviewMetrics } from './DesktopOverview';
import DesktopRecords, { SortField } from './DesktopRecords';
import DesktopPending from './DesktopPending';
import DesktopAnalytics, { DesktopAnalyticsMetrics } from './DesktopAnalytics';

export const DESKTOP_TABS = [
  'Overview',
  'Records',
  'Pending DMs',
  'Analytics',
  'KISMATPUR VOTES',
  'DRAFT LIST 2026',
];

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
  // Overview & Analytics
  overviewMetrics: DesktopOverviewMetrics;
  analyticsMetrics: DesktopAnalyticsMetrics;
  pct: (n: number) => number;
  goRecords: (status: string, ward?: string, worker?: string, reject?: string) => void;
  // Records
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
  // Pending DMs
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
  // Lazy-loaded slots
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
  const prefersReducedMotion = useReducedMotion();
  const [isTabHidden, setIsTabHidden] = useState(false);

  const userBtnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [menuCoords, setMenuCoords] = useState<{ top: number; right: number } | null>(null);

  useEffect(() => {
    const handleVis = () => setIsTabHidden(document.hidden);
    document.addEventListener('visibilitychange', handleVis);
    return () => document.removeEventListener('visibilitychange', handleVis);
  }, []);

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

  const renderDesktopTab = () => {
    if (activeTab === 'KISMATPUR VOTES') {
      return voterRollKismatpurNode;
    }
    if (activeTab === 'DRAFT LIST 2026') {
      return voterRollDraft2026Node;
    }
    if (showSkeleton) {
      return (
        <div className="dk-grid">
          <div className="dk-col-12 dk-liquid skeleton" style={{ height: 120 }} />
          <div className="dk-col-8 dk-liquid skeleton" style={{ height: 300 }} />
          <div className="dk-col-4 dk-liquid skeleton" style={{ height: 300 }} />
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
    <div className={`dk-root ${isTabHidden ? 'is-hidden' : ''}`}>
      <div className="dk-ambient-mesh" aria-hidden="true" />

      <div className="dk-main-wrapper">
        <header className="dk-header dk-liquid">
          <div className="dk-header-left">
            <div className="dk-brand">
              <img src="/images.jpg" alt="Logo" />
              <div className="dk-brand-text">
                <h2>Bandlaguda Jagir</h2>
                <span>AIMIM · DEV 121</span>
              </div>
            </div>
          </div>

          <div className="dk-header-center">
            <nav className="dk-nav-horiz" role="navigation" aria-label="Primary Desktop Navigation">
              {DESKTOP_TABS.map((tab) => {
                let Ico = LayoutDashboard;
                if (tab === 'Records' || tab === 'KISMATPUR VOTES' || tab === 'DRAFT LIST 2026') {
                  Ico = FileText;
                }
                if (tab === 'Pending DMs') Ico = Bell;
                if (tab === 'Analytics') Ico = Layers;
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    className={`dk-nav-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => onTabChange(tab)}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {isActive && (
                      <m.span
                        layoutId={prefersReducedMotion ? undefined : 'dk-nav-pill'}
                        className="dk-nav-pill"
                        transition={SPRING_SNAPPY}
                      />
                    )}
                    <span className="dk-nav-btn-inner">
                      <Ico size={16} />
                      <span>{tab}</span>
                      {tab === 'Pending DMs' && pendingDms.length > 0 && (
                        <span className="dk-nav-badge">{pendingDms.length}</span>
                      )}
                    </span>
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
                style={{ background: syncError ? 'var(--dk-red)' : 'var(--dk-emerald)' }}
              />
              <span>{syncError ? 'Sync failed' : 'Live Sync'}</span>
            </div>

            <button
              className="dk-icon-btn"
              onClick={() => fetchData()}
              title="Refresh Data"
              aria-label="Refresh Data"
            >
              <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
            </button>

            <div style={{ position: 'relative' }}>
              <button
                className="dk-user-card"
                ref={userBtnRef}
                onClick={(e) => {
                  e.stopPropagation();
                  setShowUserMenu(!showUserMenu);
                }}
              >
                <Avatar name={activeIdentity} size={28} />
                <div className="dk-user-info">
                  <b>{activeIdentity || 'Member'}</b>
                </div>
                <ChevronDown size={14} style={{ color: 'var(--dk-ink-muted)', marginLeft: 4 }} />
              </button>
              {showUserMenu &&
                menuCoords &&
                typeof document !== 'undefined' &&
                createPortal(
                  <div
                    ref={menuRef}
                    className="dk-glass"
                    style={{
                      position: 'fixed',
                      top: menuCoords.top,
                      right: menuCoords.right,
                      zIndex: 9999,
                      padding: 8,
                      minWidth: 200,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 4,
                    }}
                  >
                    <div
                      style={{
                        padding: '8px 12px',
                        fontSize: 12,
                        fontWeight: 600,
                        color: 'var(--dk-ink-muted)',
                        borderBottom: '1px solid var(--dk-border)',
                        margin: '0 0 4px 0',
                      }}
                    >
                      Profile Options
                    </div>
                    <button
                      className="dk-btn dk-btn-ghost dk-w-full"
                      style={{ justifyContent: 'flex-start' }}
                      onClick={() => {
                        setShowIdentityPicker(true);
                        setShowUserMenu(false);
                      }}
                    >
                      <Users size={16} /> Change Member
                    </button>
                    <button
                      className="dk-btn dk-btn-ghost dk-w-full"
                      style={{ justifyContent: 'flex-start', color: 'var(--dk-red)' }}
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
          </div>
        </header>

        <main className="dk-content" role="main">
          <AnimatePresence mode="wait">
            <m.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {renderDesktopTab()}
            </m.div>
          </AnimatePresence>
        </main>

        {footerNode}
      </div>

      {/* Desktop Record Details Drawer */}
      <AnimatePresence>
        {selectedRecord && (
          <Overlay variant="drawer" z={2500} label="Record details" onClose={closeRecord}>
            <div className="dk-drawer-content">
              <div className="dk-drawer-header">
                <div>
                  <DkStatusPill status={selectedRecord.status} />
                  <h2>{selectedRecord.name}</h2>
                  <span className="dk-mono">Ref: {selectedRecord.refId}</span>
                </div>
                <button className="dk-icon-btn" onClick={closeRecord} aria-label="Close drawer">
                  <X size={20} />
                </button>
              </div>

              <div className="dk-drawer-body">
                <div className="dk-info-grid">
                  <div className="dk-info-box">
                    <small>Ward</small>
                    <b>{selectedRecord.locality}</b>
                  </div>
                  <div className="dk-info-box">
                    <small>Form</small>
                    <b>{normalizeForm(selectedRecord.type)}</b>
                  </div>
                  <div className="dk-info-box">
                    <small>Applied</small>
                    <b>{selectedRecord.appliedDate}</b>
                  </div>
                  <div className="dk-info-box">
                    <small>Member</small>
                    <b>{selectedRecord.worker}</b>
                  </div>
                  {selectedRecord.dmSent && (
                    <div className="dk-info-box dk-wide">
                      <small>DM Sent</small>
                      <b>
                        {selectedRecord.dmSentBy || '—'} · {selectedRecord.dmSentAt || ''}
                      </b>
                    </div>
                  )}
                  {isRejected(selectedRecord.status) && selectedRecord.rejectReason !== '—' && (
                    <div className="dk-info-box dk-wide dk-box-red">
                      <small>Rejection reason</small>
                      <b>{selectedRecord.rejectReason}</b>
                    </div>
                  )}
                  {selectedRecord.remarks !== '—' && (
                    <div className="dk-info-box dk-wide">
                      <small>Remarks</small>
                      <b>{selectedRecord.remarks}</b>
                    </div>
                  )}
                </div>

                <div className="dk-preview-body" style={{ marginTop: 24 }}>
                  <label className="dk-label">Communication Template</label>
                  <div className="dk-select-wrap">
                    <select
                      className="dk-select"
                      value={msgTemplate}
                      onChange={(e) => setMsgTemplate(e.target.value)}
                    >
                      <option value="auto">Auto-Detect Status</option>
                      <option value="approved">Approval Announcement</option>
                      <option value="rejected">Correction Request</option>
                      <option value="pending">Review Underway Update</option>
                    </select>
                    <ChevronDown size={18} className="dk-select-icon" />
                  </div>

                  <div className="dk-msg-box">
                    <p>{getWhatsAppMessageText(selectedRecord, msgTemplate)}</p>
                  </div>
                </div>
              </div>

              <div className="dk-drawer-actions">
                <button
                  className="dk-btn dk-btn-secondary dk-w-full"
                  style={{ marginBottom: 16 }}
                  onClick={() => executeDmSentWrite(selectedRecord, !selectedRecord.dmSent)}
                  disabled={isWritingDmId === selectedRecord.id}
                >
                  {isWritingDmId === selectedRecord.id ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : selectedRecord.dmSent ? (
                    'Undo DM Sent status'
                  ) : (
                    'Mark as sent manually'
                  )}
                </button>

                <div className="dk-btn-group">
                  <button
                    className="dk-btn dk-btn-primary dk-w-full"
                    onClick={() => triggerWhatsAppFlow(selectedRecord)}
                    disabled={
                      selectedRecord.doNotContact ||
                      !cleanPhoneNumber(selectedRecord.phone).isValid
                    }
                  >
                    <MessageCircle size={18} /> WhatsApp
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
                    <Phone size={18} /> Call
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