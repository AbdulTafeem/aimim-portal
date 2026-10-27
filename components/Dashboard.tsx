// components/Dashboard.tsx
'use client';

import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LogOut, LayoutDashboard, FileText, Search, RefreshCw,
  Phone, MessageCircle, Clock, ShieldCheck, UserX, Download, X,
  AlertTriangle, Send, ChevronRight, Users, Layers,
  UserCheck, ChevronDown, ArrowUpDown, Printer,
  SearchX, Bell, CheckCircle2, Info, Loader2, Mail
} from 'lucide-react';
import MeadowFooter from './MeadowFooter';

interface RecordItem {
  id: string; refId: string; name: string; phone: string; locality: string;
  type: string; notes: string; status: string; appliedDate: string;
  worker: string; workerPhone: string; rejectReason: string; remarks: string;
  lastUpdated: string; dmSent: boolean; dmSentBy?: string; dmSentAt?: string;
  isDuplicate: boolean; doNotContact: boolean; rowIndex: number;
}

type SortField = 'name' | 'refId' | 'locality' | 'type' | 'status' | 'appliedDate' | 'worker';

const API_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyGPzFyBWn1YETl7m6OM0rMgCVpKcVtZQD-iUfAfeypL00kxF7L96vIq0mKuH9JHhlN_w/exec';
const TABS = ['Overview', 'Records', 'Pending DMs', 'Analytics'];

const norm = (s: unknown) => String(s ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');
const isYes = (v: unknown) => ['yes', 'y', 'true', 'sent', 'dmsent', 'done'].includes(norm(v));

const cleanPhoneNumber = (phoneStr: string) => {
  if (!phoneStr) return { cleanPhone: '', isValid: false };
  let digits = phoneStr.replace(/\D/g, '');
  if (digits.startsWith('91') && digits.length === 12) digits = digits.slice(2);
  else if (digits.startsWith('0') && digits.length === 11) digits = digits.slice(1);
  return { cleanPhone: digits, isValid: digits.length === 10 };
};

const toTitleCase = (str: string) => str ? str.toLowerCase().replace(/(?:^|\s|-|\()\S/g, (m) => m.toUpperCase()) : '';
const formatRef = (ref: string) => ref.length > 16 ? `${ref.slice(0, 5)}...${ref.slice(-4)}` : ref;

const isApproved = (st: string) => { const s = st.toLowerCase(); return s.includes('approve') || s.includes('done'); };
const isRejected = (st: string) => st.toLowerCase().includes('reject');

const getWhatsAppMessageText = (item: RecordItem, template: string = 'auto'): string => {
  const name = item.name !== '—' ? item.name : 'Applicant';
  const ref = item.refId !== '—' ? item.refId : 'Pending';
  const st = item.status.toLowerCase();

  if (template === 'approved' || (template === 'auto' && (st.includes('approve') || st.includes('done')))) {
    return `Assalamu Alaikum ${name},\nThis is from AIMIM Bandlaguda Jagir.\nGood news! Your Voter ID application (Ref: ${ref}) has been approved.\nJazakAllah Khair.`;
  }
  if (template === 'rejected' || (template === 'auto' && st.includes('reject'))) {
    const rawReason = item.rejectReason && item.rejectReason !== '—' ? item.rejectReason.trim() : '';
    const reason = rawReason || 'some documents need to be updated';
    return `Assalamu Alaikum ${name},\nThis is from AIMIM Bandlaguda Jagir.\nYour Voter ID application (Ref: ${ref}) needs correction: ${reason}. Please contact us so we can help you fix it.\nJazakAllah Khair.`;
  }
  return `Assalamu Alaikum ${name},\nThis is from AIMIM Bandlaguda Jagir.\nYour Voter ID application (Ref: ${ref}) is currently under review. We will update you as soon as it is processed.\nJazakAllah Khair.`;
};

const heatStyle = (ratio: number): React.CSSProperties => ({
  background: `linear-gradient(145deg, rgba(255,255,255,${0.62 - ratio * 0.2}), rgba(16,185,129,${0.1 + ratio * 0.5}))`,
});

const stagger = (i: number) => ({ '--i': i } as React.CSSProperties);
const springTransition = { type: 'spring' as const, damping: 28, stiffness: 280, mass: 0.8 };
const dkTransition = { duration: 0.22, ease: [0.16, 1, 0.3, 1] };

const GlassDefs = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
    <defs>
      <filter id="lg-lens" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.012 0.018" numOctaves="2" seed="7" result="noise" />
        <feGaussianBlur in="noise" stdDeviation="2" result="soft" />
        <feDisplacementMap in="SourceGraphic" in2="soft" scale="22" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
  </svg>
);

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
    const start = prevValue.current; const end = value;
    if (start === end) { setDisplayValue(end); return; }
    
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(end); prevValue.current = end; return;
    }

    const duration = 900; let startTime: number; let reqId: number;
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

