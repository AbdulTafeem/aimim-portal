// hooks/useDashboardData.ts
'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import {
  RecordItem,
  cleanPhoneNumber,
  toTitleCase,
  isYes,
  norm,
} from '../lib/utils';

export const API_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbyGPzFyBWn1YETl7m6OM0rMgCVpKcVtZQD-iUfAfeypL00kxF7L96vIq0mKuH9JHhlN_w/exec';

export function useDashboardData(
  sessionToken: string,
  onUnauthorized: () => void,
  onSyncRecords?: (fresh: RecordItem[]) => void
) {
  const [data, setData] = useState<RecordItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [lastSuccessfulSyncTime, setLastSuccessfulSyncTime] = useState<string | null>(null);

  const prevDataRef = useRef<string | null>(null);
  const parsedRef = useRef<RecordItem[] | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const onUnauthorizedRef = useRef(onUnauthorized);
  const onSyncRecordsRef = useRef(onSyncRecords);

  useEffect(() => {
    onUnauthorizedRef.current = onUnauthorized;
  }, [onUnauthorized]);

  useEffect(() => {
    onSyncRecordsRef.current = onSyncRecords;
  }, [onSyncRecords]);

  const parseDataFromHeader = useCallback((rawData: any[]): RecordItem[] => {
    if (!rawData || rawData.length === 0) return [];
    const headers: string[] = (rawData[0] || []).map((h: any) => String(h ?? '').trim());
    let idxDmSent = headers.findIndex((h) => {
      const nh = norm(h);
      return nh === 'dmsent' || nh === 'dm' || nh === 'dmsentstatus' || nh === 'dmstatus';
    });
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
        if (seenRefIds.has(rawRef)) isDuplicate = true;
        else seenRefIds.add(rawRef);
      }
      if (name !== '—' && cleanPhone.length >= 10) {
        if (seenNamePhones.has(namePhoneKey)) isDuplicate = true;
        else seenNamePhones.add(namePhoneKey);
      }

      return {
        id: `ROW-${rowIndex}`,
        refId,
        name,
        phone,
        locality: wardRaw ? toTitleCase(wardRaw) : 'Unassigned',
        type: String(cols[4] || '').trim() || '—',
        notes: String(cols[5] || '').trim() || '—',
        status: String(cols[6] || 'Pending').trim(),
        appliedDate: String(cols[7] || '').trim() || '—',
        worker: toTitleCase(String(cols[8] || '').trim()) || 'Unassigned',
        workerPhone: String(cols[9] || '').trim() || '—',
        remarks: String(cols[11] || '').trim() || '—',
        rejectReason: String(cols[12] || '').trim() || '—',
        lastUpdated: cols[16] ? String(cols[16]).trim() : String(cols[7] || '—').trim(),
        dmSent: isYes(dmColVal),
        dmSentBy: cols[13] ? String(cols[13]).trim() : undefined,
        dmSentAt: cols[14] ? String(cols[14]).trim() : undefined,
        isDuplicate,
        doNotContact: isYes(cols[15]),
        rowIndex,
      };
    });
  }, []);

  const fetchData = useCallback(
    async (silent = false): Promise<RecordItem[] | null> => {
      if (!silent) setLoading(true);
      setSyncError(null);
      if (abortControllerRef.current) abortControllerRef.current.abort();
      abortControllerRef.current = new AbortController();

      try {
        const res = await fetch(`${API_SCRIPT_URL}?key=${encodeURIComponent(sessionToken)}`, {
          signal: abortControllerRef.current.signal,
        });
        if (res.status === 401) {
          onUnauthorizedRef.current();
          return null;
        }

        const jsonText = await res.text();
        if (jsonText === prevDataRef.current) {
          setLastSuccessfulSyncTime(
            new Date().toLocaleString('en-US', {
              timeZone: 'Asia/Kolkata',
              hour: '2-digit',
              minute: '2-digit',
              hour12: false,
            })
          );
          if (!silent) setLoading(false);
          return parsedRef.current;
        }

        const json = JSON.parse(jsonText);
        if (json.status === 'error' && json.message === 'Unauthorized') {
          onUnauthorizedRef.current();
          return null;
        }

        if (Array.isArray(json)) {
          prevDataRef.current = jsonText;
          const parsed = parseDataFromHeader(json);
          parsedRef.current = parsed;
          setData(parsed);
          onSyncRecordsRef.current?.(parsed);
          setLastSuccessfulSyncTime(
            new Date().toLocaleString('en-US', {
              timeZone: 'Asia/Kolkata',
              hour: '2-digit',
              minute: '2-digit',
              hour12: false,
            })
          );
          return parsed;
        } else {
          setSyncError("Couldn't sync. Retry");
        }
      } catch (err: any) {
        if (err?.name !== 'AbortError') setSyncError("Couldn't sync. Retry");
      } finally {
        if (!silent) setLoading(false);
      }
      return null;
    },
    [sessionToken, parseDataFromHeader]
  );

  useEffect(() => {
    fetchData(false);
    const interval = setInterval(() => {
      if (!document.hidden) fetchData(true);
    }, 120000);
    const handleVis = () => {
      if (!document.hidden) fetchData(true);
    };
    document.addEventListener('visibilitychange', handleVis);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVis);
      if (abortControllerRef.current) abortControllerRef.current.abort();
    };
  }, [fetchData]);

  return {
    data,
    setData,
    loading,
    syncError,
    lastSuccessfulSyncTime,
    fetchData,
  };
}