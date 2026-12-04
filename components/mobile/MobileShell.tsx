// components/mobile/MobileShell.tsx
'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  m,
  useScroll,
  useTransform,
  useMotionValue,
  useMotionValueEvent,
  animate,
} from 'framer-motion';
import {
  RefreshCw,
  Loader2,
  Home,
  FileText,
  Bell,
  BookOpen,
  BarChart3,
  Users,
  LogOut,
  ChevronDown,
} from 'lucide-react';
import { RecordItem, normalizeStatus } from '../../lib/utils';
import {
  Button,
  IconButton,
  BottomSheet,
  SegmentedControl,
  GroupedList,
  ListRow,
  Skeleton,
} from '../UIComponents';
import { SPRING_SNAPPY } from '../../lib/motion';
import { Avatar, todayLabel, greetingFor } from './MobileShared';
import MobileOverview, { MobileMetricsSummary } from './MobileOverview';
import MobileRecords from './MobileRecords';
import MobilePending from './MobilePending';
import MobileAnalytics, { MobileAnalyticsMetrics } from './MobileAnalytics';
import MobileRolls, { RollDatasetKey } from './MobileRolls';

const MOBILE_TABS = [
  { id: 'Overview', label: 'Home', icon: Home },
  { id: 'Records', label: 'Records', icon: FileText },
  { id: 'Pending DMs', label: 'DMs', icon: Bell },
  { id: 'Rolls', label: 'Rolls', icon: BookOpen },
  { id: 'Analytics', label: 'Stats', icon: BarChart3 },
];

type ThemePref = 'system' | 'light' | 'dark';

interface MobileShellProps {
  loading: boolean;
  showSkeleton: boolean;
  activeTab: string;
  onTabChange: (tab: string) => void;
  firstName: string;
  fetchData: (silent?: boolean) => Promise<RecordItem[] | null>;
  isModalOpen: boolean;
  selectedRecord: RecordItem | null;
  setSelectedRecord: (item: RecordItem | null) => void;
  closeRecord: () => void;
  executeDmSentWrite: (item: RecordItem, markState: boolean) => Promise<void>;
  isWritingDmId: string | null;
  triggerWhatsAppFlow: (item: RecordItem, e?: React.MouseEvent) => void;
  // Overview & Analytics
  metricsSummary: MobileMetricsSummary;
  analyticsMetrics: MobileAnalyticsMetrics;
  pendingDms: RecordItem[];
  pct: (n: number) => number;
  goRecords: (status: string, ward?: string, worker?: string, reject?: string) => void;
  // Records & Filters
  data: RecordItem[];
  filteredData: RecordItem[];
  visibleCount: number;
  setVisibleCount: React.Dispatch<React.SetStateAction<number>>;
  search: string;
  setSearch: (val: string) => void;
  statusFilter: string;
  setStatusFilter: (val: string) => void;
  formTypeFilter: string;
  setFormTypeFilter: (val: string) => void;
  dateFilter: string;
  setDateFilter: (val: string) => void;
  selectedWard: string;
  setSelectedWard: (val: string) => void;
  selectedWorker: string;
  setSelectedWorker: (val: string) => void;
  rejectFilter: string;
  setRejectFilter: (val: string) => void;
  wardSummaries: { name: string; total: number; pending: number }[];
  uniqueTeamMembers: string[];
  resetFilters: () => void;
  showMobileFilters: boolean;
  setShowMobileFilters: (val: boolean) => void;
  // User Menu
  showUserMenu: boolean;
  setShowUserMenu: (val: boolean) => void;
  setShowIdentityPicker: (val: boolean) => void;
  performLogout: () => void;
  // Lazy-loaded RecordSheet slot
  recordSheetNode: React.ReactNode;
}