const Ring = ({ value, size = 120, stroke = 11 }: { value: number; size?: number; stroke?: number }) => {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const [shown, setShown] = useState(0);
  useEffect(() => { 
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(value); return;
    }
    const t = setTimeout(() => setShown(value), 250); return () => clearTimeout(t); 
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
};

const DkRing = ({ value, size = 140, stroke = 12 }: { value: number; size?: number; stroke?: number }) => {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const [shown, setShown] = useState(0);
  useEffect(() => { 
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(value); return;
    }
    const t = setTimeout(() => setShown(value), 150); return () => clearTimeout(t); 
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
};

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

function useIsMobile() {
  const [m, setM] = useState<boolean>(() => typeof window !== 'undefined' && window.innerWidth <= 767);
  useEffect(() => {
    const on = () => setM(window.innerWidth <= 767);
    on();
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return m;
}

const todayLabel = () => new Date().toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long', day: 'numeric', month: 'long' });

const greetingFor = () => {
  const h = parseInt(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata', hour: 'numeric', hour12: false }), 10);
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
};

export default function Dashboard({ sessionToken, onLogout }: { sessionToken: string; onLogout: () => void }) {
  const [data, setData] = useState<RecordItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [lastSuccessfulSyncTime, setLastSuccessfulSyncTime] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('Overview');

  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedWard, setSelectedWard] = useState<string>('All');
  const [selectedWorker, setSelectedWorker] = useState<string>('All');
  const [formTypeFilter, setFormTypeFilter] = useState<string>('All');

  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<RecordItem | null>(null);
  const [msgTemplate, setMsgTemplate] = useState<string>('auto');

  const [sortField, setSortField] = useState<SortField>('appliedDate');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const [visibleCount, setVisibleCount] = useState(50);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error'; item?: RecordItem } | null>(null);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [verifyingDmId, setVerifyingDmId] = useState<string | null>(null);
  const [pendingDmConfirm, setPendingDmConfirm] = useState<RecordItem | null>(null);
  const [activePendingDm, setActivePendingDm] = useState<RecordItem | null>(null);
  const [isWritingDmId, setIsWritingDmId] = useState<string | null>(null);
  
  // Pending DMs 3-pane state
  const [pendingSearch, setPendingSearch] = useState('');
  const [pendingWardFilter, setPendingWardFilter] = useState('All');
  
  // Menu State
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

  const prevDataRef = useRef<string | null>(null);
  const parsedRef = useRef<RecordItem[] | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const isMobile = useIsMobile();
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Refs for callbacks
  const activePendingDmRef = useRef(activePendingDm);
  const selectedRecordRef = useRef(selectedRecord);
  const onLogoutRef = useRef(onLogout);

  useEffect(() => { activePendingDmRef.current = activePendingDm; }, [activePendingDm]);
  useEffect(() => { selectedRecordRef.current = selectedRecord; }, [selectedRecord]);
  useEffect(() => { onLogoutRef.current = onLogout; }, [onLogout]);

  const performLogout = useCallback(() => {
    onLogoutRef.current();
  }, []);

  // Keyboard Shortcuts (Desktop)
  useEffect(() => {
    if (isMobile) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if (e.key === 'Escape') {
        setSelectedRecord(null);
        setPendingDmConfirm(null);
        setVerifyingDmId(null);
        setShowUserMenu(false);
        if (infoModal) setInfoModal(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isMobile, infoModal]);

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

  useEffect(() => {
    if (/Chrome\/|Edg\//.test(navigator.userAgent)) document.documentElement.classList.add('lg-refract');
    return () => document.documentElement.classList.remove('lg-refract');
  }, []);

  const isModalOpen = showIdentityPicker || !!selectedRecord || !!pendingDmConfirm || !!infoModal;
  useEffect(() => {
    if (isModalOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isModalOpen]);

  const handleSort = useCallback((field: SortField) => {
    setSortField(prev => {
      if (prev === field) { setSortOrder(o => o === 'asc' ? 'desc' : 'asc'); return prev; }
      setSortOrder('asc'); return field;
    });
  }, []);

  const triggerToast = useCallback((message: string, type: 'success' | 'error', item?: RecordItem) => {
    setToast({ message, type, item });
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => setToast(null), 4000);
  }, []);

  const handleSelectIdentity = useCallback((name: string) => {
    setActiveIdentity(name); 
    try { localStorage.setItem('aimim_active_identity', name); } catch(e) {}
    setShowIdentityPicker(false); setShowUserMenu(false);
    triggerToast(`Logged in as ${name}`, 'success');
  }, [triggerToast]);

  const parseDataFromHeader = useCallback((rawData: any[]) => {
    if (!rawData || rawData.length === 0) return [];
    const headers: string[] = (rawData[0] || []).map((h: any) => String(h ?? '').trim());
    let idxDmSent = headers.findIndex(h => { const nh = norm(h); return nh === 'dmsent' || nh === 'dm' || nh === 'dmsentstatus' || nh === 'dmstatus'; });
    if (idxDmSent === -1 && headers.length > 10) idxDmSent = 10;
    const seenRefIds = new Set<string>();

    return rawData.slice(1).map((cols: any, idx: number) => {
      const rowIndex = idx + 2; const rawRef = String(cols[0] || '').trim(); const refId = rawRef || '—';
      let isDuplicate = false;
      if (rawRef && rawRef !== '—') { if (seenRefIds.has(rawRef)) isDuplicate = true; else seenRefIds.add(rawRef); }
      const dmColVal = idxDmSent !== -1 ? cols[idxDmSent] : cols[10];
      const wardRaw = String(cols[3] || '').trim();

      return {
        id: `ROW-${rowIndex}`, refId, name: toTitleCase(String(cols[1] || '').trim()) || '—',
        phone: String(cols[2] || '').trim() || '—', locality: wardRaw ? toTitleCase(wardRaw) : 'Unassigned',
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
    return () => { clearInterval(interval); document.removeEventListener('visibilitychange', handleVis); if (abortControllerRef.current) abortControllerRef.current.abort(); };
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
      // Auto select first pending DM on desktop
      const pendingDms = data.filter(d => !d.dmSent);
      if (pendingDms.length > 0) setActivePendingDm(pendingDms[0]);
    }
  }, [data, isMobile]);

  const goRecords = useCallback((status: string, ward: string = 'All') => {
    setStatusFilter(status); setSelectedWard(ward); setFormTypeFilter('All'); setSearch(''); setVisibleCount(50);
    handleTabChange('Records');
  }, [handleTabChange]);

  const metrics = useMemo(() => {
    let approved = 0, rejected = 0, dmSent = 0, today = 0;
    const pendingDms: RecordItem[] = [];
    const istDate = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
    const istTodayStr = istDate.getFullYear() + '-' + String(istDate.getMonth() + 1).padStart(2, '0') + '-' + String(istDate.getDate()).padStart(2, '0');

    const workloads: Record<string, number> = {};
    const wardsMap: Record<string, { name: string; total: number; pending: number }> = {};
    const pendingWardsSet = new Set<string>();

    data.forEach(d => {
      const st = d.status.toLowerCase();
      if (st.includes('approve') || st.includes('done')) approved++; else if (st.includes('reject')) rejected++;
      if (d.dmSent) dmSent++; else {
        pendingDms.push(d);
        if (d.locality) pendingWardsSet.add(d.locality);
      }
      if (d.appliedDate.includes(istTodayStr) || d.lastUpdated.includes(istTodayStr)) today++;

      const w = d.worker || 'Unassigned'; if (w !== 'Unassigned') workloads[w] = (workloads[w] || 0) + 1;
      const l = d.locality || 'Unassigned';
      if (!wardsMap[l]) wardsMap[l] = { name: l, total: 0, pending: 0 };
      wardsMap[l].total++;
      if (!st.includes('approve') && !st.includes('done') && !st.includes('reject')) wardsMap[l].pending++;
    });

    const teamWorkload = Object.entries(workloads).sort((a, b) => b[1] - a[1]);
    const wardSummaries = Object.values(wardsMap).sort((a, b) => b.total - a.total);
    const maxWardTotal = Math.max(...wardSummaries.map(w => w.total), 1);
    const total = data.length;
    const pendingWards = Array.from(pendingWardsSet).sort();

    const recentRecords = [...data].sort((a, b) => {
      const da = new Date(a.lastUpdated !== '—' ? a.lastUpdated : a.appliedDate).getTime() || 0;
      const db = new Date(b.lastUpdated !== '—' ? b.lastUpdated : b.appliedDate).getTime() || 0;
      return db - da;
    }).slice(0, 6);

    return { total, approved, rejected, dmSent, today, pendingDms, recentRecords, pending: total - approved - rejected, approvalRate: total > 0 ? Math.round((approved / total) * 100) : 0, teamWorkload, wardSummaries, maxWardTotal, pendingWards };
  }, [data]);

  const pct = (n: number) => (metrics.total > 0 ? (n / metrics.total) * 100 : 0);
  const uniqueTeamMembers = useMemo(() => Array.from(new Set(['Shaik Rafeeq Sahab', 'Mohtashim Sahab', 'Tafeem', 'Fasi Hussain', ...metrics.teamWorkload.map(([m]) => m)])), [metrics.teamWorkload]);

  const filteredData = useMemo(() => {
    const q = debouncedSearch.toLowerCase().trim();
    const list = data.filter(item => {
      const matchesSearch = !q || (item.name.toLowerCase().includes(q) || item.refId.toLowerCase().includes(q) || item.phone.includes(q));
      const lowerSt = item.status.toLowerCase();
      let matchesStatus = true;
      if (statusFilter === 'Pending') matchesStatus = !lowerSt.includes('approve') && !lowerSt.includes('done') && !lowerSt.includes('reject');
      else if (statusFilter === 'Approved') matchesStatus = lowerSt.includes('approve') || lowerSt.includes('done');
      else if (statusFilter === 'Rejected') matchesStatus = lowerSt.includes('reject');
      else if (statusFilter === 'DM Sent') matchesStatus = item.dmSent;
      else if (statusFilter === 'Not Sent') matchesStatus = !item.dmSent;

      return matchesSearch && matchesStatus &&
        (selectedWard === 'All' || item.locality.toLowerCase() === selectedWard.toLowerCase()) &&
        (selectedWorker === 'All' || item.worker === selectedWorker) &&
        (formTypeFilter === 'All' || (formTypeFilter === 'Form 6' ? item.type.toLowerCase().includes('6') || item.type.toLowerCase().includes('new') : item.type.toLowerCase().includes('8') || item.type.toLowerCase().includes('correct')));
    });

    return list.sort((a, b) => {
      const valA = String(a[sortField] || '').toLowerCase();
      const valB = String(b[sortField] || '').toLowerCase();
      const comparison = valA.localeCompare(valB);
      return sortOrder === 'asc' ? comparison : -comparison;
    });
  }, [data, debouncedSearch, statusFilter, selectedWard, selectedWorker, formTypeFilter, sortField, sortOrder]);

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
    
    // Save original for rollback
    const originalItem = { ...item };
    setIsWritingDmId(item.id);
    
    // Optimistic UI Update
    setData(prev => prev.map(d => d.id === item.id ? { ...d, dmSent: markState, dmSentBy: markState ? sentBy : undefined, dmSentAt: markState ? 'Just now' : undefined } : d));
    if (selectedRecordRef.current && selectedRecordRef.current.id === item.id) {
      setSelectedRecord(prev => prev ? { ...prev, dmSent: markState, dmSentBy: markState ? sentBy : undefined, dmSentAt: markState ? 'Just now' : undefined } : prev);
    }
    if (activePendingDmRef.current && activePendingDmRef.current.id === item.id) {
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
      
      // Auto advance in pending queue on Desktop
      if (!isMobile && activeTab === 'Pending DMs' && markState) {
        const remaining = filteredPendingDms.filter(d => !d.dmSent && d.id !== item.id);
        if (remaining.length > 0) setActivePendingDm(remaining[0]);
        else setActivePendingDm(null);
      }

      // 1.5s Verify Fetch
      setTimeout(async () => { 
        const freshData = await fetchData(true);
        if (freshData) {
          const updatedItem = freshData.find(d => d.id === item.id);
          if (updatedItem && updatedItem.dmSent !== markState) {
            // Mismatch rollback
            setData(prev => prev.map(d => d.id === item.id ? updatedItem : d));
            if (selectedRecordRef.current?.id === item.id) setSelectedRecord(updatedItem);
            if (activePendingDmRef.current?.id === item.id) setActivePendingDm(updatedItem);
            triggerToast("Sheet did not update, please retry.", 'error');
          }
        }
      }, 1500);

    } catch (err) {
      // Immediate Network Rollback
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
    if (!item.dmSent) {
      if (isMobile) setVerifyingDmId(item.id);
      else setPendingDmConfirm(item);
    }
    window.open(`https://wa.me/91${cleanPhone}?text=${text}`, '_blank');
  }, [activeIdentity, msgTemplate, triggerToast, isMobile]);

  const exportCSV = useCallback(() => {
    const headers = ['Ref ID', 'Name', 'Phone', 'Ward', 'Form Type', 'Status', 'Applied Date', 'Assigned Member', 'Remarks', 'Rejection Reason'];
    const escapeCSV = (field: string) => `"${String(field || '').replace(/"/g, '""')}"`;
    const rows = filteredData.map(d => [escapeCSV(d.refId), escapeCSV(d.name), escapeCSV(d.phone), escapeCSV(d.locality), escapeCSV(d.type), escapeCSV(d.status), escapeCSV(d.appliedDate), escapeCSV(d.worker), escapeCSV(d.remarks), escapeCSV(d.rejectReason)]);
    const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = `Voter_Directory_Export_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link); link.click(); document.body.removeChild(link);
  }, [filteredData]);

  const resetFilters = useCallback(() => { setStatusFilter('All'); setFormTypeFilter('All'); setSelectedWard('All'); setSelectedWorker('All'); setSearch(''); }, []);
  const closeRecord = useCallback(() => { setSelectedRecord(null); setVerifyingDmId(null); }, []);

  const firstName = activeIdentity ? activeIdentity.split(' ')[0] : 'Member';
  const showSkeleton = loading && data.length === 0;

  /* ======================================================================
     DESKTOP COMPONENTS (.dk-root)
     ====================================================================== */

  const DkSortTh = ({ field, children, className = '' }: { field: SortField; children: React.ReactNode; className?: string }) => (
    <th className={`dk-sortable ${className}`} onClick={() => handleSort(field)} aria-sort={sortField === field ? (sortOrder === 'asc' ? 'ascending' : 'descending') : 'none'}>
      {children}
      <ArrowUpDown size={14} className={`dk-sort-icon ${sortField === field ? 'is-active' : ''}`} />
    </th>
  );

  const hour = Number(new Intl.DateTimeFormat('en-IN', { hour: 'numeric', hour12: false, timeZone: 'Asia/Kolkata' }).format(new Date())) % 24;
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  const desktopOverview = (
    <div className="dk-overview">
      <div className="dk-page-header">
        <h1>{greeting}, <span className="dk-shiny-name">{firstName}</span></h1>
        <p>{todayLabel()} · Voter ID Team Portal</p>
      </div>

      <div className="dk-grid">
        {/* KPI Row */}
        <div className="dk-col-12 dk-kpi-row">
          {[
            { label: 'Total Applications', value: metrics.total, color: 'var(--dk-ink)', icon: Layers },
            { label: 'Pending Review', value: metrics.pending, color: 'var(--dk-amber)', icon: Clock },
            { label: 'Approved', value: metrics.approved, color: 'var(--dk-emerald)', icon: ShieldCheck },
            { label: 'Rejected', value: metrics.rejected, color: 'var(--dk-red)', icon: UserX },
          ].map((k, i) => (
            <div key={k.label} className="dk-liquid dk-kpi-card" onClick={() => goRecords(k.label.split(' ')[0])}>
              <div className="dk-kpi-top">
                <span className="dk-eyebrow">{k.label}</span>
                <k.icon size={18} color={k.color} />
              </div>
              <div className="dk-kpi-value"><AnimatedNumber value={k.value} /></div>
            </div>
          ))}
        </div>

        {/* Main Charts */}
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

        {/* Ward Overview List */}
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

        {/* Recent Activity */}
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

      <div className="dk-liquid dk-toolbar">
        <div className="dk-search-box">
          <Search size={18} />
          <input ref={searchInputRef} type="text" placeholder="Search by name, ID or phone... (Press /)" value={search} onChange={(e) => setSearch(e.target.value)} />
          {search && <button className="dk-clear-btn" onClick={() => setSearch('')}><X size={16}/></button>}
        </div>
        <div className="dk-filters">
          <div className="dk-seg">
            {['All', 'Form 6', 'Form 8'].map(ft => <button key={ft} className={formTypeFilter === ft ? 'is-active' : ''} onClick={() => setFormTypeFilter(ft)}>{ft}</button>)}
          </div>
          <div className="dk-seg">
            {['All', 'Pending', 'Approved', 'Rejected', 'DM Sent', 'Not Sent'].map(st => <button key={st} className={statusFilter === st ? 'is-active' : ''} onClick={() => setStatusFilter(st)}>{st}</button>)}
          </div>
          {(selectedWard !== 'All' || selectedWorker !== 'All') && (
            <button className="dk-btn dk-btn-ghost" onClick={resetFilters}>Clear filters</button>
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
                <DkSortTh field="name">Applicant</DkSortTh>
                <DkSortTh field="refId">Ref ID & Date</DkSortTh>
                <DkSortTh field="locality">Ward</DkSortTh>
                <DkSortTh field="status">Status</DkSortTh>
                <th>DM</th>
                <th>Phone</th>
                <DkSortTh field="worker">Member</DkSortTh>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredData.slice(0, visibleCount).map((item, i) => (
                <tr key={item.id} className={selectedRecord?.id === item.id ? 'is-selected' : ''} onClick={() => setSelectedRecord(item)}>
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
          {/* Left Pane (Ward Filters) */}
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

          {/* Middle Pane (Applicant List) */}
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
          
          {/* Right Pane (Preview) */}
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
          <p>Team workload and ward progress</p>
        </div>
        <button className="dk-btn dk-btn-secondary" onClick={() => window.print()}><Printer size={18} /> Print report</button>
      </div>

      <div className="dk-grid">
        <div className="dk-col-6 dk-liquid dk-card">
          <div className="dk-card-header">
            <h2>Team workload</h2>
          </div>
          <div className="dk-list-bars">
            {metrics.teamWorkload.length === 0 && <p className="dk-muted-text">No assigned records yet.</p>}
            {metrics.teamWorkload.map(([member, count]) => {
              const p = Math.round((count / (metrics.total || 1)) * 100);
              return (
                <div key={member} className="dk-bar-row">
                  <div className="dk-bar-labels">
                    <DkMemberBadge name={member} />
                    <span className="dk-bar-val">{count} <span className="dk-muted-text">({p}%)</span></span>
                  </div>
                  <div className="dk-progress"><div className="dk-progress-fill" style={{ width: `${p}%`, background: 'var(--dk-primary)' }} /></div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="dk-col-6 dk-liquid dk-card">
          <div className="dk-card-header">
            <h2>Pending by ward</h2>
          </div>
          <div className="dk-list-bars">
            {metrics.wardSummaries.map(w => {
              const p = w.total > 0 ? Math.round((w.pending / w.total) * 100) : 0;
              return (
                <div key={w.name} className="dk-bar-row">
                  <div className="dk-bar-labels">
                    <span className="dk-bar-title">{w.name}</span>
                    <span className="dk-bar-val">{w.pending} pending <span className="dk-muted-text">of {w.total}</span></span>
                  </div>
                  <div className="dk-progress"><div className="dk-progress-fill" style={{ width: `${p}%`, background: 'var(--dk-amber)' }} /></div>
                </div>
              );
            })}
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
                  <b>{/6|new/i.test(selectedRecord.type) ? 'Form 6' : /8|correct/i.test(selectedRecord.type) ? 'Form 8' : selectedRecord.type}</b>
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
      <GlassDefs />
      <div className="ambient" aria-hidden="true">
        {!isMobile && (
          <div style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.04,
            pointerEvents: 'none',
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
                <button key={owner.name} onPointerDown={() => handleSelectIdentity(owner.name)} className={`btn id-btn${activeIdentity === owner.name ? ' is-active' : ''}`}>
                  <span>{owner.name}</span><span className="role-tag">{owner.role}</span>
                </button>
              ))}
              <div className="id-group" style={{ marginTop: 10 }}>Team</div>
              {uniqueTeamMembers.filter(m => !['Shaik Rafeeq Sahab', 'Mohtashim Sahab', 'Tafeem'].includes(m)).map(member => (
                <button key={member} onPointerDown={() => handleSelectIdentity(member)} className={`btn id-btn btn-start${activeIdentity === member ? ' is-active' : ''}`}>{member}</button>
              ))}
            </div>
            {activeIdentity && <button onPointerDown={() => setShowIdentityPicker(false)} className="btn btn-block" style={{ marginTop: 22 }}>Cancel</button>}
          </Overlay>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {pendingDmConfirm && !isMobile && (
          <Overlay variant="center" z={3000} label="Confirm sent" onClose={() => setPendingDmConfirm(null)}>
            <h3 className="dialog-title">Confirm sent</h3>
            <p className="dialog-sub">Did you successfully send the WhatsApp message to <strong style={{ color: 'var(--ink)' }}>{pendingDmConfirm.name}</strong>?</p>
            <div className="dialog-actions">
              <button onPointerDown={() => setPendingDmConfirm(null)} className="dk-btn dk-btn-secondary" disabled={isWritingDmId === pendingDmConfirm.id}>Cancel</button>
              <button onPointerDown={() => executeDmSentWrite(pendingDmConfirm, true)} className="dk-btn dk-btn-primary" disabled={isWritingDmId === pendingDmConfirm.id}>
                {isWritingDmId === pendingDmConfirm.id ? <Loader2 size={18} className="animate-spin"/> : 'Mark sent'}
              </button>
            </div>
          </Overlay>
        )}
      </AnimatePresence>

      {/* Info Modals (Support, Terms, Privacy) */}
      <AnimatePresence>
        {infoModal && !isMobile && (
          <Overlay variant="center" z={9000} label="Info Modal" onClose={() => setInfoModal(null)}>
            <div className="dk-modal-header dk-flex-between" style={{marginBottom: 20}}>
              <h2 style={{fontSize: 22}}>
                {infoModal === 'terms' && 'Terms of Use'}
                {infoModal === 'privacy' && 'Privacy Policy'}
                {infoModal === 'support' && 'Support'}
              </h2>
              <button className="dk-icon-btn" onClick={() => setInfoModal(null)}><X size={20}/></button>
            </div>
            <div className="dk-modal-body" style={{maxHeight: '60vh', overflowY: 'auto'}}>
              {infoModal === 'support' && (
                <>
                  <p style={{marginBottom: 16}}>Need help with access or the portal? Contact the maintainer.</p>
                  <div className="dk-info-box" style={{marginBottom: 24}}>
                    <p><strong>Name:</strong> Tafeem (Maintainer)</p>
                    <p><strong>Phone:</strong> 7673930465</p>
                    <p><strong>Email:</strong> esrarabdultafeem@gmail.com</p>
                  </div>
                  <div className="dk-btn-group" style={{flexDirection: 'column', gap: 12}}>
                    <a href="tel:+917673930465" className="dk-btn dk-btn-secondary dk-w-full"><Phone size={18} /> Call Tafeem</a>
                    <a href="https://wa.me/917673930465?text=Assalamu%20Alaikum%20Tafeem%2C%20I%20need%20help%20with%20the%20AIMIM%20Bandlaguda%20Jagir%20Team%20Portal." target="_blank" rel="noopener noreferrer" className="dk-btn dk-btn-primary dk-w-full"><MessageCircle size={18} /> WhatsApp</a>
                    <a href="mailto:esrarabdultafeem@gmail.com?subject=Team%20Portal%20Support" className="dk-btn dk-btn-secondary dk-w-full"><Mail size={18} /> Email</a>
                  </div>
                  <p className="dk-muted-text" style={{marginTop: 16}}>Passkeys are never shared over email.</p>
                </>
              )}
              {infoModal === 'terms' && (
                <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
                  <p>AIMIM Team Portal, DEV 121 Bandlaguda Jagir. Under Shaik Rafeeq Sahab. Led by Mohtashim Sahab. Maintained by Tafeem.</p>
                  <div><h4>1. Authorised use only</h4><p>This portal is for authorised AIMIM Bandlaguda Jagir team members managing Voter ID application follow-ups. Do not use it for any other purpose.</p></div>
                  <div><h4>2. Keep your passkey private</h4><p>Your executive passkey is personal to your team. Do not share it, post it, or let anyone outside the team use it. Log out on shared devices.</p></div>
                  <div><h4>3. Handle applicant data responsibly</h4><p>Applicant names, phone numbers, ward details and application status must only be used to help the applicant with their Voter ID process. Do not copy, export, forward or screenshot this data for any other reason.</p></div>
                  <div><h4>4. Messaging rules</h4><p>WhatsApp messages sent through the portal must be respectful and limited to application updates. Never message anyone marked "Do Not Contact". Mark a DM as sent only after you actually sent it.</p></div>
                  <div><h4>5. Accuracy</h4><p>Select your own name when you choose your identity so that DM activity is recorded correctly. Do not mark records on behalf of someone else.</p></div>
                  <div><h4>6. Activity is recorded</h4><p>Actions such as who marked a DM as sent and when are saved in the shared sheet for team coordination and accountability.</p></div>
                  <div><h4>7. Access and changes</h4><p>Access can be removed or the passkey changed at any time by the leadership or maintainer. These terms may be updated, and continued use means you accept the latest version.</p></div>
                  <div><h4>8. No guarantees</h4><p>The portal syncs from a Google Sheet and may be delayed or briefly unavailable. Always confirm important details directly with the applicant or the official Voter ID portal.</p></div>
                  <p className="dk-muted-text">Last updated: October 2026<br/><button className="dk-link-btn" onClick={() => setInfoModal('support')}>Need help? Contact support</button></p>
                </div>
              )}
              {infoModal === 'privacy' && (
                <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
                  <p>How the AIMIM Bandlaguda Jagir Team Portal handles information.</p>
                  <div><h4>1. What we handle</h4><p>Voter ID application details entered by the team: applicant name, phone number, ward, form type (Form 6 / Form 8), status, application reference, assigned member, remarks and DM status.</p></div>
                  <div><h4>2. Where it is stored</h4><p>Data is stored in the team's Google Sheet and read by the portal over a secured link. The portal does not run its own separate database.</p></div>
                  <div><h4>3. On your device</h4><p>Your passkey is kept only in your browser session and is cleared when you log out or close the tab. Your selected team member name is remembered on your device so you do not have to choose it every time. No advertising or tracking cookies are used, and the site is hidden from search engines.</p></div>
                  <div><h4>4. How it is used</h4><p>Only to track applications, show progress, and contact applicants about their Voter ID status through WhatsApp or phone. Phone numbers are partly masked in the records table.</p></div>
                  <div><h4>5. Sharing</h4><p>We do not sell or share applicant data with any third party. Messages sent through WhatsApp are handled by WhatsApp under its own policy.</p></div>
                  <div><h4>6. Access control</h4><p>Only team members with the executive passkey can view data. Applicants marked "Do Not Contact" are never messaged from the portal.</p></div>
                  <div><h4>7. Your rights</h4><p>An applicant can ask the team at any time to correct or remove their details, or to stop contacting them. Contact support for this.</p></div>
                  <div><h4>8. Questions</h4><p>Reach the maintainer through the Support link: Tafeem, 7673930465, esrarabdultafeem@gmail.com.</p></div>
                  <p className="dk-muted-text">Last updated: October 2026<br/><button className="dk-link-btn" onClick={() => setInfoModal('support')}>Need help? Contact support</button></p>
                </div>
              )}
            </div>
          </Overlay>
        )}
      </AnimatePresence>

      {/* ---------------- PHONE SHELL (UNTOUCHED) ---------------- */}
      {isMobile ? (
        <>
          <AnimatePresence>
            {selectedRecord && (
              <Overlay variant="sheet" z={2500} label="Record details" onClose={closeRecord}>
                <div className="detail-head">
                  <div style={{ minWidth: 0 }}>
                    <StatusPill status={selectedRecord.status} />
                    <h3>{selectedRecord.name}</h3>
                    <p className="ref font-mono">{selectedRecord.refId}</p>
                  </div>
                  <button onClick={closeRecord} className="icon-btn" aria-label="Close"><X size={20} /></button>
                </div>

                <div className="info-grid">
                  <div className="info"><small>Ward</small><b>{selectedRecord.locality}</b></div>
                  <div className="info"><small>Form</small><b>{/6|new/i.test(selectedRecord.type) ? 'Form 6' : /8|correct/i.test(selectedRecord.type) ? 'Form 8' : selectedRecord.type}</b></div>
                  <div className="info"><small>Applied</small><b>{selectedRecord.appliedDate}</b></div>
                  <div className="info"><small>Member</small><b>{selectedRecord.worker}</b></div>
                  {selectedRecord.dmSent && <div className="info wide"><small>DM sent</small><b>{selectedRecord.dmSentBy || '—'}{selectedRecord.dmSentAt ? ` · ${selectedRecord.dmSentAt}` : ''}</b></div>}
                  {isRejected(selectedRecord.status) && selectedRecord.rejectReason !== '—' && <div className="info wide"><small>Rejection reason</small><b>{selectedRecord.rejectReason}</b></div>}
                  {selectedRecord.remarks !== '—' && <div className="info wide"><small>Remarks</small><b>{selectedRecord.remarks}</b></div>}
                </div>

                <label className="label-sm" htmlFor="tpl">Communication template</label>
                <div className="select">
                  <select id="tpl" value={msgTemplate} onChange={(e) => setMsgTemplate(e.target.value)}>
                    <option value="auto">Auto-Detect Status</option>
                    <option value="approved">Approval Announcement</option>
                    <option value="rejected">Correction Request</option>
                    <option value="pending">Review Underway Update</option>
                  </select>
                  <ChevronDown size={20} />
                </div>

                <div className="preview">
                  <span className="eyebrow">Message preview</span>
                  <p>{getWhatsAppMessageText(selectedRecord, msgTemplate)}</p>
                </div>

                <button onClick={() => executeDmSentWrite(selectedRecord, !selectedRecord.dmSent)} className={`btn btn-block ${selectedRecord.dmSent ? '' : 'btn-primary'}`} style={{ marginBottom: 14 }}>
                  {selectedRecord.dmSent ? 'Undo DM Sent status' : 'Mark as sent manually'}
                </button>

                {verifyingDmId === selectedRecord.id ? (
                  <div className="verify">
                    <p>Did you send it?</p>
                    <div className="two">
                      <button onClick={() => executeDmSentWrite(selectedRecord, true)} className="btn btn-primary">Yes, sent</button>
                      <button onClick={() => setVerifyingDmId(null)} className="btn">Cancel</button>
                    </div>
                  </div>
                ) : (
                  <div className="two">
                    <button onClick={() => triggerWhatsAppFlow(selectedRecord)} disabled={!cleanPhoneNumber(selectedRecord.phone).isValid || selectedRecord.doNotContact} className="btn"><MessageCircle size={19} /> WhatsApp</button>
                    <a href={(!cleanPhoneNumber(selectedRecord.phone).isValid || selectedRecord.doNotContact) ? '#' : `tel:+91${cleanPhoneNumber(selectedRecord.phone).cleanPhone}`} className={`btn${(!cleanPhoneNumber(selectedRecord.phone).isValid || selectedRecord.doNotContact) ? ' is-disabled' : ''}`}><Phone size={19} /> Call</a>
                  </div>
                )}
              </Overlay>
            )}
          </AnimatePresence>

          <header className="m-header">
            <div className="m-header-in">
              <div className="brand">
                <div className="brand-mark"><img src="/images.jpg" alt="Logo" /></div>
                <div className="brand-text"><b>Bandlaguda Jagir</b><span>Under Shaik Rafeeq Sahab</span></div>
              </div>
              <div className="btns">
                <button className="icon-btn" aria-label="Refresh" onClick={() => fetchData()}><RefreshCw size={18} className={loading ? 'animate-spin' : ''} /></button>
                <button className="icon-btn" aria-label="Account" onClick={() => setShowUserMenu(true)}><UserCheck size={18} /></button>
              </div>
            </div>
            {syncError && <button className="sync-pill is-error" style={{ marginTop: 8 }} onClick={() => fetchData()}><i /> {syncError}</button>}
          </header>

          <main className="m-main" key={activeTab}>
            {showSkeleton ? (
              <div className="m-stack"><div className="skeleton" style={{ minHeight: 220 }} /><div className="skeleton" /><div className="skeleton" /></div>
            ) : activeTab === 'Overview' ? (
              <div className="m-stack">
                <div className="m-greet reveal">
                  <p className="eyebrow">{todayLabel()}</p>
                  <h1 className="m-title">{greetingFor()},<br />{firstName}.</h1>
                  <p className="m-sub">Here is the latest portal summary.</p>
                </div>
                <section className="glass lens m-card reveal" style={stagger(1)}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                    <p className="eyebrow eyebrow-ok">Constituency total</p>
                    <Ring value={metrics.approvalRate} size={64} stroke={7} />
                  </div>
                  <h2 className="m-total"><AnimatedNumber value={metrics.total} /><small>applications</small></h2>
                  <div className="meter-row"><span>DMs sent</span><b>{metrics.dmSent} of {metrics.total}</b></div>
                  <div className="bar"><div className="bar-fill" style={{ width: `${pct(metrics.dmSent)}%` }} /></div>
                </section>
                <div className="m-tiles">
                  {[
                    { label: 'Approved', value: metrics.approved, dot: 'ok', status: 'Approved' },
                    { label: 'Pending', value: metrics.pending, dot: 'warn', status: 'Pending' },
                    { label: 'Rejected', value: metrics.rejected, dot: 'bad', status: 'Rejected' },
                  ].map((k, i) => (
                    <button key={k.label} className="glass m-tile reveal" style={stagger(2 + i)} onClick={() => goRecords(k.status)}>
                      <span className="label"><i className={`dot ${k.dot}`} /> {k.label}</span>
                      <span className="value num">{k.value}</span>
                    </button>
                  ))}
                </div>
                <div className="m-duo">
                  <div className="glass m-card reveal" style={stagger(5)}>
                    <p className="eyebrow">Added today</p>
                    <p className="big num">{metrics.today}</p>
                  </div>
                  <button className={`glass m-card reveal${metrics.pendingDms.length !== 0 ? ' is-alert' : ''}`} style={{ ...stagger(6), textAlign: 'left', border: 0 }} onClick={() => handleTabChange('Pending DMs')}>
                    <p className="eyebrow" style={{ color: metrics.pendingDms.length !== 0 ? 'var(--bad)' : undefined }}>Action req.</p>
                    <p className="big num">{metrics.pendingDms.length}</p>
                    <span className="link">Review →</span>
                  </button>
                </div>
                <section className="glass m-card reveal" style={stagger(7)}>
                  <div className="card-head" style={{ marginBottom: 16 }}><h2 style={{ fontSize: 22 }}>Wards</h2></div>
                  <div className="m-wards">
                    {metrics.wardSummaries.map(w => {
                      const ratio = Math.log(w.total + 1) / Math.log(metrics.maxWardTotal + 1);
                      const selected = selectedWard.toLowerCase() === w.name.toLowerCase();
                      return (
                        <button key={w.name} className={`heat${selected ? ' is-selected' : ''}`} style={heatStyle(ratio)} onClick={() => goRecords('All', selected ? 'All' : w.name)}>
                          <span className="name">{w.name}</span>
                          <span>
                            <span className="count num" style={{ display: 'block' }}>{w.total}</span>
                            <span className="sub">{w.pending} pending</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              </div>
            ) : activeTab === 'Records' ? (
              <>
                <div className="m-greet reveal" style={{ padding: '0 24px 8px' }}>
                  <h1 className="m-title">Records</h1>
                  <p className="m-sub">{filteredData.length} of {metrics.total} applications</p>
                </div>
                <div className="m-search">
                  <div className="field"><Search size={20} /><input type="search" placeholder="Search name, ID or phone..." value={search} onChange={(e) => setSearch(e.target.value)} /></div>
                  <div className="seg" role="group" aria-label="Status">
                    {['All', 'Pending', 'Approved', 'Rejected', 'DM Sent', 'Not Sent'].map(st => <button key={st} aria-pressed={statusFilter === st} onClick={() => setStatusFilter(st)}>{st}</button>)}
                  </div>
                  {selectedWard !== 'All' && (
                    <div style={{ marginTop: 12 }}><span className="chip">Ward: {selectedWard}<button aria-label="Clear ward filter" onClick={() => setSelectedWard('All')}><X size={14} /></button></span></div>
                  )}
                </div>

                {filteredData.length === 0 && !loading ? (
                  <div className="empty reveal">
                    <div className="orb"><SearchX size={36} color="rgba(20,22,31,0.55)" /></div>
                    <h3>No records found</h3>
                    <button onClick={resetFilters} className="btn" style={{ marginTop: 14 }}>Clear filters</button>
                  </div>
                ) : (
                  <div className="glass m-list reveal" style={stagger(1)}>
                    {filteredData.slice(0, visibleCount).map(item => (
                      <div key={item.id} className="m-row" onClick={() => setSelectedRecord(item)}>
                        <Avatar name={item.worker} size={48} />
                        <div className="body"><h4>{item.name}</h4><small className="font-mono">{formatRef(item.refId)}</small></div>
                        <div className="end"><StatusPill status={item.status} />{item.dmSent && <span className="sent">✓ Sent</span>}</div>
                      </div>
                    ))}
                  </div>
                )}
                {filteredData.length > visibleCount && (
                  <div className="load-more"><button className="btn btn-block" style={{ maxWidth: 340 }} onClick={() => setVisibleCount(prev => prev + 30)}>Load more</button></div>
                )}
              </>
            ) : activeTab === 'Pending DMs' ? (
              <div className="m-stack">
                <div className="glass m-banner reveal">
                  <div className="ico"><Bell size={26} /></div>
                  <div><h2>Action desk</h2><span>{metrics.pendingDms.length} updates pending</span></div>
                </div>

                {metrics.pendingDms.length === 0 && !loading ? (
                  <div className="glass empty reveal" style={{ ...stagger(1), borderRadius: 'var(--r-xl)' }}>
                    <div className="orb"><ShieldCheck size={42} color="#0f7a56" /></div>
                    <h3>Inbox zero</h3>
                    <p>Every applicant is caught up with their status updates.</p>
                  </div>
                ) : (
                  <div className="glass reveal" style={{ ...stagger(1), borderRadius: 'var(--r-xl)', padding: 0 }}>
                    {metrics.pendingDms.slice(0, visibleCount).map(item => {
                      const { isValid } = cleanPhoneNumber(item.phone);
                      const isDisabled = !isValid || item.doNotContact;
                      return (
                        <div key={item.id} className="m-row m-pending" onClick={() => setSelectedRecord(item)}>
                          <div className="top">
                            <Avatar name={item.worker} size={48} />
                            <div className="body" style={{ flex: 1, minWidth: 0 }}><h4 style={{ fontSize: 17 }}>{item.name}</h4><small>{item.locality}</small></div>
                            <StatusPill status={item.status} />
                          </div>
                          {verifyingDmId === item.id ? (
                            <div className="verify" onClick={(e) => e.stopPropagation()}>
                              <p>Did the message send successfully?</p>
                              <div className="two">
                                <button onPointerDown={(e) => { e.stopPropagation(); executeDmSentWrite(item, true); }} className="btn btn-primary">Yes, sent</button>
                                <button onPointerDown={(e) => { e.stopPropagation(); setVerifyingDmId(null); }} className="btn">Cancel</button>
                              </div>
                            </div>
                          ) : (
                            <button onPointerDown={(e) => triggerWhatsAppFlow(item, e)} disabled={isDisabled} className="btn btn-block"><MessageCircle size={19} /> Send WhatsApp</button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
                {metrics.pendingDms.length > visibleCount && (
                  <div className="load-more"><button className="btn btn-block" style={{ maxWidth: 340 }} onClick={() => setVisibleCount(prev => prev + 30)}>Load more</button></div>
                )}
              </div>
            ) : (
              <div style={{ padding: '0 16px' }}>
                <div className="m-stack">
                  <section className="glass card reveal" style={stagger(1)}>
                    <div className="card-head"><h2>Team workload</h2></div>
                    {metrics.teamWorkload.length === 0 && <p className="muted">No assigned records yet.</p>}
                    {metrics.teamWorkload.map(([member, count]) => {
                      const p = Math.round((count / (metrics.total || 1)) * 100);
                      return (
                        <div key={member} className="work-row">
                          <div className="top"><MemberBadge name={member} /><span>{count} records ({p}%)</span></div>
                          <div className="bar"><div className="bar-fill" style={{ width: `${p}%` }} /></div>
                        </div>
                      );
                    })}
                  </section>
                  <section className="glass card reveal" style={stagger(2)}>
                    <div className="card-head"><h2>Pending by ward</h2></div>
                    {metrics.wardSummaries.map(w => {
                      const p = w.total > 0 ? Math.round((w.pending / w.total) * 100) : 0;
                      return (
                        <div key={w.name} className="work-row">
                          <div className="top"><b style={{ color: 'var(--ink)' }}>{w.name}</b><span>{w.pending} of {w.total} pending</span></div>
                          <div className="bar"><div className="bar-fill" style={{ width: `${p}%`, background: '#f59e0b' }} /></div>
                        </div>
                      );
                    })}
                  </section>
                </div>
              </div>
            )}
          </main>

          <nav className="glass lens dock" aria-label="Primary">
            {TABS.map(tab => (
              <button key={tab} className="dock-item" onClick={() => handleTabChange(tab)} aria-current={activeTab === tab ? 'page' : undefined}>
                {activeTab === tab && <motion.span layoutId="dock-pill" className="dock-pill" transition={springTransition} />}
                <div className="dock-ico">
                  {tab === 'Overview' ? <LayoutDashboard size={21} /> : tab === 'Records' ? <FileText size={21} /> : tab === 'Pending DMs' ? <Bell size={21} /> : <Layers size={21} />}
                  {tab === 'Pending DMs' && metrics.pendingDms.length !== 0 && <i className="dock-dot" />}
                </div>
                <span>{tab === 'Pending DMs' ? 'DMs' : tab}</span>
              </button>
            ))}
          </nav>
          
          <AnimatePresence>
            {showUserMenu && (
              <Overlay variant="sheet" z={9500} label="User Menu" onClose={() => setShowUserMenu(false)}>
                <h3 className="dialog-title" style={{ fontSize: 22, textAlign: 'left', marginBottom: 20 }}>Profile Options</h3>
                <button onPointerDown={() => { setShowIdentityPicker(true); setShowUserMenu(false); }} className="btn btn-block btn-start" style={{ marginBottom: 12 }}>
                  <Users size={18} /> Change Member
                </button>
                <button onPointerDown={() => { performLogout(); setShowUserMenu(false); }} className="btn btn-block btn-start" style={{ color: 'var(--bad)', borderColor: 'rgba(239,68,68,0.3)' }}>
                  <LogOut size={18} /> Log out
                </button>
              </Overlay>
            )}
          </AnimatePresence>
        </>
      ) : (
        /* ---------------- PC SHELL (Top Navigation Mode) ---------------- */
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

            /* LIQUID GLASS UPGRADE */
            .dk-root .dk-liquid { 
              position: relative; overflow: hidden; background: rgba(255,255,255,.52); 
              -webkit-backdrop-filter: blur(14px) saturate(140%); backdrop-filter: blur(14px) saturate(140%); 
              border: 0; border-radius: 18px; 
              box-shadow: inset 0 1px 1px rgba(255,255,255,.9), 0 1px 2px rgba(0,0,0,.04), 0 12px 32px rgba(15,23,42,.08), 0 0 0 1px rgba(15,23,42,.07); 
              transition: box-shadow 400ms cubic-bezier(.22,1,.36,1); 
            }
            .dk-root .dk-liquid::before { content: ''; position: absolute; top: 0; right: 0; bottom: 0; left: 0; border-radius: inherit; padding: 1.4px; pointer-events: none; background: linear-gradient(180deg, rgba(255,255,255,.95) 0%, rgba(255,255,255,.35) 20%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%, rgba(255,255,255,.35) 80%, rgba(255,255,255,.95) 100%); -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: xor; mask-composite: exclude; }
            @supports not (backdrop-filter: blur(1px)) {
              .dk-root .dk-liquid { background: rgba(255,255,255,.92); }
            }
            
            /* TOP NAVIGATION NAVBAR */
            .dk-header.dk-liquid { 
                position: sticky; top: 0; z-index: 100;
                height: 72px; padding: 0 32px;
                display: grid; grid-template-columns: 1fr auto 1fr; gap: 16px; align-items: center;
                border-radius: 0; border: 0; border-bottom: 1px solid var(--dk-border);
                background: rgba(233, 239, 236, 0.75);
                box-shadow: none;
                transform: translateZ(0);
            }
            .dk-header.dk-liquid::before { display: none; }
            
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

            /* Main Layout - 100% width since Sidebar is gone */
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
            
            /* Grid System */
            .dk-grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 24px; }
            .dk-col-12 { grid-column: span 12; }
            .dk-col-8 { grid-column: span 8; }
            .dk-col-6 { grid-column: span 6; }
            .dk-col-4 { grid-column: span 4; }

            /* Typographic Utilities */
            .dk-page-header { margin-bottom: 32px; }
            .dk-page-header h1 { font-size: 28px !important; font-weight: 600 !important; color: var(--dk-ink) !important; margin-bottom: 6px; letter-spacing: -0.01em; }
            .dk-flex-between { display: flex; justify-content: space-between; align-items: flex-end; }
            .dk-eyebrow { font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: #4b5563 !important; }
            .dk-muted-text { color: #4b5563 !important; font-size: 13px !important; }
            .dk-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-variant-numeric: tabular-nums; }
            
            /* Buttons */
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

            /* Specific Cards */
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

            /* Table & Filters */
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

            /* Table Container FIX: No internal scroll limits, table grows perfectly with content */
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

            /* Clear Load More button properly attached to bottom of the table */
            .dk-load-more { padding: 24px; text-align: center; border-top: 1px solid rgba(15,23,42,0.06); background: rgba(255,255,255,0.2); border-radius: 0 0 18px 18px; }
            .dk-empty-state { padding: 64px 24px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 16px; }
            .dk-empty-icon { width: 64px; height: 64px; border-radius: 50%; background: #fff; border: 1px solid var(--dk-border); display: grid; place-items: center; color: var(--dk-ink-muted); box-shadow: 0 4px 12px rgba(0,0,0,0.05); }

            /* Pending DMs Split View */
            .dk-split-view { display: flex; gap: 24px; height: calc(100vh - 230px); min-height: 500px; }
            .dk-split-left { width: 340px; display: flex; flex-direction: column; overflow: hidden; flex-shrink: 0; }
            .dk-split-header { padding: 20px; border-bottom: 1px solid var(--dk-border); display: flex; justify-content: space-between; align-items: center; background: rgba(255,255,255,0.4); }
            .dk-queue-list { overflow-y: auto; flex: 1; }
            .dk-queue-item { padding: 16px 20px; border-bottom: 1px solid rgba(15,23,42,0.06); cursor: pointer; display: flex; justify-content: space-between; align-items: center; transition: background 0.2s; }
            .dk-queue-item.is-active { background: var(--dk-emerald-light); border-left: 3px solid var(--dk-emerald); padding-left: 17px; }
            .dk-queue-info { display: flex; flex-direction: column; gap: 4px; }
            .dk-queue-info b { font-size: 14px; }
            .dk-queue-info span { font-size: 12px; color: var(--dk-ink-muted); }
            
            .dk-split-right { flex: 1; display: flex; flex-direction: column; position: relative; }
            .dk-preview-card { flex: 1; display: flex; flex-direction: column; padding: 32px; }
            .dk-preview-empty { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; color: var(--dk-ink-muted); text-align: center; }
            .dk-preview-header { margin-bottom: 32px; border-bottom: 1px solid var(--dk-border); padding-bottom: 24px; }
            .dk-preview-header h2 { font-size: 24px; margin-bottom: 12px; }
            .dk-preview-meta { display: flex; gap: 16px; align-items: center; font-size: 14px; color: var(--dk-ink-muted); }
            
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

            /* 3-Pane Layout overrides for wide screens */
            .dk-pane-filters { display: none; }
            @media (min-width: 1280px) {
              .dk-3-pane .dk-pane-filters { display: flex; width: 240px; }
              .dk-3-pane .dk-pane-list { width: 340px; }
            }

            /* Drawer */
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
            .dk-drawer-header { display: flex; justify-content: space-between; align-items: flex-start; padding: 34px 30px 24px; flex-shrink: 0; }
            .dk-drawer-header h2 { font-size: 24px; margin: 12px 0 4px; }
            .dk-drawer-body { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 0 30px 24px; }
            .dk-info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
            .dk-info-box { background: #fafafa; border: 1px solid var(--dk-border); padding: 16px; border-radius: 12px; }
            .dk-info-box small { display: block; font-size: 11px; font-weight: 600; text-transform: uppercase; color: var(--dk-ink-muted); margin-bottom: 4px; letter-spacing: 0.05em; }
            .dk-info-box b { font-size: 14px; font-weight: 500; word-break: break-word; }
            .dk-wide { grid-column: span 2; }
            .dk-box-red { background: rgba(180,35,24,0.05); border-color: rgba(180,35,24,0.2); }
            .dk-drawer-actions { padding: 16px 24px; border-top: 1px solid var(--dk-border); background: #fff; flex-shrink: 0; }

            /* Modal */
            .dk-modal-backdrop { position: fixed; inset: 0; background: rgba(15,23,42,0.4); backdrop-filter: blur(4px); z-index: 10000; display: flex; align-items: center; justify-content: center; padding: 24px; }
            .dk-modal { background: #fff; width: 100%; max-width: 520px; border-radius: 20px; padding: 32px; box-shadow: 0 24px 48px rgba(0,0,0,0.2); border: 1px solid var(--dk-border); display: flex; flex-direction: column; }
            .dk-link-btn { background: none; border: none; padding: 0; color: var(--dk-primary); font-weight: 600; text-decoration: underline; cursor: pointer; }
            .dk-link-btn:hover { color: var(--dk-ink); }

            /* Focus / Accessibility */
            :focus-visible { outline: 2px solid var(--dk-emerald); outline-offset: 2px; border-radius: 4px; }
            
            @media print {
              .dk-ambient-mesh, .dk-header, .mf-root, .dk-btn, .dk-toolbar, .dk-page-header p { display: none !important; }
              .dk-main-wrapper { margin-left: 0; width: 100%; }
              .dk-content { padding: 0; margin: 0; max-width: none; }
              .dk-card { border: none; box-shadow: none; padding: 0; margin-bottom: 32px; }
            }
          `}} />

          <div className="dk-main-wrapper">
            {/* NEW SLEEK MAC-STYLE TOP NAVIGATION BAR */}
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
                  {TABS.map(tab => {
                    let Ico = LayoutDashboard;
                    if (tab === 'Records') Ico = FileText;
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
                </nav>
              </div>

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
              <motion.div key={activeTab} initial={{opacity: 0}} animate={{opacity: 1}} transition={{duration: 0.15}}>
                {renderDesktopTab()}
              </motion.div>
            </main>
            
            <MeadowFooter onNavigate={handleTabChange} onOpenInfo={setInfoModal} />
          </div>

          {desktopDrawer}
        </div>
      )}
    </div>
  );
}