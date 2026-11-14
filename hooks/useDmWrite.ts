// hooks/useDmWrite.ts
'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { RecordItem } from '../lib/utils';
import { API_SCRIPT_URL } from './useDashboardData';

interface UseDmWriteOptions {
  sessionToken: string;
  activeIdentity: string;
  setData: React.Dispatch<React.SetStateAction<RecordItem[]>>;
  fetchData: (silent?: boolean) => Promise<RecordItem[] | null>;
  triggerToast: (message: string, type: 'success' | 'error', item?: RecordItem) => void;
  onOptimisticRecordUpdate?: (id: string, patch: Partial<RecordItem> | RecordItem) => void;
  onAfterDesktopMarkSent?: (markedItemId: string) => void;
}

export function useDmWrite({
  sessionToken,
  activeIdentity,
  setData,
  fetchData,
  triggerToast,
  onOptimisticRecordUpdate,
  onAfterDesktopMarkSent,
}: UseDmWriteOptions) {
  const [isWritingDmId, setIsWritingDmId] = useState<string | null>(null);
  const verifyTimersRef = useRef<Record<string, NodeJS.Timeout>>({});

  useEffect(() => {
    return () => {
      Object.values(verifyTimersRef.current).forEach(clearTimeout);
    };
  }, []);

  const executeDmSentWrite = useCallback(
    async (item: RecordItem, markState: boolean) => {
      if (isWritingDmId) return;
      const sentBy = activeIdentity || 'Unassigned';
      const originalItem = { ...item };

      setIsWritingDmId(item.id);

      const patch: Partial<RecordItem> = {
        dmSent: markState,
        dmSentBy: markState ? sentBy : undefined,
        dmSentAt: markState ? 'Just now' : undefined,
      };

      // Optimistic UI Update
      setData((prev) => prev.map((d) => (d.id === item.id ? { ...d, ...patch } : d)));
      onOptimisticRecordUpdate?.(item.id, patch);

      try {
        const payload = {
          key: sessionToken,
          rowIndex: item.rowIndex,
          nameCheck: item.name,
          phoneCheck: item.phone,
          action: markState ? 'MARK_SENT' : 'CLEAR_SENT',
          sentBy: markState ? sentBy : '',
          dmSentValue: markState ? 'YES' : '',
        };

        const res = await fetch(API_SCRIPT_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);

        const json = await res.json();
        if (json.status !== 'success') throw new Error(json.message || 'Update failed');

        triggerToast(markState ? 'Marked as sent in Sheet' : 'DM status cleared', 'success');

        if (markState) {
          onAfterDesktopMarkSent?.(item.id);
        }

        // Memory-safe Verification Polling
        const verifyTimeouts = [2000, 5000, 10000];
        const pollVerification = (attemptIndex: number) => {
          if (attemptIndex >= verifyTimeouts.length) {
            fetchData(true).then((finalCheck) => {
              const finalItem = finalCheck ? finalCheck.find((d) => d.id === item.id) : null;
              if (finalItem && finalItem.dmSent !== markState) {
                setData((prev) => prev.map((d) => (d.id === item.id ? finalItem : d)));
                onOptimisticRecordUpdate?.(item.id, finalItem);
                triggerToast('Sheet did not update, please retry.', 'error');
              }
            });
            return;
          }

          verifyTimersRef.current[item.id] = setTimeout(async () => {
            const freshData = await fetchData(true);
            if (freshData) {
              const updatedItem = freshData.find((d) => d.id === item.id);
              if (updatedItem && updatedItem.dmSent === markState) return;
            }
            pollVerification(attemptIndex + 1);
          }, verifyTimeouts[attemptIndex]);
        };

        pollVerification(0);
      } catch {
        setData((prev) => prev.map((d) => (d.id === item.id ? originalItem : d)));
        onOptimisticRecordUpdate?.(item.id, originalItem);
        triggerToast('Network error! Could not update Google Sheet. Please retry.', 'error');
      } finally {
        setIsWritingDmId(null);
      }
    },
    [
      activeIdentity,
      sessionToken,
      setData,
      fetchData,
      triggerToast,
      isWritingDmId,
      onOptimisticRecordUpdate,
      onAfterDesktopMarkSent,
    ]
  );

  return {
    isWritingDmId,
    executeDmSentWrite,
  };
}