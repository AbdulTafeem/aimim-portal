// components/Dashboard.tsx
'use client';

import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useDeferredValue,
  startTransition,
} from 'react';
import dynamic from 'next/dynamic';
import { m, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Phone,
  MessageCircle,
  ShieldCheck,
  X,
  AlertTriangle,
  Loader2,
  Mail,
} from 'lucide-react';
import {
  RecordItem,
  cleanPhoneNumber,
  normalizeForm,
  normalizeStatus,
  parseDate,
  getWhatsAppMessageText,
  toTitleCase,
  INFO_CONTENT,
} from '../lib/utils';
import { useIsMobile, useModalLock } from '../lib/hooks';
import { useDashboardData } from '../hooks/useDashboardData';
import { useDmWrite } from '../hooks/useDmWrite';
import { SPRING_SNAPPY, runWithViewTransition } from '../lib/motion';
import {
  Button,
  Badge,
  GroupedList,
  ListRow,
  BottomSheet,
} from './UIComponents';
import MobileShell from './mobile/MobileShell';
import DesktopShell from './desktop/DesktopShell';
import { SortField } from './desktop/DesktopRecords';
import { Overlay } from './desktop/DesktopShared';

const MeadowFooter = dynamic(() => import('./MeadowFooter'), { ssr: false });
const VoterRollSection = dynamic(() => import('./VoterRollSection'), { ssr: false });
const RecordSheet = dynamic(() => import('./RecordSheet'), { ssr: false });
const CommandPalette = dynamic(() => import('./desktop/CommandPalette'), { ssr: false });

const isSameDay = (d1: Date | null, d2: Date) =>
  !!d1 &&
  d1.getDate() === d2.getDate() &&
  d1.getMonth() === d2.getMonth() &&
  d1.getFullYear() === d2.getFullYear();

