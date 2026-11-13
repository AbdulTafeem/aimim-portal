// components/Dashboard.tsx
'use client';

import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  LogOut, LayoutDashboard, FileText, Search, RefreshCw,
  Phone, MessageCircle, Clock, ShieldCheck, UserX, Download, X,
  AlertTriangle, ChevronRight, Users, Layers, UserCheck, 
  ChevronDown, ArrowUpDown, Printer, SearchX, Bell, CheckCircle2, 
  Info, Loader2, Mail, Filter, RotateCcw, Copy
} from 'lucide-react';
import MeadowFooter from './MeadowFooter';
import VoterRollSection from './VoterRollSection';
import { GlassSurface } from './LiquidGlass';
import SwipeRow from './SwipeRow';
import RecordSheet from './RecordSheet';import { 
  RecordItem, cleanPhoneNumber, normalizeForm, normalizeStatus, parseDate,
  isApproved, isRejected, getWhatsAppMessageText, formatRef, toTitleCase,
  isYes, norm, INFO_CONTENT, springTransition, stagger
} from '../lib/utils';
import { useIsMobile, useModalLock } from '../lib/hooks';

const API_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyGPzFyBWn1YETl7m6OM0rMgCVpKcVtZQD-iUfAfeypL00kxF7L96vIq0mKuH9JHhlN_w/exec';
const TABS = ['Overview', 'Records', 'Pending DMs', 'Analytics'];
const DESKTOP_TABS = ['Overview', 'Records', 'Pending DMs', 'Analytics', 'KISMATPUR VOTES', 'DRAFT LIST 2026'];
type SortField = 'name' | 'refId' | 'locality' | 'type' | 'status' | 'appliedDate' | 'worker';

/* ==========================================================================
   EXTRACTED INLINE COMPONENTS (Prevents Unmounting/Remounting)
   ========================================================================== */

const StatusPill = React.memo(({ status }: { status: string }) => {
  if (isApproved(status)) return <span className="status status-ok"><ShieldCheck size={13} /> Approved</span>;
  if (isRejected(status)) return <span className="status status-bad"><UserX size={13} /> Rejected</span>;
  return <span className="status status-warn"><Clock size={13} /> Pending</span>;
});
StatusPill.displayName = 'StatusPill';

const DkStatusPill = React.memo(({ status }: { status: string }) => {
  if (isApproved(status)) return <span className="dk-status dk-status-ok"><ShieldCheck size={14} /> Approved</span>;
  if (isRejected(status)) return <span className="dk-status dk-status-bad"><UserX size={14} /> Rejected</span>;
  return <span className="dk-status dk-status-warn"><Clock size={14} /> Pending</span>;
});
DkStatusPill.displayName = 'DkStatusPill';

const getInitialAndColor = (name: string) => {
  const initial = name && name !== 'Unassigned' ? name.charAt(0).toUpperCase() : '?';
  const colors = ['#10B981', '#3B82F6', '#8B5CF6', '#EC4899', '#F43F5E', '#06B6D4'];
  const color = name === 'Unassigned' ? '#9CA3AF' : colors[name ? name.charCodeAt(0) % colors.length : 0];
  return { initial, color };
};

const Avatar = React.memo(({ name, size = 40 }: { name: string; size?: number }) => {
  const { initial, color } = getInitialAndColor(name);
  return (
    <div className="avatar" style={{ width: size, height: size, fontSize: size * 0.4, background: `linear-gradient(135deg, ${color}cc, ${color})` }}>
      {initial}
    </div>
  );
});
Avatar.displayName = 'Avatar';

const MemberBadge = React.memo(({ name }: { name: string }) => (
  <span className="member"><Avatar name={name} size={30} />{name}</span>
));
MemberBadge.displayName = 'MemberBadge';

const DkMemberBadge = React.memo(({ name }: { name: string }) => {
  const { initial, color } = getInitialAndColor(name);
  return (
    <span className="dk-member">
      <div className="dk-avatar" style={{ background: color }}>{initial}</div>
      {name}
    </span>
  );
});
DkMemberBadge.displayName = 'DkMemberBadge';

const AnimatedNumber = React.memo(({ value }: { value: number }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const prevValue = useRef(0);

  useEffect(() => {
    const start = prevValue.current; 
    const end = value;
    if (start === end) { setDisplayValue(end); return; }
    
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(end); prevValue.current = end; return;
    }

    const duration = 900; 
    let startTime: number; 
    let reqId: number;
    
    const updateNumber = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.floor(easeOut * (end - start) + start));
      if (progress < 1) reqId = requestAnimationFrame(updateNumber);
      else { setDisplayValue(end); prevValue.current = end; }
    };
    reqId = requestAnimationFrame(updateNumber);
    return () => cancelAnimationFrame(reqId);
  }, [value]);

  return <>{displayValue}</>;
});
AnimatedNumber.displayName = 'AnimatedNumber';

const Ring = React.memo(({ value, size = 120, stroke = 11 }: { value: number; size?: number; stroke?: number }) => {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const [shown, setShown] = useState(0);
  
  useEffect(() => { 
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(value); return;
    }
    const t = setTimeout(() => setShown(value), 250); 
    return () => clearTimeout(t); 
  }, [value]);
  
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle className="ring-track" cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} />
        <circle className="ring-fill" cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} strokeDasharray={c} strokeDashoffset={c * (1 - shown / 100)} />
      </svg>
      <span className="ring-label num" style={{ fontSize: size * 0.24 }}>{value}%</span>
    </div>
  );
});
Ring.displayName = 'Ring';

const DkRing = React.memo(({ value, size = 140, stroke = 12 }: { value: number; size?: number; stroke?: number }) => {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const [shown, setShown] = useState(0);
  
  useEffect(() => { 
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(value); return;
    }
    const t = setTimeout(() => setShown(value), 150); 
    return () => clearTimeout(t); 
  }, [value]);
  
  return (
    <div className="dk-ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle className="dk-ring-track" cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} />
        <circle className="dk-ring-fill" cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} strokeDasharray={c} strokeDashoffset={c * (1 - shown / 100)} />
      </svg>
      <span className="dk-ring-label">{value}%</span>
    </div>
  );
});
DkRing.displayName = 'DkRing';

type OverlayVariant = 'center' | 'sheet' | 'drawer';

const Overlay = ({ variant, onClose, label, z = 2000, children }: { variant: OverlayVariant; onClose: () => void; label: string; z?: number; children: React.ReactNode }) => {
  const initial = variant === 'sheet' ? { y: '100%' } : variant === 'drawer' ? { x: '112%' } : { opacity: 0, scale: 0.94, y: 18 };
  const animate = variant === 'sheet' ? { y: 0 } : variant === 'drawer' ? { x: 0 } : { opacity: 1, scale: 1, y: 0 };
  
  return (
    <div className={`overlay overlay-${variant}`} style={{ zIndex: z }} role="dialog" aria-modal="true" aria-label={label}>
      <motion.div className="overlay-back" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onPointerDown={onClose} />
      <motion.div className={`glass glass-strong panel panel-${variant}`} initial={initial} animate={animate} exit={initial} transition={springTransition}>
        {variant === 'sheet' && <div className="grabber" />}
        {children}
      </motion.div>
    </div>
  );
};

const DkSortTh = React.memo(({ field, currentSort, currentOrder, onSort, children, className = '' }: { field: SortField; currentSort: SortField; currentOrder: 'asc'|'desc'; onSort: (f: SortField) => void; children: React.ReactNode; className?: string }) => (
  <th className={`dk-sortable ${className}`} onClick={() => onSort(field)} aria-sort={currentSort === field ? (currentOrder === 'asc' ? 'ascending' : 'descending') : 'none'}>
    {children}
    <ArrowUpDown size={14} className={`dk-sort-icon ${currentSort === field ? 'is-active' : ''}`} />
  </th>
));
DkSortTh.displayName = 'DkSortTh';

