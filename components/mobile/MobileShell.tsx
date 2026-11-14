// components/mobile/MobileShell.tsx
'use client';

import React, { useEffect, useRef } from 'react';
import {
  m,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  animate,
  useReducedMotion,
} from 'framer-motion';
import {
  RefreshCw,
  UserCheck,
  Loader2,
  LayoutDashboard,
  FileText,
  Bell,
  Layers,
  Users,
  LogOut,
  ChevronDown,
} from 'lucide-react';
import { RecordItem, normalizeStatus } from '../../lib/utils';
import { GlassSurface } from '../LiquidGlass';
import { SPRING_SNAPPY, backdropVariants, sheetVariants } from '../../lib/motion';
import MobileOverview, { MobileMetricsSummary } from './MobileOverview';
import MobileRecords from './MobileRecords';
import MobilePending from './MobilePending';
import MobileAnalytics, { MobileAnalyticsMetrics } from './MobileAnalytics';

const MOBILE_TABS = ['Overview', 'Records', 'Pending DMs', 'Analytics'];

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
  const prefersReducedMotion = useReducedMotion();

  // Scroll-driven header condensing + large title collapse (transform & opacity only)
  const { scrollY } = useScroll();
  const headerOpacity = useTransform(scrollY, [0, 60], [0, 1]);
  const titleY = useTransform(scrollY, [0, 48], [0, -14]);
  const titleOpacity = useTransform(scrollY, [0, 48], [1, 0]);

  // Finger-following Pull-to-Refresh (attached once via refs)
  const ptrY = useMotionValue(-56);
  const ptrOpacity = useTransform(ptrY, [-56, -12, 16], [0, 0.7, 1]);
  const ptrScale = useTransform(ptrY, [-56, 16], [0.8, 1]);

  const blockedRef = useRef(false);
  const fetchDataRef = useRef(fetchData);

  useEffect(() => {
    blockedRef.current = isModalOpen || !!selectedRecord;
  }, [isModalOpen, selectedRecord]);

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
        // Rubber-band resistance
        const damped = Math.min(28, -56 + delta * 0.45);
        ptrY.set(damped);
      }
    };

    const onEnd = () => {
      if (!pulling) return;
      const reached = ptrY.get() >= 10;
      pulling = false;
      startY = 0;
      if (reached) {
        animate(ptrY, 12, { type: 'spring', stiffness: 400, damping: 30 });
        fetchDataRef.current().finally(() => {
          animate(ptrY, -56, { duration: 0.25 });
        });
      } else {
        animate(ptrY, -56, { duration: 0.2 });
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

  return (
    <>
      {recordSheetNode}

      <GlassSurface as="header" variant="bar" className="m-header">
        <m.div
          style={{
            opacity: headerOpacity,
            position: 'absolute',
            inset: 0,
            background: 'rgba(255,255,255,0.65)',
            pointerEvents: 'none',
          }}
        />
        <div className="m-header-in">
          <div className="brand">
            <div className="brand-mark">
              <img src="/images.jpg" alt="Logo" />
            </div>
            <div className="brand-text">
              <b>Bandlaguda Jagir</b>
              <span>Under Shaik Rafeeq Sahab</span>
            </div>
          </div>
          <div className="btns">
            <button className="icon-btn" onClick={() => fetchData()} aria-label="Refresh">
              <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
            </button>
            <button className="icon-btn" onClick={() => setShowUserMenu(true)} aria-label="Member options">
              <UserCheck size={18} />
            </button>
          </div>
        </div>
      </GlassSurface>

      <main className="m-main">
        {/* Finger-tracking PTR Pill */}
        <m.div
          aria-hidden="true"
          style={{
            position: 'fixed',
            top: 'calc(76px + env(safe-area-inset-top, 0px))',
            left: '50%',
            x: '-50%',
            y: ptrY,
            opacity: ptrOpacity,
            scale: ptrScale,
            zIndex: 90,
            pointerEvents: 'none',
          }}
        >
          <GlassSurface
            variant="chip"
            className="lg-scrim"
            style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: 8 }}
          >
            <Loader2 size={16} className="animate-spin text-emerald-600" />
            <span style={{ fontWeight: 800, fontSize: 13 }}>Syncing</span>
          </GlassSurface>
        </m.div>

        <AnimatePresence mode="wait">
          {showSkeleton ? (
            <m.div
              key="skeleton"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="m-stack"
            >
              <div className="skeleton" style={{ minHeight: 220 }} />
              <div className="skeleton" />
              <div className="skeleton" />
            </m.div>
          ) : activeTab === 'Overview' ? (
            <MobileOverview
              firstName={firstName}
              metrics={metricsSummary}
              pct={pct}
              titleY={titleY}
              titleOpacity={titleOpacity}
              onGoRecords={goRecords}
              onNavigateTab={onTabChange}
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
              titleY={titleY}
              titleOpacity={titleOpacity}
            />
          ) : activeTab === 'Pending DMs' ? (
            <MobilePending
              pendingDms={pendingDms}
              loading={loading}
              visibleCount={visibleCount}
              setVisibleCount={setVisibleCount}
              onSelectRecord={setSelectedRecord}
              onWhatsApp={triggerWhatsAppFlow}
              onMarkSent={executeDmSentWrite}
            />
          ) : (
            <MobileAnalytics
              metrics={analyticsMetrics}
              pct={pct}
              onGoRecords={goRecords}
            />
          )}
        </AnimatePresence>
      </main>

      <GlassSurface as="nav" variant="pill" className="dock" aria-label="Primary">
        {MOBILE_TABS.map((tab) => (
          <button
            key={tab}
            className="dock-item"
            onClick={() => onTabChange(tab)}
            aria-current={activeTab === tab ? 'page' : undefined}
          >
            {activeTab === tab && (
              <m.span
                layoutId={prefersReducedMotion ? undefined : 'dock-pill'}
                className="dock-pill"
                transition={SPRING_SNAPPY}
              />
            )}
            <span style={{ position: 'relative', zIndex: 10 }}>
              {tab === 'Overview' ? (
                <LayoutDashboard size={22} />
              ) : tab === 'Records' ? (
                <FileText size={22} />
              ) : tab === 'Pending DMs' ? (
                <Bell size={22} />
              ) : (
                <Layers size={22} />
              )}
              {tab === 'Pending DMs' && pendingDms.length !== 0 && (
                <i
                  style={{
                    position: 'absolute',
                    top: -4,
                    right: -4,
                    width: 10,
                    height: 10,
                    background: '#ef4444',
                    borderRadius: '50%',
                    border: '2px solid #fff',
                  }}
                />
              )}
            </span>
            <span style={{ position: 'relative', zIndex: 10, marginTop: 2 }}>
              {tab === 'Pending DMs' ? 'DMs' : tab}
            </span>
          </button>
        ))}
      </GlassSurface>

      {/* Mobile Filters Sheet */}
      <AnimatePresence>
        {showMobileFilters && (
          <div
            className="overlay"
            style={{ zIndex: 9400, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}
            role="dialog"
            aria-modal="true"
            aria-label="Filters"
          >
            <m.div
              className="overlay-back"
              variants={backdropVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setShowMobileFilters(false)}
            />
            <GlassSurface
              variant="sheet"
              className="panel-sheet"
              variants={sheetVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              drag="y"
              dragConstraints={{ top: 0 }}
              dragElastic={0.35}
              onDragEnd={(_, info) => {
                if (info.velocity.y > 200 || info.offset.y > 100) setShowMobileFilters(false);
              }}
            >
              <div className="grabber" />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h3 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>Filters</h3>
                <button
                  type="button"
                  style={{
                    color: 'var(--emerald)',
                    fontWeight: 700,
                    background: 'none',
                    border: 'none',
                    fontSize: 14,
                    cursor: 'pointer',
                    padding: 0,
                  }}
                  onClick={() => {
                    resetFilters();
                    setShowMobileFilters(false);
                  }}
                >
                  Clear all
                </button>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16,
                  maxHeight: '60dvh',
                  overflowY: 'auto',
                  paddingBottom: 16,
                }}
              >
                <div>
                  <label className="label-sm">Form Type</label>
                  <div className="seg" style={{ display: 'flex', width: '100%' }}>
                    {['All', 'Form 6', 'Form 8'].map((ft) => (
                      <button
                        key={ft}
                        type="button"
                        style={{ flex: 1 }}
                        aria-pressed={formTypeFilter === ft}
                        onClick={() => setFormTypeFilter(ft)}
                      >
                        {ft}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="label-sm">Date Applied</label>
                  <div className="select">
                    <select
                      className="lg-scrim"
                      value={dateFilter}
                      onChange={(e) => setDateFilter(e.target.value)}
                    >
                      <option value="All">All Dates</option>
                      <option value="Today">Today</option>
                      <option value="Last 7 Days">Last 7 Days</option>
                      <option value="Last 30 Days">Last 30 Days</option>
                    </select>
                    <ChevronDown size={20} />
                  </div>
                </div>

                <div>
                  <label className="label-sm">Ward</label>
                  <div className="select">
                    <select
                      className="lg-scrim"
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
                    <ChevronDown size={20} />
                  </div>
                </div>

                <div>
                  <label className="label-sm">Team Member</label>
                  <div className="select">
                    <select
                      className="lg-scrim"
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
                    <ChevronDown size={20} />
                  </div>
                </div>

                {statusFilter === 'Rejected' && (
                  <div>
                    <label className="label-sm">Reject Reason</label>
                    <div className="select">
                      <select
                        className="lg-scrim"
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
                      <ChevronDown size={20} />
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setShowMobileFilters(false)}
                className="btn btn-primary btn-block"
                style={{ marginTop: 12 }}
              >
                Show {filteredData.length} results
              </button>
            </GlassSurface>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile User Menu Sheet */}
      <AnimatePresence>
        {showUserMenu && (
          <div
            className="overlay"
            style={{ zIndex: 9500, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}
          >
            <m.div
              className="overlay-back"
              variants={backdropVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setShowUserMenu(false)}
            />
            <GlassSurface
              variant="sheet"
              className="panel-sheet"
              variants={sheetVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="grabber" />
              <h3 style={{ fontSize: 22, fontWeight: 800, textAlign: 'left', marginBottom: 20 }}>
                Profile Options
              </h3>
              <button
                onClick={() => {
                  setShowIdentityPicker(true);
                  setShowUserMenu(false);
                }}
                className="btn btn-block btn-start"
                style={{ background: 'rgba(255,255,255,0.8)', borderColor: '#d1d5db', marginBottom: 12 }}
              >
                <Users size={18} /> Change Member
              </button>
              <button
                onClick={() => {
                  performLogout();
                  setShowUserMenu(false);
                }}
                className="btn btn-block btn-start"
                style={{
                  background: 'rgba(239,68,68,0.1)',
                  color: '#ef4444',
                  borderColor: 'rgba(239,68,68,0.3)',
                }}
              >
                <LogOut size={18} /> Log out
              </button>
            </GlassSurface>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}