export default function Dashboard({
  sessionToken,
  onLogout,
}: {
  sessionToken: string;
  onLogout: () => void;
}) {
  const isMobile = useIsMobile();
  const prefersReducedMotion = useReducedMotion();

  const [activeTab, setActiveTab] = useState('Overview');

  // Filter states
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedWard, setSelectedWard] = useState<string>('All');
  const [selectedWorker, setSelectedWorker] = useState<string>('All');
  const [formTypeFilter, setFormTypeFilter] = useState<string>('All');
  const [dateFilter, setDateFilter] = useState<string>('All');
  const [rejectFilter, setRejectFilter] = useState<string>('All');

  const [search, setSearch] = useState('');
  const deferredSearch = useDeferredValue(search);

  const [selectedRecord, setSelectedRecord] = useState<RecordItem | null>(null);
  const [msgTemplate, setMsgTemplate] = useState<string>('auto');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const [sortField, setSortField] = useState<SortField>('appliedDate');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const [visibleCount, setVisibleCount] = useState(50);
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error';
    item?: RecordItem;
  } | null>(null);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [verifyingDmId, setVerifyingDmId] = useState<string | null>(null);
  const [pendingDmConfirm, setPendingDmConfirm] = useState<RecordItem | null>(null);
  const [activePendingDm, setActivePendingDm] = useState<RecordItem | null>(null);

  const [pendingSearch, setPendingSearch] = useState('');
  const deferredPendingSearch = useDeferredValue(pendingSearch);
  const [pendingWardFilter, setPendingWardFilter] = useState('All');

  const [showUserMenu, setShowUserMenu] = useState(false);

  const [activeIdentity, setActiveIdentity] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      try {
        return localStorage.getItem('aimim_active_identity') || '';
      } catch {}
    }
    return '';
  });

  const [showIdentityPicker, setShowIdentityPicker] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      try {
        return !localStorage.getItem('aimim_active_identity');
      } catch {}
    }
    return true;
  });

  const [infoModal, setInfoModal] = useState<null | 'terms' | 'privacy' | 'support'>(null);
  const [showCommandPalette, setShowCommandPalette] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState('');
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());

  const searchInputRef = useRef<HTMLInputElement>(null);
  const activePendingDmRef = useRef(activePendingDm);
  const selectedRecordRef = useRef(selectedRecord);
  const onLogoutRef = useRef(onLogout);

  useEffect(() => {
    activePendingDmRef.current = activePendingDm;
  }, [activePendingDm]);
  useEffect(() => {
    selectedRecordRef.current = selectedRecord;
  }, [selectedRecord]);
  useEffect(() => {
    onLogoutRef.current = onLogout;
  }, [onLogout]);

  const performLogout = useCallback(() => onLogoutRef.current(), []);

  const handleSyncRecords = useCallback((parsed: RecordItem[]) => {
    if (activePendingDmRef.current) {
      const fresh = parsed.find((p) => p.id === activePendingDmRef.current!.id);
      if (fresh) setActivePendingDm(fresh);
    }
    if (selectedRecordRef.current) {
      const fresh = parsed.find((p) => p.id === selectedRecordRef.current!.id);
      if (fresh) setSelectedRecord(fresh);
    }
  }, []);

  const { data, setData, loading, syncError, lastSuccessfulSyncTime, fetchData } = useDashboardData(
    sessionToken,
    performLogout,
    handleSyncRecords
  );

  const triggerToast = useCallback(
    (message: string, type: 'success' | 'error', item?: RecordItem) => {
      setToast({ message, type, item });
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
      toastTimeoutRef.current = setTimeout(() => setToast(null), 4000);
    },
    []
  );

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    };
  }, []);

  // Derived metrics
  const metrics = useMemo(() => {
    let approved = 0;
    let rejected = 0;
    let dmSent = 0;
    let today = 0;
    const pendingDms: RecordItem[] = [];
    const istDate = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));

    const wardsMap: Record<string, { name: string; total: number; pending: number }> = {};
    const pendingWardsSet = new Set<string>();
    const memberStats: Record<
      string,
      { total: number; approved: number; rejected: number; pending: number; dmSent: number }
    > = {};
    const rejectStats: Record<string, number> = {};
    const aging = { '0-3': 0, '4-7': 0, '8+': 0, unknown: 0 };

    data.forEach((d) => {
      const normStatus = normalizeStatus(d.status);
      const w = d.worker || 'Unassigned';
      if (!memberStats[w]) {
        memberStats[w] = { total: 0, approved: 0, rejected: 0, pending: 0, dmSent: 0 };
      }

      memberStats[w].total++;
      if (d.dmSent) memberStats[w].dmSent++;

      if (normStatus === 'Approved') {
        approved++;
        memberStats[w].approved++;
      } else if (normStatus === 'Rejected') {
        rejected++;
        memberStats[w].rejected++;
        const rr =
          d.rejectReason && d.rejectReason !== '—'
            ? toTitleCase(d.rejectReason.trim())
            : 'Unspecified';
        rejectStats[rr] = (rejectStats[rr] || 0) + 1;
      } else {
        memberStats[w].pending++;
        const appDate = parseDate(d.appliedDate);
        if (appDate) {
          const diffDays = Math.floor((istDate.getTime() - appDate.getTime()) / (1000 * 3600 * 24));
          if (diffDays <= 3) aging['0-3']++;
          else if (diffDays <= 7) aging['4-7']++;
          else aging['8+']++;
        } else {
          aging.unknown++;
        }
      }

      if (d.dmSent) {
        dmSent++;
      } else {
        pendingDms.push(d);
        if (d.locality) pendingWardsSet.add(d.locality);
      }

      if (
        isSameDay(parseDate(d.appliedDate), istDate) ||
        isSameDay(parseDate(d.lastUpdated), istDate)
      ) {
        today++;
      }

      const l = d.locality || 'Unassigned';
      if (!wardsMap[l]) wardsMap[l] = { name: l, total: 0, pending: 0 };
      wardsMap[l].total++;
      if (normStatus === 'Pending') wardsMap[l].pending++;
    });

    const teamWorkload = Object.entries(memberStats)
      .map(([mName, stats]) => [mName, stats.total] as [string, number])
      .sort((a, b) => b[1] - a[1]);
    const wardSummaries = Object.values(wardsMap).sort((a, b) => b.total - a.total);
    const maxWardTotal = Math.max(...wardSummaries.map((w) => w.total), 1);
    const total = data.length;
    const pendingWards = Array.from(pendingWardsSet).sort();

    const recentRecords = [...data]
      .sort((a, b) => {
        const da = parseDate(a.lastUpdated !== '—' ? a.lastUpdated : a.appliedDate)?.getTime() || 0;
        const db = parseDate(b.lastUpdated !== '—' ? b.lastUpdated : b.appliedDate)?.getTime() || 0;
        return db - da;
      })
      .slice(0, 6);
    const rejectBreakdown = Object.entries(rejectStats).sort((a, b) => b[1] - a[1]);
    const memberReport = Object.entries(memberStats).sort((a, b) => b[1].total - a[1].total);

    return {
      total,
      approved,
      rejected,
      dmSent,
      today,
      pendingDms,
      recentRecords,
      pending: total - approved - rejected,
      approvalRate: total > 0 ? Math.round((approved / total) * 100) : 0,
      teamWorkload,
      wardSummaries,
      maxWardTotal,
      pendingWards,
      aging,
      rejectBreakdown,
      memberReport,
    };
  }, [data]);

  const pct = useCallback(
    (n: number) => (metrics.total > 0 ? (n / metrics.total) * 100 : 0),
    [metrics.total]
  );

  const uniqueTeamMembers = useMemo(
    () =>
      Array.from(
        new Set([
          'Shaik Rafeeq Sahab',
          'Mohtashim Sahab',
          'Tafeem',
          'Fasi Hussain',
          ...metrics.teamWorkload.map(([mName]) => mName),
        ])
      ),
    [metrics.teamWorkload]
  );

  const filteredData = useMemo(() => {
    const q = deferredSearch.toLowerCase().trim();
    const list = data.filter((item) => {
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.refId.toLowerCase().includes(q) ||
        item.phone.includes(q);
      const normStatus = normalizeStatus(item.status);
      const normForm = normalizeForm(item.type);

      let matchesStatus = true;
      if (statusFilter === 'Pending') matchesStatus = normStatus === 'Pending';
      else if (statusFilter === 'Approved') matchesStatus = normStatus === 'Approved';
      else if (statusFilter === 'Rejected') matchesStatus = normStatus === 'Rejected';
      else if (statusFilter === 'DM Sent') matchesStatus = item.dmSent;
      else if (statusFilter === 'Not Sent') matchesStatus = !item.dmSent;

      let matchesDate = true;
      if (dateFilter !== 'All') {
        const d = parseDate(item.appliedDate);
        if (!d) matchesDate = false;
        else {
          const todayDate = new Date();
          const diffDays = (todayDate.getTime() - d.getTime()) / (1000 * 3600 * 24);
          if (dateFilter === 'Today') matchesDate = diffDays < 1;
          else if (dateFilter === 'Last 7 Days') matchesDate = diffDays <= 7;
          else if (dateFilter === 'Last 30 Days') matchesDate = diffDays <= 30;
        }
      }

      let matchesReject = true;
      if (rejectFilter !== 'All' && statusFilter === 'Rejected') {
        matchesReject =
          item.rejectReason.toLowerCase().trim() === rejectFilter.toLowerCase().trim();
      }

      return (
        matchesSearch &&
        matchesStatus &&
        matchesDate &&
        matchesReject &&
        (selectedWard === 'All' || item.locality.toLowerCase() === selectedWard.toLowerCase()) &&
        (selectedWorker === 'All' || item.worker === selectedWorker) &&
        (formTypeFilter === 'All' || formTypeFilter === normForm)
      );
    });

    return list.sort((a, b) => {
      if (sortField === 'appliedDate') {
        const timeA = parseDate(a.appliedDate)?.getTime() || 0;
        const timeB = parseDate(b.appliedDate)?.getTime() || 0;
        return sortOrder === 'asc' ? timeA - timeB : timeB - timeA;
      }
      const valA = String(a[sortField] || '').toLowerCase();
      const valB = String(b[sortField] || '').toLowerCase();
      const comparison = valA.localeCompare(valB);
      return sortOrder === 'asc' ? comparison : -comparison;
    });
  }, [
    data,
    deferredSearch,
    statusFilter,
    selectedWard,
    selectedWorker,
    formTypeFilter,
    dateFilter,
    rejectFilter,
    sortField,
    sortOrder,
  ]);

  const filteredPendingDms = useMemo(() => {
    const q = deferredPendingSearch.toLowerCase().trim();
    return metrics.pendingDms.filter((item) => {
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.refId.toLowerCase().includes(q) ||
        item.phone.includes(q);
      const matchesWard = pendingWardFilter === 'All' || item.locality === pendingWardFilter;
      return matchesSearch && matchesWard;
    });
  }, [metrics.pendingDms, deferredPendingSearch, pendingWardFilter]);

  const handleOptimisticRecordUpdate = useCallback(
    (id: string, patch: Partial<RecordItem> | RecordItem) => {
      setSelectedRecord((prev) => (prev && prev.id === id ? { ...prev, ...patch } : prev));
      setActivePendingDm((prev) => (prev && prev.id === id ? { ...prev, ...patch } : prev));
      setVerifyingDmId(null);
      setPendingDmConfirm(null);
    },
    []
  );

  const handleAfterDesktopMarkSent = useCallback(
    (markedItemId: string) => {
      if (!isMobile && activeTab === 'Pending DMs') {
        const remaining = filteredPendingDms.filter((d) => !d.dmSent && d.id !== markedItemId);
        setActivePendingDm(remaining.length > 0 ? remaining[0] : null);
      }
    },
    [isMobile, activeTab, filteredPendingDms]
  );

  const { isWritingDmId, executeDmSentWrite } = useDmWrite({
    sessionToken,
    activeIdentity,
    setData,
    fetchData,
    triggerToast,
    onOptimisticRecordUpdate: handleOptimisticRecordUpdate,
    onAfterDesktopMarkSent: handleAfterDesktopMarkSent,
  });

  // Keyboard Shortcuts (Desktop)
  useEffect(() => {
    if (isMobile) return;
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowCommandPalette((prev) => !prev);
        setPaletteQuery('');
      } else if (
        e.key === '/' &&
        !showCommandPalette &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === 'Escape') {
        setShowCommandPalette(false);
        setSelectedRecord(null);
        setPendingDmConfirm(null);
        setVerifyingDmId(null);
        setShowUserMenu(false);
        if (infoModal) setInfoModal(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isMobile, infoModal, showCommandPalette]);

  const isModalOpen =
    (!isMobile && showIdentityPicker) ||
    !!pendingDmConfirm ||
    !!infoModal ||
    showMobileFilters ||
    showCommandPalette;
  useModalLock(isModalOpen);

  const handleSort = useCallback(
    (field: SortField) => {
      setSortOrder((prevOrder) => {
        if (sortField === field) return prevOrder === 'asc' ? 'desc' : 'asc';
        return 'asc';
      });
      setSortField(field);
    },
    [sortField]
  );

  const handleSelectIdentity = useCallback(
    (name: string) => {
      setActiveIdentity(name);
      try {
        localStorage.setItem('aimim_active_identity', name);
      } catch {}
      setShowIdentityPicker(false);
      setShowUserMenu(false);
      triggerToast(`Logged in as ${name}`, 'success');
    },
    [triggerToast]
  );

  const handleTabChange = useCallback(
    (tabName: string) => {
      setShowUserMenu(false);
      setVisibleCount(50);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      runWithViewTransition(() => {
        startTransition(() => {
          setActiveTab(tabName);
          if (!isMobile && tabName === 'Pending DMs' && !activePendingDmRef.current) {
            const pending = data.filter((d) => !d.dmSent);
            if (pending.length > 0) setActivePendingDm(pending[0]);
          }
        });
      }, !!prefersReducedMotion);
    },
    [data, isMobile, prefersReducedMotion]
  );

  const goRecords = useCallback(
    (status: string, ward: string = 'All', worker: string = 'All', reject: string = 'All') => {
      startTransition(() => {
        setStatusFilter(status);
        setSelectedWard(ward);
        setSelectedWorker(worker);
        setRejectFilter(reject);
        setFormTypeFilter('All');
        setDateFilter('All');
        setSearch('');
        setVisibleCount(50);
      });
      handleTabChange('Records');
    },
    [handleTabChange]
  );

  const triggerWhatsAppFlow = useCallback(
    (item: RecordItem, e?: React.MouseEvent) => {
      if (e) e.stopPropagation();
      if (!activeIdentity) {
        setShowIdentityPicker(true);
        return;
      }
      if (item.doNotContact) {
        triggerToast('This person is marked Do Not Contact', 'error');
        return;
      }
      const { cleanPhone, isValid } = cleanPhoneNumber(item.phone);
      if (!isValid) {
        triggerToast('Invalid phone number', 'error');
        return;
      }

      const text = encodeURIComponent(getWhatsAppMessageText(item, msgTemplate));

      if (!isMobile && !item.dmSent) {
        setPendingDmConfirm(item);
      }

      window.open(`https://wa.me/91${cleanPhone}?text=${text}`, '_blank');
    },
    [activeIdentity, msgTemplate, triggerToast, isMobile]
  );

  const exportCSV = useCallback(() => {
    const headers = [
      'Ref ID',
      'Name',
      'Phone',
      'Ward',
      'Form Type',
      'Status',
      'Applied Date',
      'Assigned Member',
      'Remarks',
      'Rejection Reason',
    ];
    const escapeCSV = (field: string) => `"${String(field || '').replace(/"/g, '""')}"`;
    const exportData = [...filteredData].sort((a, b) => a.name.localeCompare(b.name, 'en-IN'));
    const rows = exportData.map((d) => [
      escapeCSV(d.refId),
      escapeCSV(d.name),
      escapeCSV(d.phone),
      escapeCSV(d.locality),
      escapeCSV(normalizeForm(d.type)),
      escapeCSV(normalizeStatus(d.status)),
      escapeCSV(d.appliedDate),
      escapeCSV(d.worker),
      escapeCSV(d.remarks),
      escapeCSV(d.rejectReason),
    ]);
    const csvContent = [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `Voter_Directory_Export_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [filteredData]);

  const handleCopyNumbers = useCallback(() => {
    const nums = Array.from(selectedRows)
      .map((id) => data.find((d) => d.id === id))
      .filter(Boolean)
      .map((d) => cleanPhoneNumber(d!.phone).cleanPhone)
      .filter((p) => p.length >= 10);
    if (nums.length > 0) {
      navigator.clipboard.writeText(nums.join(', '));
      triggerToast(`Copied ${nums.length} numbers`, 'success');
    }
  }, [selectedRows, data, triggerToast]);

  const exportSelectedCSV = useCallback(() => {
    const selectedData = data.filter((d) => selectedRows.has(d.id));
    if (selectedData.length === 0) return;
    const headers = [
      'Ref ID',
      'Name',
      'Phone',
      'Ward',
      'Form Type',
      'Status',
      'Applied Date',
      'Assigned Member',
      'Remarks',
      'Rejection Reason',
    ];
    const escapeCSV = (field: string) => `"${String(field || '').replace(/"/g, '""')}"`;
    const rows = [...selectedData]
      .sort((a, b) => a.name.localeCompare(b.name, 'en-IN'))
      .map((d) => [
        escapeCSV(d.refId),
        escapeCSV(d.name),
        escapeCSV(d.phone),
        escapeCSV(d.locality),
        escapeCSV(normalizeForm(d.type)),
        escapeCSV(normalizeStatus(d.status)),
        escapeCSV(d.appliedDate),
        escapeCSV(d.worker),
        escapeCSV(d.remarks),
        escapeCSV(d.rejectReason),
      ]);
    const blob = new Blob(
      ['\uFEFF' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n')],
      {
        type: 'text/csv;charset=utf-8;',
      }
    );
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `Selected_Voters_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [selectedRows, data]);

  const resetFilters = useCallback(() => {
    startTransition(() => {
      setStatusFilter('All');
      setFormTypeFilter('All');
      setSelectedWard('All');
      setSelectedWorker('All');
      setDateFilter('All');
      setRejectFilter('All');
      setSearch('');
      setSelectedRows(new Set());
    });
  }, []);

  const closeRecord = useCallback(() => {
    setSelectedRecord(null);
    setVerifyingDmId(null);
  }, []);

  const firstName = activeIdentity ? activeIdentity.split(' ')[0] : 'Member';
  const showSkeleton = loading && data.length === 0;

  const mobileMetricsSummary = useMemo(
    () => ({
      total: metrics.total,
      approved: metrics.approved,
      rejected: metrics.rejected,
      pending: metrics.pending,
      dmSent: metrics.dmSent,
      today: metrics.today,
      approvalRate: metrics.approvalRate,
      pendingDmsCount: metrics.pendingDms.length,
    }),
    [metrics]
  );

  const desktopOverviewMetrics = useMemo(
    () => ({
      total: metrics.total,
      pending: metrics.pending,
      approved: metrics.approved,
      rejected: metrics.rejected,
      approvalRate: metrics.approvalRate,
      pendingDmsCount: metrics.pendingDms.length,
      wardSummaries: metrics.wardSummaries,
      maxWardTotal: metrics.maxWardTotal,
      recentRecords: metrics.recentRecords,
    }),
    [metrics]
  );

  const analyticsMetrics = useMemo(
    () => ({
      rejected: metrics.rejected,
      aging: metrics.aging,
      rejectBreakdown: metrics.rejectBreakdown,
      memberReport: metrics.memberReport,
    }),
    [metrics.rejected, metrics.aging, metrics.rejectBreakdown, metrics.memberReport]
  );

  const owners = [
    { name: 'Shaik Rafeeq Sahab', role: 'AIMIM' },
    { name: 'Mohtashim Sahab', role: 'Owner' },
    { name: 'Tafeem', role: 'Maintainer' },
  ];

  const teamMembersList = uniqueTeamMembers.filter(
    (member) => !['Shaik Rafeeq Sahab', 'Mohtashim Sahab', 'Tafeem'].includes(member)
  );

  const identityListContent = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <p className="caption">Select your member identity so WhatsApp DMs are logged accurately.</p>

      <GroupedList header="Leadership & Maintainer">
        {owners.map((owner) => (
          <ListRow
            key={owner.name}
            title={owner.name}
            trailing={
              <Badge tone={activeIdentity === owner.name ? 'approved' : 'accent'}>
                {owner.role}
              </Badge>
            }
            chevron
            onClick={() => handleSelectIdentity(owner.name)}
          />
        ))}
      </GroupedList>

      <GroupedList header="Team Members">
        {teamMembersList.map((member) => (
          <ListRow
            key={member}
            title={member}
            trailing={
              activeIdentity === member ? <Badge tone="approved">Active</Badge> : undefined
            }
            chevron
            onClick={() => handleSelectIdentity(member)}
          />
        ))}
      </GroupedList>
    </div>
  );

  return (
    <div className="app">
      {/* Toast Notification */}
      <div
        className="toast-wrap"
        style={
          isMobile
            ? { bottom: 'calc(68px + var(--safe-bottom))' }
            : { bottom: 24, top: 'auto' }
        }
      >
        <AnimatePresence>
          {toast && (
            <m.div
              key="toast"
              className={`toast toast-${toast.type}`}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={SPRING_SNAPPY}
            >
              {toast.type === 'success' ? (
                <ShieldCheck size={18} />
              ) : (
                <AlertTriangle size={18} />
              )}{' '}
              {toast.message}
            </m.div>
          )}
        </AnimatePresence>
      </div>

      {/* Identity Picker: iOS BottomSheet on Mobile, Centered Modal on Desktop */}
      {isMobile ? (
        <BottomSheet
          open={showIdentityPicker}
          onClose={() => {
            if (activeIdentity) setShowIdentityPicker(false);
          }}
          title={activeIdentity ? 'Switch Member' : 'Select Identity'}
          ariaLabel="Choose member identity"
        >
          {identityListContent}
        </BottomSheet>
      ) : (
        <AnimatePresence>
          {showIdentityPicker && (
            <Overlay
              variant="center"
              z={9999}
              label="Choose identity"
              onClose={() => {
                if (activeIdentity) setShowIdentityPicker(false);
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h2>{activeIdentity ? 'Switch Member' : 'Select Identity'}</h2>
                  {activeIdentity && (
                    <button
                      type="button"
                      className="dk-icon-btn"
                      onClick={() => setShowIdentityPicker(false)}
                      aria-label="Close"
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>
                {identityListContent}
              </div>
            </Overlay>
          )}
        </AnimatePresence>
      )}

      {/* Desktop WhatsApp Sent Confirmation Modal */}
      <AnimatePresence>
        {pendingDmConfirm && !isMobile && (
          <Overlay
            variant="center"
            z={3000}
            label="Confirm sent"
            onClose={() => setPendingDmConfirm(null)}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <h2>Confirm sent</h2>
              <p className="caption">
                Did you successfully send the WhatsApp message to{' '}
                <strong style={{ color: 'var(--ink-primary)' }}>{pendingDmConfirm.name}</strong>?
              </p>
              <div className="dialog-actions">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setPendingDmConfirm(null)}
                  disabled={isWritingDmId === pendingDmConfirm.id}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  onClick={() => executeDmSentWrite(pendingDmConfirm, true)}
                  disabled={isWritingDmId === pendingDmConfirm.id}
                >
                  {isWritingDmId === pendingDmConfirm.id ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    'Mark sent'
                  )}
                </Button>
              </div>
            </div>
          </Overlay>
        )}
      </AnimatePresence>

      {/* Desktop Info Modal */}
      <AnimatePresence>
        {infoModal && !isMobile && (
          <Overlay
            variant="center"
            z={9000}
            label="Info Modal"
            onClose={() => setInfoModal(null)}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2>{INFO_CONTENT[infoModal].title}</h2>
                <button
                  type="button"
                  className="dk-icon-btn"
                  onClick={() => setInfoModal(null)}
                  aria-label="Close"
                >
                  <X size={18} />
                </button>
              </div>

              <div style={{ maxHeight: '60dvh', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
                {infoModal === 'support' && (
                  <>
                    <p className="caption">{INFO_CONTENT.support.intro}</p>
                    <GroupedList header="Maintainer Contact">
                      <ListRow title="Name" subtitle={INFO_CONTENT.support.contact.name} />
                      <ListRow title="Phone" subtitle={INFO_CONTENT.support.contact.phone} />
                      <ListRow title="Email" subtitle={INFO_CONTENT.support.contact.email} />
                    </GroupedList>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <a
                        href={`tel:+91${INFO_CONTENT.support.contact.phone}`}
                        className="ios-btn ios-btn--secondary ios-btn--block"
                      >
                        <Phone size={18} /> Call {INFO_CONTENT.support.contact.name.split(' ')[0]}
                      </a>
                      <a
                        href={INFO_CONTENT.support.waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ios-btn ios-btn--primary ios-btn--block"
                      >
                        <MessageCircle size={18} /> WhatsApp
                      </a>
                      <a
                        href={`mailto:${INFO_CONTENT.support.contact.email}?subject=Team%20Portal%20Support`}
                        className="ios-btn ios-btn--secondary ios-btn--block"
                      >
                        <Mail size={18} /> Email
                      </a>
                    </div>
                    <p className="fine-print">{INFO_CONTENT.support.note}</p>
                  </>
                )}

                {(infoModal === 'terms' || infoModal === 'privacy') && (
                  <>
                    <p className="caption">{INFO_CONTENT[infoModal].intro}</p>
                    {INFO_CONTENT[infoModal].sections?.map((sec, idx) => (
                      <div key={idx}>
                        <h3 style={{ marginBottom: 4 }}>{sec.h}</h3>
                        <p className="caption">{sec.p}</p>
                      </div>
                    ))}
                    <p className="fine-print">
                      Last updated: {INFO_CONTENT[infoModal].lastUpdated} ·{' '}
                      <button
                        type="button"
                        onClick={() => setInfoModal('support')}
                        style={{ color: 'var(--accent)', fontWeight: 600 }}
                      >
                        Need help? Contact support
                      </button>
                    </p>
                  </>
                )}
              </div>
            </div>
          </Overlay>
        )}
      </AnimatePresence>

      {/* Platform Shell */}
      {isMobile ? (
        <MobileShell
          loading={loading}
          showSkeleton={showSkeleton}
          activeTab={activeTab}
          onTabChange={handleTabChange}
          firstName={firstName}
          fetchData={fetchData}
          isModalOpen={isModalOpen}
          selectedRecord={selectedRecord}
          setSelectedRecord={setSelectedRecord}
          closeRecord={closeRecord}
          executeDmSentWrite={executeDmSentWrite}
          isWritingDmId={isWritingDmId}
          triggerWhatsAppFlow={triggerWhatsAppFlow}
          metricsSummary={mobileMetricsSummary}
          analyticsMetrics={analyticsMetrics}
          pendingDms={metrics.pendingDms}
          pct={pct}
          goRecords={goRecords}
          data={data}
          filteredData={filteredData}
          visibleCount={visibleCount}
          setVisibleCount={setVisibleCount}
          search={search}
          setSearch={setSearch}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          formTypeFilter={formTypeFilter}
          setFormTypeFilter={setFormTypeFilter}
          dateFilter={dateFilter}
          setDateFilter={setDateFilter}
          selectedWard={selectedWard}
          setSelectedWard={setSelectedWard}
          selectedWorker={selectedWorker}
          setSelectedWorker={setSelectedWorker}
          rejectFilter={rejectFilter}
          setRejectFilter={setRejectFilter}
          wardSummaries={metrics.wardSummaries}
          uniqueTeamMembers={uniqueTeamMembers}
          resetFilters={resetFilters}
          showMobileFilters={showMobileFilters}
          setShowMobileFilters={setShowMobileFilters}
          showUserMenu={showUserMenu}
          setShowUserMenu={setShowUserMenu}
          setShowIdentityPicker={setShowIdentityPicker}
          performLogout={performLogout}
          recordSheetNode={
            <AnimatePresence>
              {selectedRecord && (
                <RecordSheet
                  item={selectedRecord}
                  onClose={closeRecord}
                  onMarkSent={executeDmSentWrite}
                  isWritingDmId={isWritingDmId}
                />
              )}
            </AnimatePresence>
          }
        />
      ) : (
        <DesktopShell
          activeTab={activeTab}
          onTabChange={handleTabChange}
          firstName={firstName}
          activeIdentity={activeIdentity}
          syncError={syncError}
          lastSuccessfulSyncTime={lastSuccessfulSyncTime}
          loading={loading}
          showSkeleton={showSkeleton}
          fetchData={fetchData}
          showUserMenu={showUserMenu}
          setShowUserMenu={setShowUserMenu}
          setShowIdentityPicker={setShowIdentityPicker}
          performLogout={performLogout}
          overviewMetrics={desktopOverviewMetrics}
          analyticsMetrics={analyticsMetrics}
          pct={pct}
          goRecords={goRecords}
          data={data}
          filteredData={filteredData}
          totalCount={metrics.total}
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
          uniqueTeamMembers={uniqueTeamMembers}
          sortField={sortField}
          sortOrder={sortOrder}
          onSort={handleSort}
          selectedRecord={selectedRecord}
          setSelectedRecord={setSelectedRecord}
          closeRecord={closeRecord}
          selectedRows={selectedRows}
          setSelectedRows={setSelectedRows}
          exportCSV={exportCSV}
          handleCopyNumbers={handleCopyNumbers}
          exportSelectedCSV={exportSelectedCSV}
          resetFilters={resetFilters}
          pendingDms={metrics.pendingDms}
          pendingWards={metrics.pendingWards}
          filteredPendingDms={filteredPendingDms}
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
          executeDmSentWrite={executeDmSentWrite}
          triggerWhatsAppFlow={triggerWhatsAppFlow}
          voterRollKismatpurNode={
            <VoterRollSection
              title="KISMATPUR VOTES"
              subtitle="Kismatpur Electoral Roll · Parts 97 to 122"
              dataUrl="/data/kismatpur-votes.json"
            />
          }
          voterRollDraft2026Node={
            <VoterRollSection
              title="DRAFT LIST 2026"
              subtitle="Draft Electoral Roll 2026 · Parts 97 to 122"
              dataUrl="/data/draft-list-2026.json"
            />
          }
          footerNode={<MeadowFooter onNavigate={handleTabChange} onOpenInfo={setInfoModal} />}
        />
      )}

      {/* Command Palette (Ctrl+K / Cmd+K) */}
      <AnimatePresence>
        {showCommandPalette && !isMobile && (
          <CommandPalette
            query={paletteQuery}
            setQuery={setPaletteQuery}
            data={data}
            onClose={() => setShowCommandPalette(false)}
            onNavigateTab={handleTabChange}
            onSelectRecord={setSelectedRecord}
          />
        )}
      </AnimatePresence>

      {/* Print-only Layout */}
      <div className="print-only">
        <div className="print-header">
          <div>
            <h1 className="print-title">Voter ID Team Portal - Records Directory</h1>
            <div className="print-filters">
              <b>Active Filters:</b> Ward: {selectedWard} | Member: {selectedWorker} | Form:{' '}
              {formTypeFilter} | Status: {statusFilter} | Date: {dateFilter}
              {statusFilter === 'Rejected' && rejectFilter !== 'All'
                ? ` | Reason: ${rejectFilter}`
                : ''}
              {search && ` | Search: "${search}"`}
            </div>
          </div>
          <div style={{ textAlign: 'right', fontSize: 11, color: '#4b5563' }}>
            Printed on:{' '}
            {new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', hour12: true })}
            <br />
            Total Matches: {filteredData.length}
          </div>
        </div>
        <table className="print-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Applicant Name</th>
              <th>Phone Number</th>
              <th>Ref ID</th>
              <th>Ward</th>
              <th>Form</th>
              <th>Status</th>
              <th>Member</th>
            </tr>
          </thead>
          <tbody>
            {[...filteredData]
              .sort((a, b) => a.name.localeCompare(b.name, 'en-IN'))
              .map((d, idx) => (
                <tr key={d.id}>
                  <td>{idx + 1}</td>
                  <td style={{ fontWeight: 'bold' }}>{d.name}</td>
                  <td style={{ fontFamily: 'monospace' }}>{d.phone}</td>
                  <td style={{ fontFamily: 'monospace' }}>{d.refId}</td>
                  <td>{d.locality}</td>
                  <td>{normalizeForm(d.type)}</td>
                  <td>{normalizeStatus(d.status)}</td>
                  <td>{d.worker}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}