const todayLabel = () => new Date().toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long', day: 'numeric', month: 'long' });
const isSameDay = (d1: Date | null, d2: Date) => !!d1 && d1.getDate() === d2.getDate() && d1.getMonth() === d2.getMonth() && d1.getFullYear() === d2.getFullYear();
const greetingFor = () => {
  const h = parseInt(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata', hour: 'numeric', hour12: false }), 10);
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
};

/* ==========================================================================
   MAIN DASHBOARD COMPONENT
   ========================================================================== */

export default function Dashboard({ sessionToken, onLogout }: { sessionToken: string; onLogout: () => void }) {
  const isMobile = useIsMobile();
  
  const [data, setData] = useState<RecordItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [lastSuccessfulSyncTime, setLastSuccessfulSyncTime] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('Overview');

  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedWard, setSelectedWard] = useState<string>('All');
  const [selectedWorker, setSelectedWorker] = useState<string>('All');
  const [formTypeFilter, setFormTypeFilter] = useState<string>('All');
  const [dateFilter, setDateFilter] = useState<string>('All');
  const [rejectFilter, setRejectFilter] = useState<string>('All');

  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<RecordItem | null>(null);
  const [msgTemplate, setMsgTemplate] = useState<string>('auto');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const [sortField, setSortField] = useState<SortField>('appliedDate');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const [visibleCount, setVisibleCount] = useState(50);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error'; item?: RecordItem } | null>(null);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [verifyingDmId, setVerifyingDmId] = useState<string | null>(null);
  const [pendingDmConfirm, setPendingDmConfirm] = useState<RecordItem | null>(null);
  const [activePendingDm, setActivePendingDm] = useState<RecordItem | null>(null);
  const [isWritingDmId, setIsWritingDmId] = useState<string | null>(null);
  const verifyTimersRef = useRef<Record<string, NodeJS.Timeout>>({});
  
  const [pendingSearch, setPendingSearch] = useState('');
  const [pendingWardFilter, setPendingWardFilter] = useState('All');
  
  const [showUserMenu, setShowUserMenu] = useState(false);
  const userBtnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [menuCoords, setMenuCoords] = useState<{ top: number, right: number } | null>(null);

  const [activeIdentity, setActiveIdentity] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      try { return localStorage.getItem('aimim_active_identity') || ''; } catch(e) {}
    }
    return '';
  });
  
  const [showIdentityPicker, setShowIdentityPicker] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      try { return !localStorage.getItem('aimim_active_identity'); } catch(e) {}
    }
    return true;
  });
  
  const [infoModal, setInfoModal] = useState<null | 'terms' | 'privacy' | 'support'>(null);
  const [showCommandPalette, setShowCommandPalette] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState('');
  const [isPrinting, setIsPrinting] = useState(false);
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());

  const prevDataRef = useRef<string | null>(null);
  const parsedRef = useRef<RecordItem[] | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const activePendingDmRef = useRef(activePendingDm);
  const selectedRecordRef = useRef(selectedRecord);
  const onLogoutRef = useRef(onLogout);

  useEffect(() => { activePendingDmRef.current = activePendingDm; }, [activePendingDm]);
  useEffect(() => { selectedRecordRef.current = selectedRecord; }, [selectedRecord]);
  useEffect(() => { onLogoutRef.current = onLogout; }, [onLogout]);

  const performLogout = useCallback(() => onLogoutRef.current(), []);

  // Keyboard Shortcuts (Desktop)
  useEffect(() => {
    if (isMobile) return;
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowCommandPalette(prev => !prev);
        setPaletteQuery('');
      } else if (e.key === '/' && !showCommandPalette && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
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

  useEffect(() => {
    const handleBeforePrint = () => setIsPrinting(true);
    const handleAfterPrint = () => setIsPrinting(false);
    window.addEventListener('beforeprint', handleBeforePrint);
    window.addEventListener('afterprint', handleAfterPrint);
    return () => {
      window.removeEventListener('beforeprint', handleBeforePrint);
      window.removeEventListener('afterprint', handleAfterPrint);
    };
  }, []);

  // Desktop User Menu Click Outside
  useEffect(() => {
    if (!showUserMenu || isMobile) return;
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
  }, [showUserMenu, isMobile]);

  // Use the extracted iOS-safe modal lock for all non-sheet modals
  const isModalOpen = showIdentityPicker || !!pendingDmConfirm || !!infoModal || showMobileFilters || showCommandPalette;
  useModalLock(isModalOpen);

  const handleSort = useCallback((field: SortField) => {
    setSortOrder(prevOrder => {
      if (sortField === field) return prevOrder === 'asc' ? 'desc' : 'asc';
      return 'asc';
    });
    setSortField(field);
  }, [sortField]);

  const triggerToast = useCallback((message: string, type: 'success' | 'error', item?: RecordItem) => {
    setToast({ message, type, item });
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => setToast(null), 4000);
  }, []);

  const handleSelectIdentity = useCallback((name: string) => {
    setActiveIdentity(name); 
    try { localStorage.setItem('aimim_active_identity', name); } catch(e) {}
    setShowIdentityPicker(false); 
    setShowUserMenu(false);
    triggerToast(`Logged in as ${name}`, 'success');
  }, [triggerToast]);

  const parseDataFromHeader = useCallback((rawData: any[]) => {
    if (!rawData || rawData.length === 0) return [];
    const headers: string[] = (rawData[0] || []).map((h: any) => String(h ?? '').trim());
    let idxDmSent = headers.findIndex(h => { const nh = norm(h); return nh === 'dmsent' || nh === 'dm' || nh === 'dmsentstatus' || nh === 'dmstatus'; });
    if (idxDmSent === -1 && headers.length > 10) idxDmSent = 10;
    
    const seenRefIds = new Set<string>();
    const seenNamePhones = new Set<string>();

    return rawData.slice(1).map((cols: any, idx: number) => {
      const rowIndex = idx + 2; 
      const rawRef = String(cols[0] || '').trim(); 
      const refId = rawRef || '—';
      const name = toTitleCase(String(cols[1] || '').trim()) || '—';
      const phone = String(cols[2] || '').trim() || '—';
      const { cleanPhone } = cleanPhoneNumber(phone);
      const namePhoneKey = `${name.toLowerCase()}|${cleanPhone}`;
      const wardRaw = String(cols[3] || '').trim();
      const dmColVal = idxDmSent !== -1 ? cols[idxDmSent] : cols[10];

      let isDuplicate = false;
      if (rawRef && rawRef !== '—') { 
        if (seenRefIds.has(rawRef)) isDuplicate = true; else seenRefIds.add(rawRef); 
      }
      if (name !== '—' && cleanPhone.length >= 10) {
        if (seenNamePhones.has(namePhoneKey)) isDuplicate = true; else seenNamePhones.add(namePhoneKey);
      }

      return {
        id: `ROW-${rowIndex}`, refId, name, phone, locality: wardRaw ? toTitleCase(wardRaw) : 'Unassigned',
        type: String(cols[4] || '').trim() || '—', notes: String(cols[5] || '').trim() || '—',
        status: String(cols[6] || 'Pending').trim(), appliedDate: String(cols[7] || '').trim() || '—',
        worker: toTitleCase(String(cols[8] || '').trim()) || 'Unassigned', workerPhone: String(cols[9] || '').trim() || '—',
        remarks: String(cols[11] || '').trim() || '—', rejectReason: String(cols[12] || '').trim() || '—',
        lastUpdated: cols[16] ? String(cols[16]).trim() : String(cols[7] || '—').trim(),
        dmSent: isYes(dmColVal), dmSentBy: cols[13] ? String(cols[13]).trim() : undefined, dmSentAt: cols[14] ? String(cols[14]).trim() : undefined,
        isDuplicate, doNotContact: isYes(cols[15]), rowIndex
      };
    });
  }, []);

  const fetchData = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    setSyncError(null);
    if (abortControllerRef.current) abortControllerRef.current.abort();
    abortControllerRef.current = new AbortController();

    try {
      const res = await fetch(`${API_SCRIPT_URL}?key=${encodeURIComponent(sessionToken)}`, { signal: abortControllerRef.current.signal });
      if (res.status === 401) { performLogout(); return null; }

      const jsonText = await res.text();
      if (jsonText === prevDataRef.current) {
        setLastSuccessfulSyncTime(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }));
        if (!silent) setLoading(false);
        return parsedRef.current;
      }

      const json = JSON.parse(jsonText);
      if (json.status === 'error' && json.message === 'Unauthorized') { performLogout(); return null; }

      if (Array.isArray(json)) {
        prevDataRef.current = jsonText;
        const parsed = parseDataFromHeader(json);
        parsedRef.current = parsed;
        setData(parsed);
        
        if (activePendingDmRef.current) {
          const fresh = parsed.find(p => p.id === activePendingDmRef.current!.id);
          if (fresh) setActivePendingDm(fresh);
        }
        if (selectedRecordRef.current) {
          const fresh = parsed.find(p => p.id === selectedRecordRef.current!.id);
          if (fresh) setSelectedRecord(fresh);
        }
        setLastSuccessfulSyncTime(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }));
        return parsed;
      } else {
        setSyncError("Couldn't sync. Retry");
      }
    } catch (err: any) {
      if (err.name !== 'AbortError') setSyncError("Couldn't sync. Retry");
    } finally {
      if (!silent) setLoading(false);
    }
    return null;
  }, [sessionToken, parseDataFromHeader, performLogout]);

  useEffect(() => {
    fetchData(false);
    const interval = setInterval(() => { if (!document.hidden) fetchData(true); }, 120000);
    const handleVis = () => { if (!document.hidden) fetchData(true); };
    document.addEventListener('visibilitychange', handleVis);
    
    return () => { 
      clearInterval(interval); 
      document.removeEventListener('visibilitychange', handleVis); 
      if (abortControllerRef.current) abortControllerRef.current.abort(); 
      Object.values(verifyTimersRef.current).forEach(clearTimeout);
    };
  }, [fetchData]);

  useEffect(() => {
    const timer = setTimeout(() => { setDebouncedSearch(search); setVisibleCount(50); }, 250);
    return () => clearTimeout(timer);
  }, [search]);

  const handleTabChange = useCallback((tabName: string) => {
    setActiveTab(tabName);
    setShowUserMenu(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (!isMobile && tabName === 'Pending DMs' && !activePendingDmRef.current) {
      const pendingDms = data.filter(d => !d.dmSent);
      if (pendingDms.length > 0) setActivePendingDm(pendingDms[0]);
    }
  }, [data, isMobile]);

  const goRecords = useCallback((status: string, ward: string = 'All', worker: string = 'All', reject: string = 'All') => {
    setStatusFilter(status); setSelectedWard(ward); setSelectedWorker(worker); setRejectFilter(reject); setFormTypeFilter('All'); setDateFilter('All'); setSearch(''); setVisibleCount(50);
    handleTabChange('Records');
  }, [handleTabChange]);

  const metrics = useMemo(() => {
    let approved = 0, rejected = 0, dmSent = 0, today = 0;
    const pendingDms: RecordItem[] = [];
    const istDate = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));

    const wardsMap: Record<string, { name: string; total: number; pending: number }> = {};
    const pendingWardsSet = new Set<string>();
    const memberStats: Record<string, { total: number; approved: number; rejected: number; pending: number; dmSent: number }> = {};
    const rejectStats: Record<string, number> = {};
    const aging = { '0-3': 0, '4-7': 0, '8+': 0, unknown: 0 };

    data.forEach(d => {
      const normStatus = normalizeStatus(d.status);
      const w = d.worker || 'Unassigned'; 
      if (!memberStats[w]) memberStats[w] = { total: 0, approved: 0, rejected: 0, pending: 0, dmSent: 0 };
      
      memberStats[w].total++;
      if (d.dmSent) memberStats[w].dmSent++;

      if (normStatus === 'Approved') {
        approved++; memberStats[w].approved++;
      } else if (normStatus === 'Rejected') {
        rejected++; memberStats[w].rejected++;
        const rr = d.rejectReason && d.rejectReason !== '—' ? toTitleCase(d.rejectReason.trim()) : 'Unspecified';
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

      if (d.dmSent) dmSent++; else {
        pendingDms.push(d);
        if (d.locality) pendingWardsSet.add(d.locality);
      }
      if (isSameDay(parseDate(d.appliedDate), istDate) || isSameDay(parseDate(d.lastUpdated), istDate)) today++;

      const l = d.locality || 'Unassigned';
      if (!wardsMap[l]) wardsMap[l] = { name: l, total: 0, pending: 0 };
      wardsMap[l].total++;
      if (normStatus === 'Pending') wardsMap[l].pending++;
    });

    const teamWorkload = Object.entries(memberStats).map(([m, stats]) => [m, stats.total] as [string, number]).sort((a, b) => b[1] - a[1]);
    const wardSummaries = Object.values(wardsMap).sort((a, b) => b.total - a.total);
    const maxWardTotal = Math.max(...wardSummaries.map(w => w.total), 1);
    const total = data.length;
    const pendingWards = Array.from(pendingWardsSet).sort();

    const recentRecords = [...data].sort((a, b) => {
      const da = parseDate(a.lastUpdated !== '—' ? a.lastUpdated : a.appliedDate)?.getTime() || 0;
      const db = parseDate(b.lastUpdated !== '—' ? b.lastUpdated : b.appliedDate)?.getTime() || 0;
      return db - da;
    }).slice(0, 6);
    const rejectBreakdown = Object.entries(rejectStats).sort((a, b) => b[1] - a[1]);
    const memberReport = Object.entries(memberStats).sort((a, b) => b[1].total - a[1].total);

    return { total, approved, rejected, dmSent, today, pendingDms, recentRecords, pending: total - approved - rejected, approvalRate: total > 0 ? Math.round((approved / total) * 100) : 0, teamWorkload, wardSummaries, maxWardTotal, pendingWards, aging, rejectBreakdown, memberReport };
  }, [data]);

  const pct = (n: number) => (metrics.total > 0 ? (n / metrics.total) * 100 : 0);
  const uniqueTeamMembers = useMemo(() => Array.from(new Set(['Shaik Rafeeq Sahab', 'Mohtashim Sahab', 'Tafeem', 'Fasi Hussain', ...metrics.teamWorkload.map(([m]) => m)])), [metrics.teamWorkload]);

  const filteredData = useMemo(() => {
    const q = debouncedSearch.toLowerCase().trim();
    const list = data.filter(item => {
      const matchesSearch = !q || (item.name.toLowerCase().includes(q) || item.refId.toLowerCase().includes(q) || item.phone.includes(q));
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
        matchesReject = item.rejectReason.toLowerCase().trim() === rejectFilter.toLowerCase().trim();
      }

      return matchesSearch && matchesStatus && matchesDate && matchesReject &&
        (selectedWard === 'All' || item.locality.toLowerCase() === selectedWard.toLowerCase()) &&
        (selectedWorker === 'All' || item.worker === selectedWorker) &&
        (formTypeFilter === 'All' || formTypeFilter === normForm);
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
  }, [data, debouncedSearch, statusFilter, selectedWard, selectedWorker, formTypeFilter, dateFilter, rejectFilter, sortField, sortOrder]);

  const filteredPendingDms = useMemo(() => {
    const q = pendingSearch.toLowerCase().trim();
    return metrics.pendingDms.filter(item => {
      const matchesSearch = !q || (item.name.toLowerCase().includes(q) || item.refId.toLowerCase().includes(q) || item.phone.includes(q));
      const matchesWard = pendingWardFilter === 'All' || item.locality === pendingWardFilter;
      return matchesSearch && matchesWard;
    });
  }, [metrics.pendingDms, pendingSearch, pendingWardFilter]);

  const executeDmSentWrite = useCallback(async (item: RecordItem, markState: boolean) => {
    if (isWritingDmId) return;
    const sentBy = activeIdentity || 'Unassigned';
    const originalItem = { ...item };
    
    setIsWritingDmId(item.id);
    
    // Optimistic UI Update
    setData(prev => prev.map(d => d.id === item.id ? { ...d, dmSent: markState, dmSentBy: markState ? sentBy : undefined, dmSentAt: markState ? 'Just now' : undefined } : d));
    if (selectedRecordRef.current?.id === item.id) {
      setSelectedRecord(prev => prev ? { ...prev, dmSent: markState, dmSentBy: markState ? sentBy : undefined, dmSentAt: markState ? 'Just now' : undefined } : prev);
    }
    if (activePendingDmRef.current?.id === item.id) {
      setActivePendingDm(prev => prev ? { ...prev, dmSent: markState, dmSentBy: markState ? sentBy : undefined, dmSentAt: markState ? 'Just now' : undefined } : prev);
    }
    setVerifyingDmId(null); 
    setPendingDmConfirm(null);

    try {
      const payload = { 
        key: sessionToken, 
        rowIndex: item.rowIndex, 
        nameCheck: item.name, 
        phoneCheck: item.phone, 
        action: markState ? 'MARK_SENT' : 'CLEAR_SENT', 
        sentBy: markState ? sentBy : '',
        dmSentValue: markState ? 'YES' : '' 
      };
      
      const res = await fetch(API_SCRIPT_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      
      const json = await res.json(); 
      if (json.status !== 'success') throw new Error(json.message || 'Update failed');

      triggerToast(markState ? `Marked as sent in Sheet` : 'DM status cleared', 'success');
      
      if (!isMobile && activeTab === 'Pending DMs' && markState) {
        const remaining = filteredPendingDms.filter(d => !d.dmSent && d.id !== item.id);
        setActivePendingDm(remaining.length > 0 ? remaining[0] : null);
      }

      // Memory-safe Verification Polling
      const verifyTimeouts = [2000, 5000, 10000];
      const pollVerification = async (attemptIndex: number) => {
        if (attemptIndex >= verifyTimeouts.length) {
          const finalCheck = await fetchData(true);
          const finalItem = finalCheck ? finalCheck.find(d => d.id === item.id) : null;
          if (finalItem && finalItem.dmSent !== markState) {
            setData(prev => prev.map(d => d.id === item.id ? finalItem : d));
            if (selectedRecordRef.current?.id === item.id) setSelectedRecord(finalItem);
            if (activePendingDmRef.current?.id === item.id) setActivePendingDm(finalItem);
            triggerToast("Sheet did not update, please retry.", 'error');
          }
          return;
        }

        verifyTimersRef.current[item.id] = setTimeout(async () => {
          const freshData = await fetchData(true);
          if (freshData) {
            const updatedItem = freshData.find(d => d.id === item.id);
            if (updatedItem && updatedItem.dmSent === markState) return;
          }
          pollVerification(attemptIndex + 1);
        }, verifyTimeouts[attemptIndex]);
      };

      pollVerification(0);

    } catch (err) {
      setData(prev => prev.map(d => d.id === item.id ? originalItem : d));
      if (selectedRecordRef.current?.id === item.id) setSelectedRecord(originalItem);
      if (activePendingDmRef.current?.id === item.id) setActivePendingDm(originalItem);
      triggerToast("Network error! Could not update Google Sheet. Please retry.", 'error');
    } finally {
      setIsWritingDmId(null);
    }
  }, [activeIdentity, sessionToken, triggerToast, activeTab, isMobile, isWritingDmId, fetchData, filteredPendingDms]);

  const triggerWhatsAppFlow = useCallback((item: RecordItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!activeIdentity) { setShowIdentityPicker(true); return; }
    if (item.doNotContact) { triggerToast('This person is marked Do Not Contact', 'error'); return; }
    const { cleanPhone, isValid } = cleanPhoneNumber(item.phone);
    if (!isValid) { triggerToast('Invalid phone number', 'error'); return; }

    const text = encodeURIComponent(getWhatsAppMessageText(item, msgTemplate));
    
    // Desktop confirmation flow (Mobile uses RecordSheet's internal verification prompt)
    if (!isMobile && !item.dmSent) {
      setPendingDmConfirm(item);
    }
    
    // Sync open to avoid Safari blocking
    window.open(`https://wa.me/91${cleanPhone}?text=${text}`, '_blank');
  }, [activeIdentity, msgTemplate, triggerToast, isMobile]);

  const exportCSV = useCallback(() => {
    const headers = ['Ref ID', 'Name', 'Phone', 'Ward', 'Form Type', 'Status', 'Applied Date', 'Assigned Member', 'Remarks', 'Rejection Reason'];
    const escapeCSV = (field: string) => `"${String(field || '').replace(/"/g, '""')}"`;
    const exportData = [...filteredData].sort((a, b) => a.name.localeCompare(b.name, 'en-IN'));
    const rows = exportData.map(d => [escapeCSV(d.refId), escapeCSV(d.name), escapeCSV(d.phone), escapeCSV(d.locality), escapeCSV(normalizeForm(d.type)), escapeCSV(normalizeStatus(d.status)), escapeCSV(d.appliedDate), escapeCSV(d.worker), escapeCSV(d.remarks), escapeCSV(d.rejectReason)]);
    const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a'); 
    link.href = URL.createObjectURL(blob); 
    link.download = `Voter_Directory_Export_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link); link.click(); document.body.removeChild(link);
  }, [filteredData]);

  const handleCopyNumbers = useCallback(() => {
    const nums = Array.from(selectedRows).map(id => data.find(d => d.id === id)).filter(Boolean).map(d => cleanPhoneNumber(d!.phone).cleanPhone).filter(p => p.length >= 10);
    if (nums.length > 0) { navigator.clipboard.writeText(nums.join(', ')); triggerToast(`Copied ${nums.length} numbers`, 'success'); }
  }, [selectedRows, data, triggerToast]);

  const exportSelectedCSV = useCallback(() => {
    const selectedData = data.filter(d => selectedRows.has(d.id));
    if (selectedData.length === 0) return;
    const headers = ['Ref ID', 'Name', 'Phone', 'Ward', 'Form Type', 'Status', 'Applied Date', 'Assigned Member', 'Remarks', 'Rejection Reason'];
    const escapeCSV = (field: string) => `"${String(field || '').replace(/"/g, '""')}"`;
    const rows = [...selectedData].sort((a, b) => a.name.localeCompare(b.name, 'en-IN')).map(d => [escapeCSV(d.refId), escapeCSV(d.name), escapeCSV(d.phone), escapeCSV(d.locality), escapeCSV(normalizeForm(d.type)), escapeCSV(normalizeStatus(d.status)), escapeCSV(d.appliedDate), escapeCSV(d.worker), escapeCSV(d.remarks), escapeCSV(d.rejectReason)]);
    const blob = new Blob(['\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = `Selected_Voters_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link); link.click(); document.body.removeChild(link);
  }, [selectedRows, data]);

  const resetFilters = useCallback(() => { 
    setStatusFilter('All'); setFormTypeFilter('All'); setSelectedWard('All'); setSelectedWorker('All'); setDateFilter('All'); setRejectFilter('All'); setSearch(''); setSelectedRows(new Set()); 
  }, []);

  const closeRecord = useCallback(() => { setSelectedRecord(null); setVerifyingDmId(null); }, []);  
  const firstName = activeIdentity ? activeIdentity.split(' ')[0] : 'Member';
  const showSkeleton = loading && data.length === 0;

  // -- Scroll Tracking & PTR for Mobile --
  const { scrollY } = useScroll();
  const headerOpacity = useTransform(scrollY, [0, 60], [0, 1]);
  const titleY = useTransform(scrollY, [0, 40], [0, -15]);
  const titleOpacity = useTransform(scrollY, [0, 40], [1, 0]);

  const [ptrActive, setPtrActive] = useState(false);
  useEffect(() => {
    if (!isMobile) return;
    let startY = 0;
    const onStart = (e: TouchEvent) => { 
      if (window.scrollY <= 0 && !isModalOpen && !selectedRecord) startY = e.touches[0].clientY; 
    };
    const onMove = (e: TouchEvent) => { 
      if (startY && window.scrollY <= 0 && e.touches[0].clientY - startY > 120) setPtrActive(true); 
    };
    const onEnd = () => { 
      if (ptrActive) { fetchData(); setPtrActive(false); } 
      startY = 0; 
    };
    document.addEventListener('touchstart', onStart, { passive: true });
    document.addEventListener('touchmove', onMove, { passive: true });
    document.addEventListener('touchend', onEnd);
    return () => { document.removeEventListener('touchstart', onStart); document.removeEventListener('touchmove', onMove); document.removeEventListener('touchend', onEnd); };
  }, [isMobile, ptrActive, fetchData, isModalOpen, selectedRecord]);

  /* ======================================================================
     DESKTOP COMPONENTS (.dk-root)
     ====================================================================== */

  const desktopOverview = (
    <div className="dk-overview">
      <div className="dk-page-header">
        <h1>{greetingFor()}, <span className="dk-shiny-name">{firstName}</span></h1>
        <p>{todayLabel()} · Voter ID Team Portal</p>
      </div>

      <div className="dk-grid">
        <div className="dk-col-12 dk-kpi-row">
          {[
            { label: 'Total Applications', value: metrics.total, color: 'var(--dk-ink)', icon: Layers },
            { label: 'Pending Review', value: metrics.pending, color: 'var(--dk-amber)', icon: Clock },
            { label: 'Approved', value: metrics.approved, color: 'var(--dk-emerald)', icon: ShieldCheck },
            { label: 'Rejected', value: metrics.rejected, color: 'var(--dk-red)', icon: UserX },
          ].map((k) => (
            <div key={k.label} className="dk-liquid dk-kpi-card" onClick={() => goRecords(k.label.split(' ')[0])}>
              <div className="dk-kpi-top">
                <span className="dk-eyebrow">{k.label}</span>
                <k.icon size={18} color={k.color} />
              </div>
              <div className="dk-kpi-value"><AnimatedNumber value={k.value} /></div>
            </div>
          ))}
        </div>

        <div className="dk-col-8 dk-liquid dk-card">
          <div className="dk-card-header">
            <h2>Approval progress</h2>
          </div>
          <div className="dk-approval-split">
            <div className="dk-ring-wrap">
              <DkRing value={metrics.approvalRate} size={150} stroke={14} />
            </div>
            <div className="dk-legend-stack">
              <div className="dk-legend-item">
                <span><span className="dk-dot" style={{background: 'var(--dk-emerald)'}}/> Approved</span>
                <b><AnimatedNumber value={metrics.approved} /></b>
              </div>
              <div className="dk-legend-item">
                <span><span className="dk-dot" style={{background: 'var(--dk-amber)'}}/> Pending</span>
                <b><AnimatedNumber value={metrics.pending} /></b>
              </div>
              <div className="dk-legend-item">
                <span><span className="dk-dot" style={{background: 'var(--dk-red)'}}/> Rejected</span>
                <b><AnimatedNumber value={metrics.rejected} /></b>
              </div>
              <div className="dk-stack-bar-wrap">
                <div className="dk-stack-bar">
                  <div style={{ width: `${pct(metrics.approved)}%`, background: 'var(--dk-emerald)' }} />
                  <div style={{ width: `${pct(metrics.pending)}%`, background: 'var(--dk-amber)' }} />
                  <div style={{ width: `${pct(metrics.rejected)}%`, background: 'var(--dk-red)' }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={`dk-col-4 dk-liquid dk-card ${metrics.pendingDms.length > 0 ? 'dk-alert-card' : ''}`}>
          <div className="dk-card-header">
            <span className="dk-eyebrow" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
               {metrics.pendingDms.length > 0 && <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--dk-red)' }}></span>}
               Action desk
            </span>
          </div>
          <div className="dk-action-center">
            <div className="dk-action-num" style={{ color: metrics.pendingDms.length > 0 ? 'var(--dk-red)' : 'var(--dk-emerald)' }}>
              <AnimatedNumber value={metrics.pendingDms.length} />
            </div>
            <p className="dk-action-sub">applicants pending status DM update</p>
            <button className="dk-btn dk-btn-primary dk-w-full" onClick={() => handleTabChange('Pending DMs')}>
              Review queue <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="dk-col-6 dk-liquid dk-card">
          <div className="dk-card-header">
            <h2>Ward overview</h2>
            <span className="dk-muted-text">Click to filter</span>
          </div>
          <div className="dk-list-bars">
            {metrics.wardSummaries.map(w => {
              const p = Math.round((w.total / (metrics.maxWardTotal || 1)) * 100);
              return (
                <div key={w.name} className="dk-bar-row" onClick={() => goRecords('All', w.name)}>
                  <div className="dk-bar-labels">
                    <span className="dk-bar-title">{w.name}</span>
                    <span className="dk-bar-val">{w.total} <span className="dk-muted-text">({w.pending} pending)</span></span>
                  </div>
                  <div className="dk-progress"><div className="dk-progress-fill" style={{ width: `${p}%` }} /></div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="dk-col-6 dk-liquid dk-card">
          <div className="dk-card-header">
            <h2>Recent activity</h2>
          </div>
          <div className="dk-recent-list">
            {metrics.recentRecords.length === 0 ? <p className="dk-muted-text">No recent activity.</p> : metrics.recentRecords.map(r => (
              <div key={r.id} className="dk-recent-item" onClick={() => { setSelectedRecord(r); handleTabChange('Records'); }}>
                <div className="dk-recent-info">
                  <b>{r.name}</b>
                  <span>{r.refId === '—' ? 'No ref yet' : formatRef(r.refId)} · {r.locality}</span>
                </div>
                <DkStatusPill status={r.status} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const desktopRecords = (
    <div className="dk-records">
      <div className="dk-page-header dk-flex-between">
        <div>
          <h1>Records</h1>
          <p>{filteredData.length} of {metrics.total} applications found</p>
        </div>
        <button className="dk-btn dk-btn-secondary" onClick={exportCSV}><Download size={18} /> Export CSV</button>
      </div>

      {selectedRows.size > 0 && !isMobile && (
        <div className="dk-liquid dk-toolbar" style={{ background: 'var(--dk-emerald-light)', border: '1px solid var(--dk-emerald)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontWeight: 600, color: 'var(--dk-emerald)' }}><CheckCircle2 size={20} /> {selectedRows.size} records selected</div>
          <div className="dk-btn-group">
            <button className="dk-btn dk-btn-primary" onClick={handleCopyNumbers}><Phone size={16} /> Copy Numbers</button>
            <button className="dk-btn dk-btn-secondary" onClick={exportSelectedCSV}><Download size={16} /> Export Selected</button>
            <button className="dk-btn dk-btn-secondary" onClick={() => setSelectedRows(new Set())}>Clear Selection</button>
          </div>
        </div>
      )}
      
      <div className="dk-liquid dk-toolbar">
        <div className="dk-search-box">
          <Search size={18} />          
          <input ref={searchInputRef} type="text" placeholder="Search by name, ID or phone... (Press /)" value={search} onChange={(e) => setSearch(e.target.value)} />
          {search && <button className="dk-clear-btn" onClick={() => setSearch('')}><X size={16}/></button>}
        </div>
        <div className="dk-filters" style={{ flex: '1 1 100%', display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <div className="dk-seg">
            {['All', 'Form 6', 'Form 8'].map(ft => <button key={ft} className={formTypeFilter === ft ? 'is-active' : ''} onClick={() => setFormTypeFilter(ft)}>{ft}</button>)}
          </div>
          <div className="dk-seg">
            {['All', 'Pending', 'Approved', 'Rejected', 'DM Sent', 'Not Sent'].map(st => <button key={st} className={statusFilter === st ? 'is-active' : ''} onClick={() => setStatusFilter(st)}>{st}</button>)}
          </div>
          
          <div className="dk-select-wrap" style={{ marginBottom: 0, minWidth: 140 }}>
            <select className="dk-select" style={{ height: 36, padding: '0 30px 0 12px' }} value={dateFilter} onChange={(e) => setDateFilter(e.target.value)}>
              <option value="All">All Dates</option>
              <option value="Today">Today</option>
              <option value="Last 7 Days">Last 7 Days</option>
              <option value="Last 30 Days">Last 30 Days</option>
            </select>
            <ChevronDown size={14} className="dk-select-icon" style={{ right: 10 }} />
          </div>

          <div className="dk-select-wrap" style={{ marginBottom: 0, minWidth: 140 }}>
            <select className="dk-select" style={{ height: 36, padding: '0 30px 0 12px' }} value={selectedWard} onChange={(e) => setSelectedWard(e.target.value)}>
              <option value="All">All Wards</option>
              {metrics.wardSummaries.map(w => <option key={w.name} value={w.name}>{w.name}</option>)}
            </select>
            <ChevronDown size={14} className="dk-select-icon" style={{ right: 10 }} />
          </div>

          <div className="dk-select-wrap" style={{ marginBottom: 0, minWidth: 140 }}>
            <select className="dk-select" style={{ height: 36, padding: '0 30px 0 12px' }} value={selectedWorker} onChange={(e) => setSelectedWorker(e.target.value)}>
              <option value="All">All Members</option>
              {uniqueTeamMembers.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
            <ChevronDown size={14} className="dk-select-icon" style={{ right: 10 }} />
          </div>

          {statusFilter === 'Rejected' && (
            <div className="dk-select-wrap" style={{ marginBottom: 0, minWidth: 140 }}>
              <select className="dk-select" style={{ height: 36, padding: '0 30px 0 12px' }} value={rejectFilter} onChange={(e) => setRejectFilter(e.target.value)}>
                <option value="All">All Reasons</option>
                {Array.from(new Set<string>(data.filter(d => normalizeStatus(d.status) === 'Rejected' && d.rejectReason !== '—').map(d => d.rejectReason.trim()))).sort().map((r: string) => (
                  <option key={r} value={r}>{r.length > 25 ? r.slice(0, 25) + '...' : r}</option>
                ))}              
              </select>
              <ChevronDown size={14} className="dk-select-icon" style={{ right: 10 }} />
            </div>
          )}

          {(selectedWard !== 'All' || selectedWorker !== 'All' || dateFilter !== 'All' || rejectFilter !== 'All' || statusFilter !== 'All' || formTypeFilter !== 'All') && (
            <button className="dk-btn dk-btn-ghost" onClick={resetFilters}>Clear all</button>
          )}
        </div>      
      </div>

      {filteredData.length === 0 && !loading ? (
        <div className="dk-empty-state">
          <div className="dk-empty-icon"><SearchX size={32} /></div>
          <h3>No records found</h3>
          <p>Adjust your search or clear filters to see more results.</p>
          <button className="dk-btn dk-btn-secondary" onClick={resetFilters}>Clear all filters</button>
        </div>
      ) : (
        <div className="dk-table-container">
          <table className="dk-table">
            <thead>
              <tr>
                <th style={{ width: 40, textAlign: 'center' }}><input type="checkbox" style={{ width: 16, height: 16, cursor: 'pointer' }} checked={filteredData.length > 0 && selectedRows.size === filteredData.length} onChange={(e) => setSelectedRows(e.target.checked ? new Set(filteredData.map(d => d.id)) : new Set())} /></th>
                <DkSortTh field="name" currentSort={sortField} currentOrder={sortOrder} onSort={handleSort}>Applicant</DkSortTh>
                <DkSortTh field="refId" currentSort={sortField} currentOrder={sortOrder} onSort={handleSort}>Ref ID & Date</DkSortTh>                
                <DkSortTh field="locality" currentSort={sortField} currentOrder={sortOrder} onSort={handleSort}>Ward</DkSortTh>
                <DkSortTh field="status" currentSort={sortField} currentOrder={sortOrder} onSort={handleSort}>Status</DkSortTh>
                <th>DM</th>
                <th>Phone</th>
                <DkSortTh field="worker" currentSort={sortField} currentOrder={sortOrder} onSort={handleSort}>Member</DkSortTh>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredData.slice(0, visibleCount).map((item) => (
                <tr key={item.id} className={selectedRecord?.id === item.id || selectedRows.has(item.id) ? 'is-selected' : ''} onClick={() => setSelectedRecord(item)}>
                  <td onClick={(e) => e.stopPropagation()} style={{ textAlign: 'center', borderRight: '1px solid var(--dk-border)' }}>
                    <input type="checkbox" style={{ width: 16, height: 16, cursor: 'pointer' }} checked={selectedRows.has(item.id)} onChange={(e) => { const newSet = new Set(selectedRows); if (e.target.checked) newSet.add(item.id); else newSet.delete(item.id); setSelectedRows(newSet); }} />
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
                  <td><DkStatusPill status={item.status} /></td>
                  <td>
                    {isWritingDmId === item.id ? <Loader2 size={16} className="animate-spin dk-muted-text" /> :
                     item.dmSent ? <span className="dk-dm-sent"><CheckCircle2 size={14}/> Sent</span> : <span className="dk-dm-unsent">Not sent</span>}
                  </td>
                  <td className="dk-mono">{item.phone !== '—' ? `•••• ••• ${item.phone.slice(-4)}` : '—'}</td>
                  <td><DkMemberBadge name={item.worker} /></td>
                  <td className="dk-cell-action"><ChevronRight size={18} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredData.length > visibleCount && (
            <div className="dk-load-more">
              <button className="dk-btn dk-btn-secondary" onClick={() => setVisibleCount(p => p + 50)}>Load more records</button>
            </div>
          )}
        </div>
      )}
    </div>
  );

  const desktopPending = (
    <div className="dk-pending">
      <div className="dk-page-header">
        <h1>Action desk</h1>
        <p>{metrics.pendingDms.length} applicants waiting for status updates</p>
      </div>

      {metrics.pendingDms.length === 0 && !loading ? (
         <div className="dk-empty-state dk-liquid">
            <div className="dk-empty-icon" style={{color: 'var(--dk-emerald)'}}><ShieldCheck size={36} /></div>
            <h3>Inbox zero</h3>
            <p>Every applicant is caught up with their status updates.</p>
         </div>
      ) : (
        <div className="dk-split-view dk-3-pane">
          <div className="dk-split-left dk-liquid dk-pane-filters">
            <div className="dk-split-header">
              <h3>Filters</h3>
            </div>
            <div className="dk-queue-list">
              <div className={`dk-queue-item ${pendingWardFilter === 'All' ? 'is-active' : ''}`} onClick={() => setPendingWardFilter('All')}>
                <div className="dk-queue-info"><b>All Wards</b></div>
                <span className="dk-badge dk-badge-warn">{metrics.pendingDms.length}</span>
              </div>
              {metrics.pendingWards.map(ward => {
                const count = metrics.pendingDms.filter(d => d.locality === ward).length;
                return (
                  <div key={ward} className={`dk-queue-item ${pendingWardFilter === ward ? 'is-active' : ''}`} onClick={() => setPendingWardFilter(ward)}>
                    <div className="dk-queue-info"><b>{ward}</b></div>
                    <span className="dk-badge dk-badge-warn">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="dk-split-left dk-liquid dk-pane-list">
            <div className="dk-split-header" style={{flexDirection: 'column', alignItems: 'stretch', gap: 12}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <h3>Queue</h3>                
                <span className="dk-badge dk-badge-warn">{filteredPendingDms.length} pending</span>
              </div>
              <div className="dk-search-box" style={{maxWidth: '100%'}}>
                <Search size={16} />
                <input type="text" placeholder="Search..." value={pendingSearch} onChange={(e) => setPendingSearch(e.target.value)} style={{height: 36, fontSize: 13}} />
                {pendingSearch && <button className="dk-clear-btn" onClick={() => setPendingSearch('')}><X size={14}/></button>}
              </div>
            </div>
            <div className="dk-queue-list">
              {filteredPendingDms.length === 0 ? (
                <div style={{padding: 24, textAlign: 'center', color: 'var(--dk-ink-muted)'}}>No matches found.</div>
              ) : (
                filteredPendingDms.map(item => (
                  <div key={item.id} className={`dk-queue-item ${activePendingDm?.id === item.id ? 'is-active' : ''}`} onClick={() => setActivePendingDm(item)}>
                    <div className="dk-queue-info">
                      <b>{item.name}</b>
                      <span>{item.locality}</span>
                    </div>
                    <DkStatusPill status={item.status} />
                  </div>
                ))
              )}
            </div>
          </div>
          
          <div className="dk-split-right dk-pane-preview">
            {activePendingDm ? (
              <div key={activePendingDm.id} className="dk-liquid dk-preview-card">
                <div className="dk-preview-header">
                  <h2>{activePendingDm.name}</h2>
                  <div className="dk-preview-meta">
                    <span className="dk-mono">Ref: {activePendingDm.refId}</span>
                    <span>Ward: {activePendingDm.locality}</span>
                    <DkStatusPill status={activePendingDm.status} />
                  </div>
                </div>
                
                <div className="dk-preview-body">
                  <label className="dk-label">Communication Template</label>
                  <div className="dk-select-wrap">
                    <select className="dk-select" value={msgTemplate} onChange={(e) => setMsgTemplate(e.target.value)}>
                      <option value="auto">Auto-Detect Status</option>
                      <option value="approved">Approval Announcement</option>
                      <option value="rejected">Correction Request</option>
                      <option value="pending">Review Underway Update</option>
                    </select>
                    <ChevronDown size={18} className="dk-select-icon"/>
                  </div>
                  
                  <div className="dk-msg-box">
                    <p>{getWhatsAppMessageText(activePendingDm, msgTemplate)}</p>
                  </div>

                  {activePendingDm.rejectReason !== '—' && isRejected(activePendingDm.status) && (
                    <div className="dk-alert-box">
                      <strong>Rejection Reason:</strong> {activePendingDm.rejectReason}
                    </div>
                  )}
                </div>
                
                <div className="dk-preview-actions">
                  {verifyingDmId === activePendingDm.id ? (
                    <div className="dk-verify-box">
                      <p>Did the message send successfully?</p>
                      <div className="dk-btn-group">
                        <button className="dk-btn dk-btn-primary" onClick={() => executeDmSentWrite(activePendingDm, true)} disabled={isWritingDmId === activePendingDm.id}>
                          {isWritingDmId === activePendingDm.id ? <Loader2 size={18} className="animate-spin"/> : 'Yes, mark sent'}
                        </button>
                        <button className="dk-btn dk-btn-secondary" onClick={() => setVerifyingDmId(null)} disabled={isWritingDmId === activePendingDm.id}>Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <button className="dk-btn dk-btn-primary dk-w-full" style={{height: 44, borderRadius: 10}} onClick={() => triggerWhatsAppFlow(activePendingDm)} disabled={activePendingDm.doNotContact || !cleanPhoneNumber(activePendingDm.phone).isValid}>
                        <MessageCircle size={20} /> Open in WhatsApp
                      </button>
                      <div className="dk-btn-group" style={{marginTop: 16}}>
                        <button className="dk-btn dk-btn-secondary dk-w-full" onClick={() => executeDmSentWrite(activePendingDm, true)} disabled={isWritingDmId === activePendingDm.id}>
                          {isWritingDmId === activePendingDm.id ? <Loader2 size={18} className="animate-spin"/> : 'Mark sent manually'}
                        </button>
                        <button className="dk-btn dk-btn-secondary dk-w-full" onClick={() => { setSelectedRecord(activePendingDm); handleTabChange('Records'); }}>
                          View full record
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ) : (
              <div className="dk-liquid dk-preview-empty">
                <Info size={32} />
                <p>Select an applicant from the queue to review and send their update.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );

  const desktopAnalytics = (
    <div className="dk-analytics">
      <div className="dk-page-header dk-flex-between">
        <div>
          <h1>Analytics</h1>
          <p>Team workload, rejections, and aging reports</p>
        </div>
        <button className="dk-btn dk-btn-secondary" onClick={() => window.print()}><Printer size={18} /> Print report</button>
      </div>

      <div className="dk-grid">
        <div className="dk-col-4 dk-liquid dk-card">
          <div className="dk-card-header">
            <h2>Pending aging</h2>
          </div>
          <div className="dk-list-bars">
            <div className="dk-bar-row" onClick={() => goRecords('Pending')}>
              <div className="dk-bar-labels"><span>0-3 days</span><span className="dk-bar-val">{metrics.aging['0-3']}</span></div>
              <div className="dk-progress"><div className="dk-progress-fill" style={{ width: `${pct(metrics.aging['0-3'])}%`, background: 'var(--dk-emerald)' }} /></div>
            </div>
            <div className="dk-bar-row" onClick={() => goRecords('Pending')}>
              <div className="dk-bar-labels"><span>4-7 days</span><span className="dk-bar-val">{metrics.aging['4-7']}</span></div>
              <div className="dk-progress"><div className="dk-progress-fill" style={{ width: `${pct(metrics.aging['4-7'])}%`, background: 'var(--dk-amber)' }} /></div>
            </div>
            <div className="dk-bar-row" onClick={() => goRecords('Pending')}>
              <div className="dk-bar-labels"><span style={{color: 'var(--dk-red)', fontWeight: 600}}>8+ days</span><span className="dk-bar-val" style={{color: 'var(--dk-red)'}}>{metrics.aging['8+']}</span></div>
              <div className="dk-progress"><div className="dk-progress-fill" style={{ width: `${pct(metrics.aging['8+'])}%`, background: 'var(--dk-red)' }} /></div>
            </div>
            {metrics.aging.unknown > 0 && (
              <div style={{ fontSize: 12, color: 'var(--dk-ink-muted)', marginTop: 8, paddingLeft: 4 }}>
                Unknown date: {metrics.aging.unknown}
              </div>
            )}
          </div>
        </div>
        <div className="dk-col-8 dk-liquid dk-card">
          <div className="dk-card-header">
            <h2>Rejection reasons</h2>
          </div>
          <div className="dk-list-bars" style={{ maxHeight: 220, overflowY: 'auto', paddingRight: 8 }}>
            {metrics.rejectBreakdown.length === 0 && <p className="dk-muted-text">No rejected applications found.</p>}
            {metrics.rejectBreakdown.map(([reason, count]) => (
              <div key={reason} className="dk-bar-row" onClick={() => goRecords('Rejected', 'All', 'All', reason)}>
                <div className="dk-bar-labels"><span className="dk-bar-title">{reason}</span><span className="dk-bar-val">{count}</span></div>
                <div className="dk-progress"><div className="dk-progress-fill" style={{ width: `${metrics.rejected > 0 ? (count / metrics.rejected) * 100 : 0}%`, background: 'var(--dk-red)' }} /></div>
              </div>
            ))}
          </div>
        </div>

        <div className="dk-col-12 dk-liquid dk-card">
          <div className="dk-card-header">
            <h2>Team performance report</h2>
          </div>
          <div style={{ overflowX: 'auto', margin: '-12px' }}>
            <table className="dk-table dk-static-head">
              <thead>                
                <tr>
                  <th style={{ background: 'transparent' }}>Member</th>
                  <th style={{ background: 'transparent', textAlign: 'center' }}>Total handled</th>
                  <th style={{ background: 'transparent', textAlign: 'center' }}>Approved</th>
                  <th style={{ background: 'transparent', textAlign: 'center' }}>Rejected</th>
                  <th style={{ background: 'transparent', textAlign: 'center' }}>Pending</th>
                  <th style={{ background: 'transparent', textAlign: 'center' }}>DMs Sent</th>
                </tr>
              </thead>
              <tbody>
                {metrics.memberReport.map(([member, stats]) => (
                  <tr key={member}>
                    <td><DkMemberBadge name={member} /></td>
                    <td onClick={() => goRecords('All', 'All', member)} className="dk-mono center" style={{ cursor: 'pointer', color: 'var(--dk-emerald)', textDecoration: 'underline' }}>{stats.total}</td>
                    <td onClick={() => goRecords('Approved', 'All', member)} className="dk-mono center" style={{ cursor: 'pointer' }}>{stats.approved}</td>
                    <td onClick={() => goRecords('Rejected', 'All', member)} className="dk-mono center" style={{ cursor: 'pointer' }}>{stats.rejected}</td>
                    <td onClick={() => goRecords('Pending', 'All', member)} className="dk-mono center" style={{ cursor: 'pointer' }}>{stats.pending}</td>
                    <td className="dk-mono center">{stats.dmSent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );

  const desktopDrawer = (
    <AnimatePresence>
      {selectedRecord && !isMobile && (
        <Overlay variant="drawer" z={2500} label="Record details" onClose={closeRecord}>
          <div className="dk-drawer-content">
            <div className="dk-drawer-header">
              <div>
                <DkStatusPill status={selectedRecord.status} />
                <h2>{selectedRecord.name}</h2>
                <span className="dk-mono">Ref: {selectedRecord.refId}</span>
              </div>
              <button className="dk-icon-btn" onClick={closeRecord}><X size={20}/></button>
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
                    <b>{selectedRecord.dmSentBy || '—'} · {selectedRecord.dmSentAt || ''}</b>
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

              <div className="dk-preview-body" style={{marginTop: 24}}>
                <label className="dk-label">Communication Template</label>
                <div className="dk-select-wrap">
                  <select className="dk-select" value={msgTemplate} onChange={(e) => setMsgTemplate(e.target.value)}>
                    <option value="auto">Auto-Detect Status</option>
                    <option value="approved">Approval Announcement</option>
                    <option value="rejected">Correction Request</option>
                    <option value="pending">Review Underway Update</option>
                  </select>
                  <ChevronDown size={18} className="dk-select-icon"/>
                </div>
                
                <div className="dk-msg-box">
                  <p>{getWhatsAppMessageText(selectedRecord, msgTemplate)}</p>
                </div>
              </div>
            </div>

            <div className="dk-drawer-actions">
              <button className="dk-btn dk-btn-secondary dk-w-full" style={{marginBottom: 16}} onClick={() => executeDmSentWrite(selectedRecord, !selectedRecord.dmSent)} disabled={isWritingDmId === selectedRecord.id}>
                {isWritingDmId === selectedRecord.id ? <Loader2 size={18} className="animate-spin"/> : selectedRecord.dmSent ? 'Undo DM Sent status' : 'Mark as sent manually'}
              </button>
              
              <div className="dk-btn-group">
                <button className="dk-btn dk-btn-primary dk-w-full" onClick={() => triggerWhatsAppFlow(selectedRecord)} disabled={selectedRecord.doNotContact || !cleanPhoneNumber(selectedRecord.phone).isValid}>
                  <MessageCircle size={18}/> WhatsApp
                </button>
                <a href={(!cleanPhoneNumber(selectedRecord.phone).isValid || selectedRecord.doNotContact) ? '#' : `tel:+91${cleanPhoneNumber(selectedRecord.phone).cleanPhone}`} className={`dk-btn dk-btn-secondary dk-w-full ${(!cleanPhoneNumber(selectedRecord.phone).isValid || selectedRecord.doNotContact) ? 'is-disabled' : ''}`}>
                  <Phone size={18}/> Call
                </a>
              </div>
            </div>
          </div>
        </Overlay>
      )}
    </AnimatePresence>
  );

const renderDesktopTab = () => {
    if (activeTab === 'KISMATPUR VOTES') {
      return (
        <VoterRollSection
          title="KISMATPUR VOTES"
          subtitle="Kismatpur Electoral Roll · Parts 97 to 122"
          dataUrl="/data/kismatpur-votes.json"
        />
      );
    }
    if (activeTab === 'DRAFT LIST 2026') {
      return (
        <VoterRollSection
          title="DRAFT LIST 2026"
          subtitle="Draft Electoral Roll 2026 · Parts 97 to 122"
          dataUrl="/data/draft-list-2026.json"
        />
      );
    }
    if (showSkeleton) {
      return (
        <div className="dk-grid">
          <div className="dk-col-12 dk-liquid dk-skeleton" style={{height: 120}} />
          <div className="dk-col-8 dk-liquid dk-skeleton" style={{height: 300}} />
          <div className="dk-col-4 dk-liquid dk-skeleton" style={{height: 300}} />
        </div>
      );
    }
    if (activeTab === 'Overview') return desktopOverview;
    if (activeTab === 'Records') return desktopRecords;
    if (activeTab === 'Pending DMs') return desktopPending;
    return desktopAnalytics;
  };
  /* ======================================================================
     RENDER
     ====================================================================== */

  return (
    <div className="app">
      <div className="ambient" aria-hidden="true">        
        {!isMobile && (
          <div style={{
            position: 'absolute', inset: 0, opacity: 0.04, pointerEvents: 'none',
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
          }} />
        )}
      </div>

      <div className="toast-wrap" style={isMobile ? { bottom: 'calc(104px + env(safe-area-inset-bottom, 0px))' } : { bottom: 32, top: 'auto' }}>
        <AnimatePresence>
          {toast && (
            <motion.div key="toast" className={`toast toast-${toast.type}`} initial={{ opacity: 0, y: isMobile ? 40 : 24, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: isMobile ? 20 : 16, scale: 0.9 }} transition={springTransition}>
              {toast.type === 'success' ? <ShieldCheck size={20} /> : <AlertTriangle size={20} />} {toast.message}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {showIdentityPicker && (
          <Overlay variant={isMobile ? 'sheet' : 'center'} z={9999} label="Choose identity" onClose={() => { if (activeIdentity) setShowIdentityPicker(false); }}>
            <h3 className="dialog-title">{activeIdentity ? 'Switch profile' : 'Welcome to Portal'}</h3>
            <p className="dialog-sub">Please select your identity to continue securely.</p>
            <div className="id-list">
              <div className="id-group">Site owners</div>
              {[{ name: 'Shaik Rafeeq Sahab', role: 'AIMIM' }, { name: 'Mohtashim Sahab', role: 'Owner' }, { name: 'Tafeem', role: 'Maintainer' }].map(owner => (
                <button key={owner.name} onClick={() => handleSelectIdentity(owner.name)} className={`btn id-btn${activeIdentity === owner.name ? ' is-active' : ''}`}>
                  <span>{owner.name}</span><span className="role-tag">{owner.role}</span>
                </button>
              ))}
              <div className="id-group" style={{ marginTop: 10 }}>Team</div>
              {uniqueTeamMembers.filter(m => !['Shaik Rafeeq Sahab', 'Mohtashim Sahab', 'Tafeem'].includes(m)).map(member => (
                <button key={member} onClick={() => handleSelectIdentity(member)} className={`btn id-btn btn-start${activeIdentity === member ? ' is-active' : ''}`}>{member}</button>
              ))}
            </div>
            {activeIdentity && <button onClick={() => setShowIdentityPicker(false)} className="btn btn-block" style={{ marginTop: 22 }}>Cancel</button>}
          </Overlay>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {pendingDmConfirm && !isMobile && (
          <Overlay variant="center" z={3000} label="Confirm sent" onClose={() => setPendingDmConfirm(null)}>
            <h3 className="dialog-title">Confirm sent</h3>
            <p className="dialog-sub">Did you successfully send the WhatsApp message to <strong style={{ color: 'var(--ink)' }}>{pendingDmConfirm.name}</strong>?</p>
            <div className="dialog-actions">
              <button onClick={() => setPendingDmConfirm(null)} className="dk-btn dk-btn-secondary" disabled={isWritingDmId === pendingDmConfirm.id}>Cancel</button>
              <button onClick={() => executeDmSentWrite(pendingDmConfirm, true)} className="dk-btn dk-btn-primary" disabled={isWritingDmId === pendingDmConfirm.id}>
                {isWritingDmId === pendingDmConfirm.id ? <Loader2 size={18} className="animate-spin"/> : 'Mark sent'}
              </button>
            </div>
          </Overlay>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {infoModal && !isMobile && (
          <Overlay variant="center" z={9000} label="Info Modal" onClose={() => setInfoModal(null)}>
            <div className="dk-modal-header dk-flex-between" style={{marginBottom: 20}}>
              <h2 style={{fontSize: 22}}>{INFO_CONTENT[infoModal].title}</h2>
              <button className="dk-icon-btn" onClick={() => setInfoModal(null)}><X size={20}/></button>
            </div>
            <div className="dk-modal-body" style={{maxHeight: '60vh', overflowY: 'auto'}}>
              {infoModal === 'support' && (
                <>
                  <p style={{marginBottom: 16}}>{INFO_CONTENT.support.intro}</p>
                  <div className="dk-info-box" style={{marginBottom: 24}}>
                    <p><strong>Name:</strong> {INFO_CONTENT.support.contact.name}</p>
                    <p><strong>Phone:</strong> {INFO_CONTENT.support.contact.phone}</p>
                    <p><strong>Email:</strong> {INFO_CONTENT.support.contact.email}</p>
                  </div>
                  <div className="dk-btn-group" style={{flexDirection: 'column', gap: 12}}>
                    <a href={`tel:+91${INFO_CONTENT.support.contact.phone}`} className="dk-btn dk-btn-secondary dk-w-full"><Phone size={18} /> Call {INFO_CONTENT.support.contact.name.split(' ')[0]}</a>
                    <a href={INFO_CONTENT.support.waLink} target="_blank" rel="noopener noreferrer" className="dk-btn dk-btn-primary dk-w-full"><MessageCircle size={18} /> WhatsApp</a>
                    <a href={`mailto:${INFO_CONTENT.support.contact.email}?subject=Team%20Portal%20Support`} className="dk-btn dk-btn-secondary dk-w-full"><Mail size={18} /> Email</a>
                  </div>
                  <p className="dk-muted-text" style={{marginTop: 16}}>{INFO_CONTENT.support.note}</p>
                </>
              )}
              {(infoModal === 'terms' || infoModal === 'privacy') && (
                <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
                  <p>{INFO_CONTENT[infoModal].intro}</p>
                  {INFO_CONTENT[infoModal].sections?.map((sec, idx) => (
                    <div key={idx}><h4>{sec.h}</h4><p>{sec.p}</p></div>
                  ))}
                  <p className="dk-muted-text">Last updated: {INFO_CONTENT[infoModal].lastUpdated}<br/><button className="dk-link-btn" onClick={() => setInfoModal('support')}>Need help? Contact support</button></p>
                </div>
              )}
            </div>
          </Overlay>
        )}
      </AnimatePresence>

      {/* ---------------- PHONE SHELL (UPGRADED LIQUID GLASS) ---------------- */}
      {isMobile ? (
        <>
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

          <GlassSurface as="header" variant="bar" className="m-header">
            <motion.div style={{ opacity: headerOpacity, position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(16px)' }} />
            <div className="m-header-in">
              <div className="brand">
                <div className="brand-mark"><img src="/images.jpg" alt="Logo" /></div>
                <div className="brand-text"><b>Bandlaguda Jagir</b><span>Under Shaik Rafeeq Sahab</span></div>
              </div>
              <div className="btns">
                <button className="icon-btn" onClick={() => fetchData()}><RefreshCw size={18} className={loading ? 'animate-spin' : ''} /></button>
                <button className="icon-btn" onClick={() => setShowUserMenu(true)}><UserCheck size={18} /></button>
              </div>
            </div>
          </GlassSurface>

          <main className="m-main">
            {ptrActive && <div style={{ position: 'absolute', top: 16, left: '50%', transform: 'translateX(-50%)', zIndex: 50 }}><GlassSurface variant="chip" className="lg-scrim" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: 8 }}><Loader2 size={16} className="animate-spin text-emerald-600" /> <span style={{ fontWeight: 800, fontSize: 13 }}>Syncing</span></GlassSurface></div>}

            <AnimatePresence mode="wait">
              {showSkeleton ? (
                <motion.div key="skeleton" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="m-stack"><div className="skeleton" style={{ minHeight: 220 }} /><div className="skeleton" /><div className="skeleton" /></motion.div>
              ) : activeTab === 'Overview' ? (
                <motion.div key="overview" initial={{ opacity: 0, y: 10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={springTransition} className="m-stack">
                  <motion.div style={{ y: titleY, opacity: titleOpacity }} className="m-greet">
                    <p className="eyebrow">{todayLabel()}</p>
                    <h1 className="m-title">{greetingFor()},<br/>{firstName}.</h1>
                  </motion.div>
                  
                  <GlassSurface variant="card" className="m-card reveal">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                       <p className="eyebrow text-emerald-600">Constituency total</p>
                       <Ring value={metrics.approvalRate} size={64} stroke={7} />
                    </div>
                    <h2 className="m-total"><AnimatedNumber value={metrics.total} /> <small>apps</small></h2>
                    <div className="meter-row" style={{ marginTop: '8px' }}><span>DMs sent</span><b>{metrics.dmSent} of {metrics.total}</b></div>
                    <div className="bar" style={{ background: 'rgba(15,23,42,0.1)' }}><div className="bar-fill" style={{ width: `${pct(metrics.dmSent)}%`, background: '#0f7a56' }} /></div>
                  </GlassSurface>
                  
                  <div className="m-tiles">
                    {[ { label: 'Approved', val: metrics.approved, col: '#10b981' }, { label: 'Pending', val: metrics.pending, col: '#f59e0b' }, { label: 'Rejected', val: metrics.rejected, col: '#ef4444' } ].map((k, i) => (
                      <GlassSurface key={k.label} variant="card" interactive className="m-tile reveal" style={stagger(1 + i)} onClick={() => goRecords(k.label)}>
                        <span className="label"><span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: k.col }} /> {k.label}</span>
                        <span className="value num">{k.val}</span>
                      </GlassSurface>
                    ))}
                  </div>

                  <div className="m-duo">
                    <GlassSurface variant="card" className="m-card reveal" style={stagger(4)}>
                      <p className="eyebrow">Added today</p>
                      <p className="big num">{metrics.today}</p>
                    </GlassSurface>
                    <GlassSurface variant="card" interactive className={`m-card reveal ${metrics.pendingDms.length !== 0 ? 'is-alert' : ''}`} style={stagger(5)} onClick={() => handleTabChange('Pending DMs')}>
                      <p className="eyebrow" style={{ color: metrics.pendingDms.length !== 0 ? 'var(--bad)' : 'var(--ink-3)' }}>Action req.</p>
                      <p className="big num">{metrics.pendingDms.length}</p>
                      <span className="link" style={{ color: '#0f7a56' }}>Review →</span>
                    </GlassSurface>
                  </div>
                </motion.div>
              ) : activeTab === 'Records' ? (
                <motion.div key="records" initial={{ opacity: 0, y: 10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={springTransition} className="m-stack">
                  <motion.div style={{ y: titleY, opacity: titleOpacity }} className="m-greet">
                     <h1 className="m-title">Records</h1>
                     <p className="m-sub">{filteredData.length} matches found</p>
                  </motion.div>
                  
                  <div style={{ position: 'sticky', top: '80px', zIndex: 40, background: 'var(--bg)', paddingBottom: '8px', paddingTop: '8px', marginTop: '-8px' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <GlassSurface variant="pill" className="m-search lg-scrim" style={{ flex: 1, display: 'flex', alignItems: 'center', padding: '12px 16px', margin: 0, gap: 12 }}>
                        <Search size={20} color="var(--ink-3)" />
                        <input type="search" style={{ border: 0, background: 'transparent', outline: 'none', width: '100%', fontWeight: 700, color: 'var(--ink)' }} placeholder="Search applicant..." value={search} onChange={e => setSearch(e.target.value)} />
                      </GlassSurface>
                      <GlassSurface as="button" variant="pill" className="icon-btn lg-scrim" style={{ width: 48, height: 48, flexShrink: 0, margin: 0, position: 'relative' }} onClick={() => setShowMobileFilters(true)}>
                        <Filter size={20} />
                        {(selectedWard !== 'All' || selectedWorker !== 'All' || dateFilter !== 'All' || formTypeFilter !== 'All' || rejectFilter !== 'All') && (
                          <span style={{ position: 'absolute', top: 10, right: 10, width: 10, height: 10, background: '#ef4444', borderRadius: '50%', border: '2px solid #fff' }} />
                        )}
                      </GlassSurface>
                    </div>
                    <div className="seg" style={{ marginTop: '12px', display: 'flex' }}>                    
                      {['All', 'Pending', 'Approved', 'Rejected', 'DM Sent', 'Not Sent'].map(st => (
                        <button key={st} aria-pressed={statusFilter === st} onClick={() => setStatusFilter(st)}>{st}</button>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    {filteredData.slice(0, visibleCount).map((item, i) => (                      
                      <motion.div key={item.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: Math.min(i * 0.04, 0.4), type: 'spring', stiffness: 400, damping: 30 }}>
                        <SwipeRow item={item} onSelect={setSelectedRecord} onWhatsApp={triggerWhatsAppFlow} onMarkSent={executeDmSentWrite}>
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
                      </motion.div>
                    ))}
                  </div>
                  {filteredData.length > visibleCount && (
                    <div className="load-more"><button className="btn btn-block" style={{ maxWidth: 340 }} onClick={() => setVisibleCount(prev => prev + 30)}>Load more</button></div>
                  )}
                </motion.div>
              ) : activeTab === 'Pending DMs' ? (
                <motion.div key="pending" initial={{ opacity: 0, y: 10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={springTransition} className="m-stack">
                  <GlassSurface variant="card" className="m-card reveal" style={{ flexDirection: 'row', alignItems: 'center', gap: 16, borderColor: 'rgba(239,68,68,0.4)', boxShadow: '0 4px 12px rgba(239,68,68,0.1)' }}>
                    <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(239,68,68,0.1)', display: 'grid', placeItems: 'center', color: '#ef4444' }}><Bell size={26} /></div>
                    <div><h2 style={{ fontSize: 24, fontWeight: 800 }}>Action desk</h2><span style={{ fontSize: 13, fontWeight: 800, color: '#ef4444' }}>{metrics.pendingDms.length} updates pending</span></div>
                  </GlassSurface>

                  {metrics.pendingDms.length === 0 && !loading ? (
                    <GlassSurface variant="card" className="m-card reveal" style={{ alignItems: 'center', textAlign: 'center', padding: '40px 20px', ...stagger(1) }}>
                      <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#fff', border: '1px solid #e5e7eb', display: 'grid', placeItems: 'center', color: '#10b981', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', marginBottom: 12 }}><ShieldCheck size={42} /></div>
                      <h3 style={{ fontSize: 24, fontWeight: 800 }}>Inbox zero</h3>
                      <p style={{ color: 'var(--ink-3)', maxWidth: 260 }}>Every applicant is caught up with their status updates.</p>
                    </GlassSurface>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      {metrics.pendingDms.slice(0, visibleCount).map((item, i) => (                        
                        <motion.div key={item.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: Math.min(i * 0.04, 0.4), type: 'spring', stiffness: 400, damping: 30 }}>
                          <SwipeRow item={item} onSelect={setSelectedRecord} onWhatsApp={triggerWhatsAppFlow} onMarkSent={executeDmSentWrite}>
                            <Avatar name={item.worker} size={46} />
                            <div className="body">
                              <h4>{item.name}</h4>
                              <small>{item.locality}</small>
                            </div>
                            <div className="end"><StatusPill status={item.status} /></div>
                          </SwipeRow>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div key="analytics" initial={{ opacity: 0, y: 10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={springTransition} className="m-stack">
                  <GlassSurface variant="card" className="m-card reveal">
                    <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 16 }}>Pending aging</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                      <div onClick={() => goRecords('Pending')}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, fontSize: 14 }}><b style={{ color: 'var(--ink)' }}>0-3 days</b><span style={{ fontWeight: 700, color: 'var(--ink-3)' }}>{metrics.aging['0-3']}</span></div>
                        <div className="bar"><div className="bar-fill" style={{ width: `${pct(metrics.aging['0-3'])}%`, background: '#10b981' }} /></div>
                      </div>
                      <div onClick={() => goRecords('Pending')}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, fontSize: 14 }}><b style={{ color: 'var(--ink)' }}>4-7 days</b><span style={{ fontWeight: 700, color: 'var(--ink-3)' }}>{metrics.aging['4-7']}</span></div>
                        <div className="bar"><div className="bar-fill" style={{ width: `${pct(metrics.aging['4-7'])}%`, background: '#f59e0b' }} /></div>
                      </div>
                      <div onClick={() => goRecords('Pending')}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, fontSize: 14 }}><b style={{ color: '#ef4444' }}>8+ days</b><span style={{ fontWeight: 700, color: '#ef4444' }}>{metrics.aging['8+']}</span></div>
                        <div className="bar"><div className="bar-fill" style={{ width: `${pct(metrics.aging['8+'])}%`, background: '#ef4444' }} /></div>
                      </div>
                      {metrics.aging.unknown > 0 && (
                        <div style={{ fontSize: 12, color: 'var(--ink-3)', fontWeight: 600, marginTop: 4 }}>
                          Unknown date: {metrics.aging.unknown}
                        </div>
                      )}
                    </div>
                  </GlassSurface>
                  
                  <GlassSurface variant="card" className="m-card reveal" style={stagger(1)}>
                    <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 16 }}>Rejection reasons</h2>
                    {metrics.rejectBreakdown.length === 0 && <p className="muted">No rejected applications found.</p>}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                      {metrics.rejectBreakdown.slice(0, 5).map(([reason, count]) => (
                        <div key={reason} onClick={() => goRecords('Rejected', 'All', 'All', reason)}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, fontSize: 14 }}><b style={{ color: 'var(--ink)', flex: 1, paddingRight: 10, lineHeight: 1.2 }}>{reason}</b><span style={{ fontWeight: 700, color: 'var(--ink-3)' }}>{count}</span></div>
                          <div className="bar"><div className="bar-fill" style={{ width: `${metrics.rejected > 0 ? (count / metrics.rejected) * 100 : 0}%`, background: '#ef4444' }} /></div>
                        </div>
                      ))}
                    </div>
                  </GlassSurface>

                  <GlassSurface variant="card" className="m-card reveal" style={stagger(2)}>
                    <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 16 }}>Team performance</h2>
                    {metrics.memberReport.length === 0 && <p className="muted">No assigned records yet.</p>}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                      {metrics.memberReport.map(([member, stats]) => (
                        <div key={member}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, fontWeight: 700, fontSize: 14 }}>
                            <MemberBadge name={member} />
                            <span style={{ color: 'var(--emerald)', textDecoration: 'underline' }} onClick={() => goRecords('All', 'All', member)}>{stats.total} total</span>
                          </div>
                          <div style={{ display: 'flex', gap: 6, fontSize: 12, fontWeight: 600, color: 'var(--ink-3)', marginTop: 4 }}>
                            <span style={{ background: '#e5e7eb', padding: '4px 8px', borderRadius: 6 }}>{stats.approved} App</span>
                            <span style={{ background: '#e5e7eb', padding: '4px 8px', borderRadius: 6 }}>{stats.rejected} Rej</span>
                            <span style={{ background: '#e5e7eb', padding: '4px 8px', borderRadius: 6 }}>{stats.pending} Pen</span>
                            <span style={{ background: '#e5e7eb', padding: '4px 8px', borderRadius: 6 }}>{stats.dmSent} DMs</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </GlassSurface>
                </motion.div>
              )}          
            </AnimatePresence>
          </main>

          <GlassSurface as="nav" variant="pill" className="dock" aria-label="Primary">
            {TABS.map(tab => (
              <button key={tab} className="dock-item" onClick={() => handleTabChange(tab)} aria-current={activeTab === tab ? 'page' : undefined}>
                {activeTab === tab && <motion.span layoutId="dock-pill" className="dock-pill" transition={springTransition} />}
                <span style={{ position: 'relative', zIndex: 10 }}>
                  {tab === 'Overview' ? <LayoutDashboard size={22} /> : tab === 'Records' ? <FileText size={22} /> : tab === 'Pending DMs' ? <Bell size={22} /> : <Layers size={22} />}
                  {tab === 'Pending DMs' && metrics.pendingDms.length !== 0 && <i style={{ position: 'absolute', top: -4, right: -4, width: 10, height: 10, background: '#ef4444', borderRadius: '50%', border: '2px solid #fff' }} />}
                </span>
                <span style={{ position: 'relative', zIndex: 10, marginTop: 2 }}>{tab === 'Pending DMs' ? 'DMs' : tab}</span>
              </button>
            ))}
          </GlassSurface>
          
          <AnimatePresence>
            {showMobileFilters && (
              <div className="overlay" style={{ zIndex: 9400, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }} role="dialog" aria-modal="true" aria-label="Filters">
                <motion.div className="overlay-back" style={{ background: 'rgba(15,23,42,0.4)', backdropFilter: 'blur(4px)' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowMobileFilters(false)} />
                <GlassSurface variant="sheet" className="panel-sheet" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={springTransition} drag="y" dragConstraints={{ top: 0 }} dragElastic={0.4} onDragEnd={(e, info) => { if (info.velocity.y > 200 || info.offset.y > 100) setShowMobileFilters(false); }}>
                  <div className="grabber" />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                    <h3 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>Filters</h3>
                    <button type="button" style={{ color: 'var(--emerald)', fontWeight: 700, background: 'none', border: 'none', fontSize: 14, cursor: 'pointer', padding: 0 }} onClick={() => { resetFilters(); setShowMobileFilters(false); }}>Clear all</button>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxHeight: '60dvh', overflowY: 'auto', paddingBottom: 16 }}>
                    <div>
                      <label className="label-sm">Form Type</label>
                      <div className="seg" style={{ display: 'flex', width: '100%' }}>
                        {['All', 'Form 6', 'Form 8'].map(ft => (
                          <button key={ft} type="button" style={{ flex: 1 }} aria-pressed={formTypeFilter === ft} onClick={() => setFormTypeFilter(ft)}>{ft}</button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="label-sm">Date Applied</label>
                      <div className="select">
                        <select className="lg-scrim" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)}>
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
                        <select className="lg-scrim" value={selectedWard} onChange={(e) => setSelectedWard(e.target.value)}>
                          <option value="All">All Wards</option>
                          {metrics.wardSummaries.map(w => <option key={w.name} value={w.name}>{w.name}</option>)}
                        </select>
                        <ChevronDown size={20} />
                      </div>
                    </div>

                    <div>
                      <label className="label-sm">Team Member</label>
                      <div className="select">
                        <select className="lg-scrim" value={selectedWorker} onChange={(e) => setSelectedWorker(e.target.value)}>
                          <option value="All">All Members</option>
                          {uniqueTeamMembers.map(m => <option key={m} value={m}>{m}</option>)}
                        </select>
                        <ChevronDown size={20} />
                      </div>
                    </div>

                    {statusFilter === 'Rejected' && (
                      <div>
                        <label className="label-sm">Reject Reason</label>
                        <div className="select">
                          <select className="lg-scrim" value={rejectFilter} onChange={(e) => setRejectFilter(e.target.value)}>
                            <option value="All">All Reasons</option>
                            {Array.from(new Set<string>(data.filter(d => normalizeStatus(d.status) === 'Rejected' && d.rejectReason !== '—').map(d => d.rejectReason.trim()))).sort().map((r: string) => (
                              <option key={r} value={r}>{r.length > 25 ? r.slice(0, 25) + '...' : r}</option>
                            ))}
                          </select>
                          <ChevronDown size={20} />
                        </div>
                      </div>
                    )}
                  </div>

                  <button type="button" onClick={() => setShowMobileFilters(false)} className="btn btn-primary btn-block" style={{ marginTop: 12 }}>
                    Show {filteredData.length} results
                  </button>
                </GlassSurface>
              </div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {showUserMenu && (
              <div className="overlay" style={{ zIndex: 9500, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                <motion.div className="overlay-back" style={{ background: 'rgba(15,23,42,0.4)', backdropFilter: 'blur(4px)' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowUserMenu(false)} />
                <GlassSurface variant="sheet" className="panel-sheet" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={springTransition}>
                  <div className="grabber" />
                  <h3 style={{ fontSize: 22, fontWeight: 800, textAlign: 'left', marginBottom: 20 }}>Profile Options</h3>
                  <button onClick={() => { setShowIdentityPicker(true); setShowUserMenu(false); }} className="btn btn-block btn-start" style={{ background: 'rgba(255,255,255,0.6)', borderColor: '#fff', marginBottom: 12 }}>
                    <Users size={18} /> Change Member
                  </button>
                  <button onClick={() => { performLogout(); setShowUserMenu(false); }} className="btn btn-block btn-start" style={{ background: 'rgba(239,68,68,0.1)', color: '#ef4444', borderColor: 'rgba(239,68,68,0.3)' }}>
                    <LogOut size={18} /> Log out
                  </button>
                </GlassSurface>
              </div>
            )}
          </AnimatePresence>
        </>      
      ) : (
        <div className="dk-root">
          <div className="dk-ambient-mesh" aria-hidden="true" />
          <style dangerouslySetInnerHTML={{ __html: `
            .dk-root {
              --dk-primary: #0B4733;
              --dk-emerald: #0f7a56;
              --dk-emerald-light: #e6f2ec;
              --dk-ink: #0b1f17;
              --dk-ink-muted: #4b5563;
              --dk-amber: #b45309;
              --dk-red: #b42318;
              --dk-border: rgba(15,23,42,0.10);
              --dk-border-hover: rgba(15,23,42,0.16);
              --dk-bg-main: #e9efec;
              
              font-family: var(--font-inter), -apple-system, "SF Pro Text", "Segoe UI", Roboto, sans-serif;
              color: var(--dk-ink);
              -webkit-font-smoothing: antialiased;
              -moz-osx-font-smoothing: grayscale;
              text-rendering: optimizeLegibility;
              font-feature-settings: "cv11", "ss01", "tnum";
              
              display: flex;
              flex-direction: column;
              min-height: 100vh;
              background: var(--dk-bg-main);
              position: relative;
              z-index: 1;
              isolation: isolate;
            }

            .dk-ambient-mesh {
              position: fixed;
              top: 0; right: 0; bottom: 0; left: 0;
              z-index: -1;
              pointer-events: none;
              background-color: #e9efec;
              background-image: 
                radial-gradient(circle at 15% 10%, rgba(15,122,86,0.18), transparent 40%),
                radial-gradient(circle at 85% 20%, rgba(20,148,160,0.14), transparent 40%),
                radial-gradient(circle at 50% 100%, rgba(11,71,51,0.10), transparent 50%);
            }

            .dk-root h1, .dk-root h2, .dk-root h3, .dk-root h4 { color: var(--dk-ink) !important; font-weight: 600 !important; margin: 0; letter-spacing: -0.01em; }
            .dk-root p, .dk-root li { color: #1f2937 !important; font-weight: 400; font-size: 14px; line-height: 1.5; margin: 0; }
            .dk-root button, .dk-root input, .dk-root select { font-family: inherit; }

            .dk-glass {
              background: rgba(255, 255, 255, 0.55);
              backdrop-filter: blur(24px) saturate(180%);
              -webkit-backdrop-filter: blur(24px) saturate(180%);
              border: 1px solid rgba(255, 255, 255, 0.7);
              box-shadow: 
                0 0 0 1px rgba(15, 23, 42, 0.07),
                inset 0 1px 0 rgba(255, 255, 255, 0.95),
                inset 0 -1px 0 rgba(255, 255, 255, 0.3),
                0 1px 2px rgba(0, 0, 0, 0.04),
                0 12px 32px rgba(15, 23, 42, 0.08);
              border-radius: 18px;
              position: relative;
              overflow: hidden;
            }
            .dk-glass::before {
              content: ""; position: absolute; inset: 0;
              background: linear-gradient(135deg, rgba(255,255,255,0.5) 0%, transparent 40%);
              pointer-events: none;
            }
            @supports not (backdrop-filter: blur(1px)) {
              .dk-glass { background: rgba(255,255,255,0.92); }
            }

.dk-root .dk-liquid { 
              position: relative; overflow: hidden; background: rgba(255,255,255,.78); 
              -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); 
              border: 0; border-radius: 18px; 
              box-shadow: inset 0 1px 1px rgba(255,255,255,.95), 0 1px 2px rgba(0,0,0,.04), 0 8px 24px rgba(15,23,42,.06), 0 0 0 1px rgba(15,23,42,.07); 
              transform: translateZ(0);
              transition: transform 220ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 220ms cubic-bezier(0.16, 1, 0.3, 1); 
            }            .dk-root .dk-liquid::before { content: ''; position: absolute; top: 0; right: 0; bottom: 0; left: 0; border-radius: inherit; padding: 1.4px; pointer-events: none; background: linear-gradient(180deg, rgba(255,255,255,.95) 0%, rgba(255,255,255,.35) 20%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%, rgba(255,255,255,.35) 80%, rgba(255,255,255,.95) 100%); -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude; }
            @supports not (backdrop-filter: blur(1px)) {
              .dk-root .dk-liquid { background: rgba(255,255,255,.92); }
            }
            
.dk-header.dk-liquid { 
                position: sticky; top: 0; z-index: 100;
                height: 72px; padding: 0 24px;
                display: flex; justify-content: space-between; gap: 12px; align-items: center;
                border-radius: 0; border: 0; border-bottom: 1px solid var(--dk-border);
                background: rgba(233, 239, 236, 0.92);
                box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);
                transform: translateZ(0);
            }            .dk-header.dk-liquid::before { display: none; }
            
            .dk-header-left { display: flex; align-items: center; gap: 24px; }
            .dk-brand { display: flex; align-items: center; gap: 12px; cursor: default; }
            .dk-brand img { width: 36px; height: 36px; border-radius: 8px; border: 1px solid var(--dk-border); }
            .dk-brand-text { display: flex; flex-direction: column; }
            .dk-brand-text h2 { font-size: 16px !important; font-weight: 600 !important; color: var(--dk-ink) !important; margin: 0; line-height: 1.2; }
            .dk-brand-text span { font-size: 12px !important; color: var(--dk-ink-muted) !important; line-height: 1.2; }

            .dk-header-center { position: static; transform: none; }
            .dk-nav-horiz { display: flex; gap: 8px; background: rgba(15,23,42,0.04); padding: 6px; border-radius: 14px; border: 1px solid var(--dk-border); }
            .dk-nav-btn { display: flex; align-items: center; gap: 8px; padding: 8px 16px; height: 36px; border-radius: 10px; border: 1px solid transparent; background: transparent; color: var(--dk-ink-muted); font-size: 14px; font-weight: 500; cursor: pointer; transition: all 0.2s; white-space: nowrap; }
            .dk-nav-btn:hover { color: var(--dk-ink); }
            .dk-nav-btn.is-active { background: #fff; color: var(--dk-emerald); border: 1px solid rgba(15,122,86,0.2); box-shadow: 0 1px 2px rgba(0,0,0,0.04); font-weight: 600; }
            .dk-nav-badge { background: var(--dk-red); color: #fff; font-size: 11px; height: 20px; min-width: 20px; padding: 0 6px; border-radius: 99px; display: inline-flex; align-items: center; justify-content: center; font-weight: 600; margin-left: 4px; }

            .dk-header-right { display: flex; align-items: center; gap: 16px; justify-content: flex-end; }
            .dk-sync-status { display: flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 500; color: var(--dk-ink-muted); padding: 0 16px; border-right: 1px solid var(--dk-border); }
            .dk-sync-dot { width: 8px; height: 8px; border-radius: 50%; }
            
            @media (max-width: 1180px) { 
              .dk-sync-status span { display: none; } 
              .dk-sync-status { padding: 0 12px; } 
            }

            .dk-user-card { display: flex; align-items: center; gap: 10px; padding: 4px 14px 4px 4px; background: #fff; border: 1px solid var(--dk-border); border-radius: 99px; cursor: pointer; transition: all 0.2s; box-shadow: 0 1px 2px rgba(0,0,0,0.02); }
            .dk-user-card:hover { border-color: var(--dk-border-hover); box-shadow: 0 2px 6px rgba(0,0,0,0.05); }
            .dk-user-info { display: flex; flex-direction: column; text-align: left; }
            .dk-user-info b { font-size: 13px !important; font-weight: 600 !important; color: var(--dk-ink) !important; line-height: 1.1; }
            .dk-user-info span { font-size: 11px !important; color: var(--dk-ink-muted) !important; }
            
            @media (hover: hover) {
              .dk-root .dk-liquid.dk-kpi-card:hover, .dk-root .dk-liquid.dk-recent-item:hover, .dk-root .dk-liquid.dk-queue-item:hover { 
                transform: translateY(-3px); 
                transition: transform 400ms cubic-bezier(.22,1,.36,1), box-shadow 400ms cubic-bezier(.22,1,.36,1);
                box-shadow: inset 0 1px 1px rgba(255,255,255,.9), 0 1px 2px rgba(0,0,0,.04), 0 12px 32px rgba(15,23,42,.08), 0 0 0 1px rgba(15,122,86,.45); 
              }
            }
            @media (prefers-reduced-motion: reduce) {
              .dk-root .dk-liquid.dk-kpi-card:hover, .dk-root .dk-liquid.dk-recent-item:hover, .dk-root .dk-liquid.dk-queue-item:hover { transform: none; box-shadow: inset 0 1px 1px rgba(255,255,255,.9), 0 1px 2px rgba(0,0,0,.04), 0 12px 32px rgba(15,23,42,.08), 0 0 0 1px rgba(15,122,86,.45); }
            }

            @keyframes shiny { from { background-position: -200% center; } to { background-position: 200% center; } }
            .dk-shiny-name { background-image: linear-gradient(to right, #0B4733 0%, #0f7a56 25%, #6fd4a8 50%, #0f7a56 75%, #0B4733 100%); background-size: 200% auto; -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; animation: shiny 6s linear infinite; }

            .dk-main-wrapper { 
              flex: 1; display: flex; flex-direction: column; min-width: 0; width: 100%; margin: 0;
            }
            
            .dk-icon-btn {
              width: 36px; height: 36px; border-radius: 10px; display: grid; place-items: center;
              background: #fff; border: 1px solid var(--dk-border); color: var(--dk-ink-muted);
              box-shadow: 0 1px 2px rgba(0,0,0,0.03), inset 0 1px 0 #fff; cursor: pointer; transition: all 0.2s;
            }
            .dk-icon-btn:hover { border-color: var(--dk-border-hover); color: var(--dk-ink); transform: translateY(-1px); box-shadow: 0 2px 6px rgba(0,0,0,0.06); }
            .dk-icon-btn:active { transform: scale(0.96); }

            .dk-content { padding: 32px 32px 48px; max-width: 1400px; margin: 0 auto; width: 100%; flex: 1; min-height: calc(100vh - 72px); }
            
            .dk-grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 24px; }
            .dk-col-12 { grid-column: span 12; }
            .dk-col-8 { grid-column: span 8; }
            .dk-col-6 { grid-column: span 6; }
            .dk-col-4 { grid-column: span 4; }

            .dk-page-header { margin-bottom: 32px; }
            .dk-page-header h1 { font-size: 28px !important; font-weight: 600 !important; color: var(--dk-ink) !important; margin-bottom: 6px; letter-spacing: -0.01em; }
            .dk-flex-between { display: flex; justify-content: space-between; align-items: flex-end; }
            .dk-eyebrow { font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: #4b5563 !important; }
            .dk-muted-text { color: #4b5563 !important; font-size: 13px !important; }
            .dk-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-variant-numeric: tabular-nums; }
            
            .dk-btn {
              display: inline-flex; align-items: center; justify-content: center; gap: 8px;
              height: 40px; padding: 0 16px; border-radius: 10px; font-size: 14px; font-weight: 500;
              cursor: pointer; transition: all 0.2s ease; border: 1px solid transparent;
            }
            .dk-btn:active:not(:disabled) { transform: scale(0.98); }
            .dk-btn:disabled, .dk-btn.is-disabled { opacity: 0.6; pointer-events: none; cursor: not-allowed; }
            
            .dk-btn-primary { background: var(--dk-primary); color: #fff !important; box-shadow: 0 2px 4px rgba(11,71,51,0.2), inset 0 1px 0 rgba(255,255,255,0.15); border-color: #072e21; font-weight: 600; }
            .dk-btn-primary:hover { background: #083828; }
            
            .dk-btn-secondary { background: #fff; color: var(--dk-ink) !important; border-color: var(--dk-border); box-shadow: 0 1px 2px rgba(0,0,0,0.04), inset 0 1px 0 #fff; }
            .dk-btn-secondary:hover { border-color: var(--dk-border-hover); background: #fafafa; }
            
            .dk-btn-ghost { background: transparent; color: var(--dk-ink-muted) !important; }
            .dk-btn-ghost:hover { background: rgba(0,0,0,0.04); color: var(--dk-ink) !important; }
            .dk-w-full { width: 100%; }
            .dk-btn-group { display: flex; gap: 12px; }

            .dk-card { padding: 24px; display: flex; flex-direction: column; }
            .dk-card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
            .dk-card-header h2 { font-size: 18px !important; font-weight: 600 !important; color: #0b1f17 !important; letter-spacing: -0.01em; }
            
            .dk-kpi-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
            .dk-kpi-card { padding: 24px; display: flex; flex-direction: column; gap: 16px; cursor: pointer; height: 100%; }
            .dk-kpi-top { display: flex; justify-content: space-between; align-items: center; }
            .dk-kpi-value { font-size: 36px; font-weight: 600; color: #0b1f17; letter-spacing: -0.02em; line-height: 1; font-variant-numeric: tabular-nums; }
            
            .dk-approval-split { display: flex; align-items: center; gap: 40px; flex: 1; }
            .dk-ring-wrap { flex-shrink: 0; }
            .dk-ring { position: relative; display: grid; place-items: center; }
            .dk-ring svg { transform: rotate(-90deg); overflow: visible; }
            .dk-ring-track { fill: none; stroke: rgba(15,23,42,0.06); }
            .dk-ring-fill { fill: none; stroke: var(--dk-emerald); stroke-linecap: round; transition: stroke-dashoffset 1.2s cubic-bezier(0.16, 1, 0.3, 1); }
            .dk-ring-label { position: absolute; font-size: 28px; font-weight: 600; color: var(--dk-ink); }
            
            .dk-legend-stack { flex: 1; display: flex; flex-direction: column; gap: 16px; }
            .dk-legend-item { display: flex; justify-content: space-between; align-items: center; font-size: 14px; font-weight: 500; color: #4b5563 !important; }
            .dk-legend-item b { font-size: 18px; color: var(--dk-ink); }
            .dk-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 8px; }
            
            .dk-stack-bar-wrap { margin-top: 8px; }
            .dk-stack-bar { display: flex; height: 8px; border-radius: 99px; overflow: hidden; gap: 2px; background: rgba(15,23,42,0.06); }
            .dk-stack-bar div { transition: width 0.8s ease; }

            .dk-alert-card { border-color: rgba(180,35,24,0.40) !important; box-shadow: 0 4px 16px rgba(180,35,24,0.08), inset 0 1px 0 rgba(255,255,255,0.95) !important; }
            .dk-action-center { display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; flex: 1; gap: 16px; }
            .dk-action-num { font-size: 44px; font-weight: 600; line-height: 1; }
            .dk-action-sub { font-size: 14px; color: var(--dk-ink-muted); margin-bottom: 8px; }

            .dk-list-bars { display: flex; flex-direction: column; gap: 16px; }
            .dk-bar-row { cursor: pointer; padding: 8px; border-radius: 12px; transition: background 0.2s; margin: -8px; }
            .dk-bar-row:hover { background: rgba(0,0,0,0.03); }
            .dk-bar-labels { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; font-size: 14px; font-weight: 500; }
            .dk-bar-title { color: var(--dk-ink); }
            .dk-bar-val { color: var(--dk-ink); font-weight: 600; }
            .dk-progress { height: 6px; border-radius: 99px; background: rgba(15,23,42,0.06); overflow: hidden; }
            .dk-progress-fill { height: 100%; background: var(--dk-emerald); transition: width 0.8s ease; border-radius: 99px; }

            .dk-recent-list { display: flex; flex-direction: column; gap: 12px; }
            .dk-recent-item { display: flex; justify-content: space-between; align-items: center; padding: 12px; cursor: pointer; }
            .dk-recent-info { display: flex; flex-direction: column; gap: 4px; }
            .dk-recent-info b { font-size: 14px; }
            .dk-recent-info span { font-size: 12px; color: #4b5563 !important; }

            .dk-toolbar { padding: 16px 24px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; gap: 16px; flex-wrap: wrap; }
            .dk-search-box { position: relative; flex: 1; max-width: 360px; display: flex; align-items: center; }
            .dk-search-box svg { position: absolute; left: 12px; color: var(--dk-ink-muted); pointer-events: none; }
            .dk-search-box input { width: 100%; height: 40px; padding: 0 36px; border-radius: 10px; border: 1px solid var(--dk-border); background: #fff; font-size: 14px; outline: none; transition: 0.2s; box-shadow: inset 0 1px 2px rgba(0,0,0,0.02); }
            .dk-search-box input:focus { border-color: var(--dk-emerald); box-shadow: 0 0 0 2px rgba(15,122,86,0.2); }
            .dk-clear-btn { position: absolute; right: 8px; background: none; border: 0; color: var(--dk-ink-muted); cursor: pointer; display: grid; place-items: center; padding: 4px; }
            .dk-filters { display: flex; gap: 16px; align-items: center; }
            .dk-seg { display: flex; background: rgba(15,23,42,0.04); padding: 4px; border-radius: 10px; border: 1px solid var(--dk-border); }
            .dk-seg button { border: 0; background: transparent; padding: 6px 12px; border-radius: 6px; font-size: 13px; font-weight: 500; color: var(--dk-ink-muted); cursor: pointer; transition: 0.2s; }
            .dk-seg button.is-active { background: #fff; color: var(--dk-ink); box-shadow: 0 1px 3px rgba(0,0,0,0.08); font-weight: 600; border: 1px solid var(--dk-border); }

            .dk-table-container { 
              overflow: clip; 
              padding: 0; min-height: 300px;
              background: rgba(255,255,255,0.72);
              border: 1px solid var(--dk-border);
              border-radius: 18px;
              box-shadow: 0 1px 2px rgba(0,0,0,0.04), 0 12px 32px rgba(15,23,42,0.06);
            }
            .dk-table { width: 100%; border-collapse: separate; border-spacing: 0; min-width: 0; }
            .dk-table th { 
              position: sticky; top: 72px; z-index: 10; background: #f6f8f7; padding: 14px 20px; text-align: left;
              font-size: 12px; font-weight: 600; color: var(--dk-ink-muted); text-transform: uppercase; letter-spacing: 0.05em;
              border-bottom: 1px solid var(--dk-border);
            }
            .dk-table td { padding: 14px 20px; font-size: 13px; font-weight: 500; color: #1f2937 !important; border-bottom: 1px solid rgba(15,23,42,0.06); vertical-align: middle; }
            .dk-table tr { transition: background 0.15s; cursor: pointer; }
            .dk-table tr:hover td { background: rgba(0,0,0,0.02); }
            .dk-table tr.is-selected td { background: var(--dk-emerald-light); }
            .dk-table tr:last-child td { border-bottom: 0; }
            .dk-static-head th { position: static; }
            
            .dk-sticky-col { position: static; background: transparent; border-right: 0; z-index: auto; font-weight: 600 !important; color: #1f2937 !important; }            
            .dk-table th.dk-sticky-col { z-index: 10; }
            .dk-table tr:hover .dk-sticky-col { background: transparent; }
            .dk-table tr.is-selected .dk-sticky-col { background: transparent; }
            
            .dk-sortable { cursor: pointer; user-select: none; }
            .dk-sortable:hover { color: var(--dk-ink); }
            .dk-sort-icon { display: inline-block; vertical-align: middle; margin-left: 4px; opacity: 0.3; transition: 0.2s; }
            .dk-sort-icon.is-active { opacity: 1; color: var(--dk-emerald); }
            
            .dk-cell-name { display: flex; align-items: center; gap: 8px; }
            .dk-badge { padding: 2px 6px; border-radius: 4px; font-size: 10px; font-weight: 600; text-transform: uppercase; }
            .dk-badge-warn { background: rgba(180,83,9,0.1); color: var(--dk-amber); border: 1px solid rgba(180,83,9,0.2); }
            .dk-badge-bad { background: rgba(180,35,24,0.1); color: var(--dk-red); border: 1px solid rgba(180,35,24,0.2); }
            
            .dk-cell-stack { display: flex; flex-direction: column; gap: 2px; }
            
            .dk-status { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 99px; font-size: 12px; font-weight: 600; }
            .dk-status-ok { background: rgba(15,122,86,0.1); color: var(--dk-emerald); border: 1px solid rgba(15,122,86,0.2); }
            .dk-status-warn { background: rgba(180,83,9,0.1); color: var(--dk-amber); border: 1px solid rgba(180,83,9,0.2); }
            .dk-status-bad { background: rgba(180,35,24,0.1); color: var(--dk-red); border: 1px solid rgba(180,35,24,0.2); }
            
            .dk-dm-sent { display: inline-flex; align-items: center; gap: 4px; color: var(--dk-emerald); font-weight: 600; }
            .dk-dm-unsent { color: var(--dk-ink-muted); }
            
            .dk-member { display: inline-flex; align-items: center; gap: 8px; }
            .dk-avatar { width: 24px; height: 24px; border-radius: 50%; display: grid; place-items: center; font-size: 10px; font-weight: 600; color: #fff; flex-shrink: 0; }
            .dk-cell-action { color: var(--dk-ink-muted); text-align: right; }

            .dk-load-more { padding: 24px; text-align: center; border-top: 1px solid rgba(15,23,42,0.06); background: rgba(255,255,255,0.2); border-radius: 0 0 18px 18px; }
            .dk-empty-state { padding: 64px 24px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 16px; }
            .dk-empty-icon { width: 64px; height: 64px; border-radius: 50%; background: #fff; border: 1px solid var(--dk-border); display: grid; place-items: center; color: var(--dk-ink-muted); box-shadow: 0 4px 12px rgba(0,0,0,0.05); }

            .dk-split-view { display: flex; gap: 24px; height: calc(100vh - 230px); min-height: 500px; }
            .dk-split-left { width: 340px; display: flex; flex-direction: column; overflow: hidden; flex-shrink: 0; }
            .dk-split-header { padding: 20px; border-bottom: 1px solid var(--dk-border); display: flex; justifyContent: space-between; alignItems: center; background: rgba(255,255,255,0.4); }
            .dk-queue-list { overflow-y: auto; flex: 1; }
            .dk-queue-item { padding: 16px 20px; border-bottom: 1px solid rgba(15,23,42,0.06); cursor: pointer; display: flex; justifyContent: space-between; alignItems: center; transition: background 0.2s; }
            .dk-queue-item.is-active { background: var(--dk-emerald-light); border-left: 3px solid var(--dk-emerald); padding-left: 17px; }
            .dk-queue-info { display: flex; flex-direction: column; gap: 4px; }
            .dk-queue-info b { font-size: 14px; }
            .dk-queue-info span { font-size: 12px; color: var(--dk-ink-muted); }
            
            .dk-split-right { flex: 1; display: flex; flex-direction: column; position: relative; }
            .dk-preview-card { flex: 1; display: flex; flex-direction: column; padding: 32px; }
            .dk-preview-empty { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; color: var(--dk-ink-muted); text-align: center; }
            .dk-preview-header { margin-bottom: 32px; border-bottom: 1px solid var(--dk-border); padding-bottom: 24px; }
            .dk-preview-header h2 { font-size: 24px; margin-bottom: 12px; }
            .dk-preview-meta { display: flex; gap: 16px; alignItems: center; font-size: 14px; color: var(--dk-ink-muted); }
            
            .dk-label { display: block; font-size: 13px; font-weight: 600; color: var(--dk-ink); margin-bottom: 8px; }
            .dk-select-wrap { position: relative; margin-bottom: 24px; }
            .dk-select { width: 100%; height: 44px; padding: 0 40px 0 16px; border-radius: 10px; border: 1px solid var(--dk-border); background: #fff; font-size: 14px; outline: none; appearance: none; box-shadow: 0 1px 2px rgba(0,0,0,0.02); cursor: pointer; }
            .dk-select:focus { border-color: var(--dk-emerald); }
            .dk-select-icon { position: absolute; right: 14px; top: 50%; transform: translateY(-50%); color: var(--dk-ink-muted); pointer-events: none; }
            
            .dk-msg-box { background: rgba(255,255,255,0.5); border: 1px solid var(--dk-border); border-radius: 12px; padding: 20px; margin-bottom: 24px; }
            .dk-msg-box p { white-space: pre-line; color: var(--dk-ink); font-size: 15px; }
            
            .dk-alert-box { background: rgba(180,35,24,0.05); border: 1px solid rgba(180,35,24,0.2); padding: 16px; border-radius: 12px; color: var(--dk-red); font-size: 14px; margin-bottom: 24px; }
            .dk-preview-actions { margin-top: auto; padding-top: 24px; border-top: 1px solid var(--dk-border); }
            .dk-verify-box { background: #fff; border: 1px solid var(--dk-border); padding: 24px; border-radius: 12px; text-align: center; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
            .dk-verify-box p { font-weight: 600; margin-bottom: 16px; color: var(--dk-ink); }

            .dk-pane-filters { display: none; }
            @media (min-width: 1280px) {
              .dk-3-pane .dk-pane-filters { display: flex; width: 240px; }
              .dk-3-pane .dk-pane-list { width: 340px; }
            }

            .panel-drawer { 
              width: min(480px, 100%); 
              max-width: 100%;
              border-radius: 34px 0 0 34px; 
              padding: 0; 
              display: flex; 
              flex-direction: column; 
              overflow: hidden; 
              background: #fff;
              position: fixed;
              top: 0;
              bottom: 0;
              right: 0;
            }
            .overlay-drawer .dk-drawer-content { display: flex; flex-direction: column; height: 100%; overflow: hidden; }
            .dk-drawer-header { display: flex; justifyContent: space-between; alignItems: flex-start; padding: 34px 30px 24px; flex-shrink: 0; }
            .dk-drawer-header h2 { font-size: 24px; margin: 12px 0 4px; }
            .dk-drawer-body { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 0 30px 24px; }
            .dk-info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
            .dk-info-box { background: #fafafa; border: 1px solid var(--dk-border); padding: 16px; border-radius: 12px; }
            .dk-info-box small { display: block; font-size: 11px; font-weight: 600; text-transform: uppercase; color: var(--dk-ink-muted); margin-bottom: 4px; letter-spacing: 0.05em; }
            .dk-info-box b { font-size: 14px; font-weight: 500; word-break: break-word; }
            .dk-wide { grid-column: span 2; }
            .dk-box-red { background: rgba(180,35,24,0.05); border-color: rgba(180,35,24,0.2); }
            .dk-drawer-actions { padding: 16px 24px; border-top: 1px solid var(--dk-border); background: #fff; flex-shrink: 0; }

            .dk-modal-backdrop { position: fixed; inset: 0; background: rgba(15,23,42,0.4); backdrop-filter: blur(4px); z-index: 10000; display: flex; alignItems: center; justifyContent: center; padding: 24px; }
            .dk-modal { background: #fff; width: 100%; max-width: 520px; border-radius: 20px; padding: 32px; box-shadow: 0 24px 48px rgba(0,0,0,0.2); border: 1px solid var(--dk-border); display: flex; flex-direction: column; }
            .dk-link-btn { background: none; border: none; padding: 0; color: var(--dk-primary); font-weight: 600; text-decoration: underline; cursor: pointer; }
            .dk-link-btn:hover { color: var(--dk-ink); }

            :focus-visible { outline: 2px solid var(--dk-emerald); outline-offset: 2px; border-radius: 4px; }
          `}} />          
          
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
                  {DESKTOP_TABS.map(tab => {
                    let Ico = LayoutDashboard;
                    if (tab === 'Records' || tab === 'KISMATPUR VOTES' || tab === 'DRAFT LIST 2026') Ico = FileText;
                    if (tab === 'Pending DMs') Ico = Bell;
                    if (tab === 'Analytics') Ico = Layers;
                    return (
                      <button key={tab} className={`dk-nav-btn ${activeTab === tab ? 'is-active' : ''}`} onClick={() => handleTabChange(tab)} aria-current={activeTab === tab ? 'page' : undefined}>
                        <Ico size={16} />
                        <span>{tab}</span>
                        {tab === 'Pending DMs' && metrics.pendingDms.length > 0 && <span className="dk-nav-badge">{metrics.pendingDms.length}</span>}
                      </button>
                    );
                  })}
                </nav>              </div>

              <div className="dk-header-right">
                <div className="dk-sync-status" title={syncError || `Synced ${lastSuccessfulSyncTime}`}>
                  <div className="dk-sync-dot" style={{background: syncError ? 'var(--dk-red)' : 'var(--dk-emerald)'}} />
                  <span>{syncError ? 'Sync failed' : 'Live Sync'}</span>
                </div>
                
                <button className="dk-icon-btn" onClick={() => fetchData()} title="Refresh Data"><RefreshCw size={18} className={loading ? 'animate-spin' : ''} /></button>
                
                <div style={{ position: 'relative' }}>
                  <button className="dk-user-card" ref={userBtnRef} onClick={(e) => { e.stopPropagation(); setShowUserMenu(!showUserMenu); }}>
                    <Avatar name={activeIdentity} size={28} />
                    <div className="dk-user-info">
                      <b>{activeIdentity || 'Member'}</b>
                    </div>
                    <ChevronDown size={14} style={{ color: 'var(--dk-ink-muted)', marginLeft: 4 }} />
                  </button>
                  {showUserMenu && menuCoords && typeof document !== 'undefined' && createPortal(
                    <div ref={menuRef} className="dk-glass" style={{ position: 'fixed', top: menuCoords.top, right: menuCoords.right, zIndex: 9999, padding: 8, minWidth: 200, display: 'flex', flexDirection: 'column', gap: 4 }}>
                      <div style={{ padding: '8px 12px', fontSize: 12, fontWeight: 600, color: 'var(--dk-ink-muted)', borderBottom: '1px solid var(--dk-border)', margin: '0 0 4px 0' }}>
                        Profile Options
                      </div>
                      <button className="dk-btn dk-btn-ghost dk-w-full" style={{justifyContent: 'flex-start'}} onClick={() => { setShowIdentityPicker(true); setShowUserMenu(false); }}><Users size={16}/> Change Member</button>
                      <button className="dk-btn dk-btn-ghost dk-w-full" style={{justifyContent: 'flex-start', color: 'var(--dk-red)'}} onClick={() => { performLogout(); setShowUserMenu(false); }}><LogOut size={16}/> Log out</button>
                    </div>,
                    document.body
                  )}
                </div>
              </div>
            </header>

            <main className="dk-content" role="main">
              <AnimatePresence mode="wait">
                <motion.div key={activeTab} initial={{ opacity: 0, y: 12, scale: 0.99 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12, scale: 0.99 }} transition={springTransition}>
                  {renderDesktopTab()}
                </motion.div>
              </AnimatePresence>
            </main>            
            
            <MeadowFooter onNavigate={handleTabChange} onOpenInfo={setInfoModal} />
          </div>

          {desktopDrawer}
        </div>
      )}

      {/* ---------------- COMMAND PALETTE (Ctrl+K / Cmd+K) ---------------- */}
      <AnimatePresence>
        {showCommandPalette && !isMobile && (
          <Overlay variant="center" z={9800} label="Command Palette" onClose={() => setShowCommandPalette(false)}>
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 12, borderBottom: '1px solid var(--dk-border)' }}>
                <Search size={20} style={{ color: 'var(--dk-ink-muted)' }} />
                <input
                  autoFocus
                  type="text"
                  placeholder="Type a command, page name, or search applicant..."
                  value={paletteQuery}
                  onChange={(e) => setPaletteQuery(e.target.value)}
                  style={{ width: '100%', border: 'none', background: 'transparent', outline: 'none', fontSize: 16, fontWeight: 600, color: 'var(--dk-ink)' }}
                />
                <span className="dk-badge" style={{ background: '#f3f4f6', color: 'var(--dk-ink-muted)' }}>ESC</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 320, overflowY: 'auto' }}>
                <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'var(--dk-ink-muted)', letterSpacing: '0.05em' }}>Navigation</div>
                {['Overview', 'Records', 'Pending DMs', 'Analytics']
                  .filter(tab => tab.toLowerCase().includes(paletteQuery.toLowerCase()))
                  .map(tab => (
                    <button
                      key={tab}
                      className="dk-btn dk-btn-ghost"
                      style={{ justifyContent: 'flex-start', padding: '10px 14px', borderRadius: 10, textAlign: 'left' }}
                      onClick={() => { handleTabChange(tab); setShowCommandPalette(false); }}
                    >
                      Go to {tab}
                    </button>
                  ))}

                {paletteQuery.trim().length > 1 && (
                  <>
                    <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'var(--dk-ink-muted)', letterSpacing: '0.05em', marginTop: 8 }}>Matching Records</div>
                    {data
                      .filter(d => d.name.toLowerCase().includes(paletteQuery.toLowerCase()) || d.refId.toLowerCase().includes(paletteQuery.toLowerCase()) || d.phone.includes(paletteQuery))
                      .slice(0, 5)
                      .map(record => (
                        <button
                          key={record.id}
                          className="dk-btn dk-btn-ghost"
                          style={{ justifyContent: 'space-between', padding: '10px 14px', borderRadius: 10, textAlign: 'left' }}
                          onClick={() => { setSelectedRecord(record); handleTabChange('Records'); setShowCommandPalette(false); }}
                        >
                          <span style={{ fontWeight: 600 }}>{record.name} <span style={{ fontSize: 12, color: 'var(--dk-ink-muted)', fontWeight: 400 }}>({record.locality})</span></span>
                          <span className="dk-mono" style={{ fontSize: 12 }}>{formatRef(record.refId)}</span>
                        </button>
                      ))}
                  </>
                )}
              </div>
            </div>
          </Overlay>
        )}
      </AnimatePresence>

      {/* ---------------- PRINT ONLY LAYOUT (Visible only on Ctrl+P) ---------------- */}
      <div className="print-only">        
        <div className="print-header">
          <div>
            <h1 className="print-title">Voter ID Team Portal - Records Directory</h1>
            <div className="print-filters">
              <b>Active Filters:</b> Ward: {selectedWard} | Member: {selectedWorker} | Form: {formTypeFilter} | Status: {statusFilter} | Date: {dateFilter} 
              {statusFilter === 'Rejected' && rejectFilter !== 'All' ? ` | Reason: ${rejectFilter}` : ''}
              {search && ` | Search: "${search}"`}
            </div>
          </div>
          <div style={{ textAlign: 'right', fontSize: 11, color: '#4b5563' }}>
            Printed on: {new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', hour12: true })}<br/>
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
            {[...filteredData].sort((a, b) => a.name.localeCompare(b.name, 'en-IN')).map((d, idx) => (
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