export default function MobileShell({
  loading,
  showSkeleton,
  activeTab,
  onTabChange,
  firstName,
  fetchData,
  isModalOpen,
  selectedRecord,
  setSelectedRecord,
  executeDmSentWrite,
  isWritingDmId,
  triggerWhatsAppFlow,
  metricsSummary,
  analyticsMetrics,
  pendingDms,
  pct,
  goRecords,
  data,
  filteredData,
  visibleCount,
  setVisibleCount,
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  formTypeFilter,
  setFormTypeFilter,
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
  resetFilters,
  showMobileFilters,
  setShowMobileFilters,
  showUserMenu,
  setShowUserMenu,
  setShowIdentityPicker,
  performLogout,
  recordSheetNode,
}: MobileShellProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedRoll, setSelectedRoll] = useState<RollDatasetKey>('kismatpur');
  const [rollTotals, setRollTotals] = useState<{
    kismatpur: number | null;
    draft2026: number | null;
  }>({
    kismatpur: null,
    draft2026: null,
  });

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

  const handleRollLoaded = useCallback((roll: RollDatasetKey, total: number) => {
    setRollTotals((prev) => (prev[roll] === total ? prev : { ...prev, [roll]: total }));
  }, []);

  const handleOpenRoll = useCallback(
    (rollKey: RollDatasetKey) => {
      setSelectedRoll(rollKey);
      onTabChange('Rolls');
    },
    [onTabChange]
  );

  // Single scroll listener: collapses 30px large title into 16px centered header title
  const { scrollY } = useScroll();
  const inlineTitleOpacity = useTransform(scrollY, [24, 52], [0, 1]);
  const largeTitleOpacity = useTransform(scrollY, [0, 44], [1, 0]);
  const largeTitleY = useTransform(scrollY, [0, 44], [0, -8]);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const nextScrolled = latest > 24;
    setIsScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
  });

  // Finger-following Pull-to-Refresh (transform + opacity only)
  const ptrY = useMotionValue(-56);
  const ptrOpacity = useTransform(ptrY, [-56, -12, 16], [0, 0.75, 1]);
  const ptrScale = useTransform(ptrY, [-56, 16], [0.85, 1]);

  const blockedRef = useRef(false);
  const fetchDataRef = useRef(fetchData);

  useEffect(() => {
    blockedRef.current = isModalOpen || !!selectedRecord || showUserMenu;
  }, [isModalOpen, selectedRecord, showUserMenu]);

  useEffect(() => {
    fetchDataRef.current = fetchData;
  }, [fetchData]);

  useEffect(() => {
    let startY = 0;
    let pulling = false;

    const onStart = (e: TouchEvent) => {
      if (window.scrollY <= 0 && !blockedRef.current && e.touches.length === 1) {
        startY = e.touches[0].clientY;
        pulling = true;
      } else {
        startY = 0;
        pulling = false;
      }
    };

    const onMove = (e: TouchEvent) => {
      if (!pulling || !startY) return;
      if (window.scrollY > 0) {
        pulling = false;
        ptrY.set(-56);
        return;
      }
      const delta = e.touches[0].clientY - startY;
      if (delta > 0) {
        const damped = Math.min(24, -56 + delta * 0.45);
        ptrY.set(damped);
      }
    };

    const onEnd = () => {
      if (!pulling) return;
      const reached = ptrY.get() >= 10;
      pulling = false;
      startY = 0;
      if (reached) {
        animate(ptrY, 10, { type: 'spring', stiffness: 400, damping: 35 });
        fetchDataRef.current().finally(() => {
          animate(ptrY, -56, { duration: 0.2 });
        });
      } else {
        animate(ptrY, -56, { duration: 0.18 });
      }
    };

    document.addEventListener('touchstart', onStart, { passive: true });
    document.addEventListener('touchmove', onMove, { passive: true });
    document.addEventListener('touchend', onEnd, { passive: true });
    document.addEventListener('touchcancel', onEnd, { passive: true });

    return () => {
      document.removeEventListener('touchstart', onStart);
      document.removeEventListener('touchmove', onMove);
      document.removeEventListener('touchend', onEnd);
      document.removeEventListener('touchcancel', onEnd);
    };
  }, [ptrY]);

  const hasExtraFilters =
    selectedWard !== 'All' ||
    selectedWorker !== 'All' ||
    dateFilter !== 'All' ||
    formTypeFilter !== 'All' ||
    rejectFilter !== 'All';

  const headerTitle =
    activeTab === 'Overview'
      ? 'Home'
      : activeTab === 'Pending DMs'
      ? 'DMs'
      : activeTab === 'Analytics'
      ? 'Stats'
      : activeTab;

  return (
    <>
      {recordSheetNode}

      {/* Top Collapsible Greeting Header (Frosted Blur Layer #1) */}
      <header className={`ios-m-header ios-frosted ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="ios-m-header__bar">
          <div className="ios-m-header__left">
            <div className="ios-m-header__logo">
              <img src="/images.jpg" alt="AIMIM" width={28} height={28} />
            </div>
          </div>

          <m.div style={{ opacity: inlineTitleOpacity }} className="ios-m-header__inline-title">
            {headerTitle}
          </m.div>

          <div className="ios-m-header__actions">
            <IconButton label="Refresh data" onClick={() => fetchData()}>
              <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
            </IconButton>
            <button
              type="button"
              onClick={() => setShowUserMenu(true)}
              aria-label="Account and settings"
              style={{
                width: 44,
                height: 44,
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Avatar name={firstName} size={32} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="ios-m-main">
        {/* Pull-to-refresh indicator */}
        <m.div
          aria-hidden="true"
          className="ios-m-ptr"
          style={{
            x: '-50%',
            y: ptrY,
            opacity: ptrOpacity,
            scale: ptrScale,
          }}
        >
          <Loader2
            size={16}
            className="animate-spin"
            style={{ color: 'var(--accent-periwinkle)' }}
          />
          <span>Syncing</span>
        </m.div>

        {/* Collapsing Greeting / Page Title */}
        <m.div
          style={{ opacity: largeTitleOpacity, y: largeTitleY }}
          className="ios-m-large-title-wrap"
        >
          {activeTab === 'Overview' && (
            <div className="ios-m-large-title-eyebrow">{todayLabel()}</div>
          )}
          <h1 className="ios-m-large-title">
            {activeTab === 'Overview' ? `${greetingFor()}, ${firstName}` : headerTitle}
          </h1>
          {activeTab === 'Records' && (
            <p className="ios-m-large-sub tabular-nums">
              {filteredData.length} {filteredData.length === 1 ? 'record' : 'records'}
            </p>
          )}
          {activeTab === 'Pending DMs' && (
            <p className="ios-m-large-sub tabular-nums">
              {pendingDms.length} awaiting WhatsApp update
            </p>
          )}
          {activeTab === 'Rolls' && (
            <p className="ios-m-large-sub">Bandlaguda Jagir Electoral Rolls · Parts 97–122</p>
          )}
        </m.div>

        {/* Active Tab View */}
        {showSkeleton && activeTab !== 'Rolls' ? (
          <div className="ios-m-stack">
            <Skeleton height={168} />
            <Skeleton height={104} />
            <Skeleton height={180} />
          </div>
        ) : activeTab === 'Overview' ? (
          <MobileOverview
            firstName={firstName}
            metrics={metricsSummary}
            wardSummaries={wardSummaries}
            kismatpurTotal={rollTotals.kismatpur}
            draft2026Total={rollTotals.draft2026}
            pct={pct}
            titleY={largeTitleY}
            titleOpacity={largeTitleOpacity}
            onGoRecords={goRecords}
            onNavigateTab={onTabChange}
            onOpenRoll={handleOpenRoll}
          />
        ) : activeTab === 'Records' ? (
          <MobileRecords
            filteredData={filteredData}
            visibleCount={visibleCount}
            setVisibleCount={setVisibleCount}
            search={search}
            setSearch={setSearch}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            hasExtraFilters={hasExtraFilters}
            onOpenFilters={() => setShowMobileFilters(true)}
            onSelectRecord={setSelectedRecord}
            onWhatsApp={triggerWhatsAppFlow}
            onMarkSent={executeDmSentWrite}
            titleY={largeTitleY}
            titleOpacity={largeTitleOpacity}
          />
        ) : activeTab === 'Pending DMs' ? (
          <MobilePending
            pendingDms={pendingDms}
            loading={loading}
            visibleCount={visibleCount}
            setVisibleCount={setVisibleCount}
            isWritingDmId={isWritingDmId}
            onSelectRecord={setSelectedRecord}
            onWhatsApp={triggerWhatsAppFlow}
            onMarkSent={executeDmSentWrite}
          />
        ) : activeTab === 'Rolls' ? (
          <MobileRolls
            selectedRoll={selectedRoll}
            onSelectRoll={setSelectedRoll}
            onRollLoaded={handleRollLoaded}
          />
        ) : (
          <MobileAnalytics
            metrics={analyticsMetrics}
            pct={pct}
            onGoRecords={goRecords}
          />
        )}
      </main>

      {/* Floating Bottom Dock with 5 Tabs & Animated Active Pill (Frosted Blur Layer #2) */}
      <div className="mn-dock-wrap">
        <nav className="mn-dock" aria-label="Primary tabs">
          {MOBILE_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                className="mn-dock__item"
                onClick={() => onTabChange(tab.id)}
                aria-current={active ? 'page' : undefined}
              >
                {active && (
                  <m.span
                    layoutId="mn-dock-active-pill"
                    className="mn-dock__pill"
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                  />
                )}
                <span className="mn-dock__icon-wrap">
                  <Icon size={20} strokeWidth={active ? 2.1 : 1.75} />
                  {tab.id === 'Pending DMs' && pendingDms.length > 0 && (
                    <span className="mn-dock__badge">
                      {pendingDms.length > 99 ? '99+' : pendingDms.length}
                    </span>
                  )}
                </span>
                <span className="mn-dock__label">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Filters Bottom Sheet */}
      <BottomSheet
        open={showMobileFilters}
        onClose={() => setShowMobileFilters(false)}
        title="Filters"
        headerAction={
          hasExtraFilters ? (
            <button
              type="button"
              onClick={() => {
                resetFilters();
                setShowMobileFilters(false);
              }}
              style={{
                color: 'var(--accent-periwinkle)',
                fontSize: 13,
                fontWeight: 480,
                minHeight: 44,
                padding: '0 8px',
              }}
            >
              Reset
            </button>
          ) : undefined
        }
        footer={
          <Button
            variant="primary"
            block
            onClick={() => setShowMobileFilters(false)}
          >
            Show {filteredData.length} results
          </Button>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="ios-field-group">
            <span className="ios-field-label">Form Type</span>
            <SegmentedControl
              options={['All', 'Form 6', 'Form 8']}
              value={formTypeFilter}
              onChange={setFormTypeFilter}
              ariaLabel="Form type filter"
            />
          </div>

          <div className="ios-field-group">
            <label htmlFor="m-filter-ward" className="ios-field-label">
              Ward
            </label>
            <div className="ios-select-wrap">
              <select
                id="m-filter-ward"
                className="ios-select"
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
              <ChevronDown size={18} className="ios-select-chevron" />
            </div>
          </div>

          <div className="ios-field-group">
            <label htmlFor="m-filter-worker" className="ios-field-label">
              Team Member
            </label>
            <div className="ios-select-wrap">
              <select
                id="m-filter-worker"
                className="ios-select"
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
              <ChevronDown size={18} className="ios-select-chevron" />
            </div>
          </div>

          <div className="ios-field-group">
            <label htmlFor="m-filter-date" className="ios-field-label">
              Date Applied
            </label>
            <div className="ios-select-wrap">
              <select
                id="m-filter-date"
                className="ios-select"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
              >
                <option value="All">All Dates</option>
                <option value="Today">Today</option>
                <option value="Last 7 Days">Last 7 Days</option>
                <option value="Last 30 Days">Last 30 Days</option>
              </select>
              <ChevronDown size={18} className="ios-select-chevron" />
            </div>
          </div>

          {statusFilter === 'Rejected' && (
            <div className="ios-field-group">
              <label htmlFor="m-filter-reject" className="ios-field-label">
                Rejection Reason
              </label>
              <div className="ios-select-wrap">
                <select
                  id="m-filter-reject"
                  className="ios-select"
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
                        {r}
                      </option>
                    ))}
                </select>
                <ChevronDown size={18} className="ios-select-chevron" />
              </div>
            </div>
          )}
        </div>
      </BottomSheet>

      {/* User Menu & Appearance Bottom Sheet */}
      <BottomSheet
        open={showUserMenu}
        onClose={() => setShowUserMenu(false)}
        title="Account"
        ariaLabel="Account and settings"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <GroupedList header="Signed In Member">
            <ListRow
              leading={<Avatar name={firstName} size={36} />}
              title={firstName}
              subtitle="Bandlaguda Jagir · Voter ID Team"
            />
          </GroupedList>

          <div className="ios-field-group">
            <span className="ios-field-label">Appearance</span>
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

          <GroupedList header="Session">
            <ListRow
              leading={<Users size={20} style={{ color: 'var(--accent-periwinkle)' }} />}
              title="Switch Member"
              chevron
              onClick={() => {
                setShowUserMenu(false);
                setShowIdentityPicker(true);
              }}
            />
            <ListRow
              leading={<LogOut size={20} style={{ color: 'var(--status-bad)' }} />}
              title={<span style={{ color: 'var(--status-bad)' }}>Log out</span>}
              onClick={() => {
                setShowUserMenu(false);
                performLogout();
              }}
            />
          </GroupedList>
        </div>
      </BottomSheet>
    </>
  );
}