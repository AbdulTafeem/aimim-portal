// components/desktop/DesktopPending.tsx
'use client';

import React from 'react';
import {
  ShieldCheck,
  Search,
  X,
  ChevronDown,
  Loader2,
  MessageCircle,
  Info,
} from 'lucide-react';
import {
  RecordItem,
  isRejected,
  getWhatsAppMessageText,
  cleanPhoneNumber,
} from '../../lib/utils';
import { DkStatusPill } from './DesktopShared';

interface DesktopPendingProps {
  pendingDms: RecordItem[];
  pendingWards: string[];
  filteredPendingDms: RecordItem[];
  loading: boolean;
  pendingSearch: string;
  setPendingSearch: (v: string) => void;
  pendingWardFilter: string;
  setPendingWardFilter: (v: string) => void;
  activePendingDm: RecordItem | null;
  setActivePendingDm: (item: RecordItem) => void;
  msgTemplate: string;
  setMsgTemplate: (v: string) => void;
  verifyingDmId: string | null;
  setVerifyingDmId: (v: string | null) => void;
  isWritingDmId: string | null;
  onExecuteDmSent: (item: RecordItem, markState: boolean) => Promise<void>;
  onTriggerWhatsApp: (item: RecordItem, e?: React.MouseEvent) => void;
  onViewFullRecord: (item: RecordItem) => void;
}

function DesktopPendingComponent({
  pendingDms,
  pendingWards,
  filteredPendingDms,
  loading,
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
  onExecuteDmSent,
  onTriggerWhatsApp,
  onViewFullRecord,
}: DesktopPendingProps) {
  return (
    <div className="dk-pending">
      <div className="dk-page-header">
        <h1>Action desk</h1>
        <p>{pendingDms.length} applicants waiting for status updates</p>
      </div>

      {pendingDms.length === 0 && !loading ? (
        <div className="dk-empty-state dk-liquid">
          <div className="dk-empty-icon" style={{ color: 'var(--dk-emerald)' }}>
            <ShieldCheck size={36} />
          </div>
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
              <div
                className={`dk-queue-item ${pendingWardFilter === 'All' ? 'is-active' : ''}`}
                onClick={() => setPendingWardFilter('All')}
              >
                <div className="dk-queue-info">
                  <b>All Wards</b>
                </div>
                <span className="dk-badge dk-badge-warn">{pendingDms.length}</span>
              </div>
              {pendingWards.map((ward) => {
                const count = pendingDms.filter((d) => d.locality === ward).length;
                return (
                  <div
                    key={ward}
                    className={`dk-queue-item ${pendingWardFilter === ward ? 'is-active' : ''}`}
                    onClick={() => setPendingWardFilter(ward)}
                  >
                    <div className="dk-queue-info">
                      <b>{ward}</b>
                    </div>
                    <span className="dk-badge dk-badge-warn">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="dk-split-left dk-liquid dk-pane-list">
            <div
              className="dk-split-header"
              style={{ flexDirection: 'column', alignItems: 'stretch', gap: 12 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3>Queue</h3>
                <span className="dk-badge dk-badge-warn">{filteredPendingDms.length} pending</span>
              </div>
              <div className="dk-search-box" style={{ maxWidth: '100%' }}>
                <Search size={16} />
                <input
                  type="text"
                  placeholder="Search..."
                  value={pendingSearch}
                  onChange={(e) => setPendingSearch(e.target.value)}
                  style={{ height: 36, fontSize: 13 }}
                />
                {pendingSearch && (
                  <button className="dk-clear-btn" onClick={() => setPendingSearch('')}>
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>
            <div className="dk-queue-list">
              {filteredPendingDms.length === 0 ? (
                <div style={{ padding: 24, textAlign: 'center', color: 'var(--dk-ink-muted)' }}>
                  No matches found.
                </div>
              ) : (
                filteredPendingDms.map((item) => (
                  <div
                    key={item.id}
                    className={`dk-queue-item ${activePendingDm?.id === item.id ? 'is-active' : ''}`}
                    onClick={() => setActivePendingDm(item)}
                  >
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
                    <p>{getWhatsAppMessageText(activePendingDm, msgTemplate)}</p>
                  </div>

                  {activePendingDm.rejectReason !== '—' &&
                    isRejected(activePendingDm.status) && (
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
                        <button
                          className="dk-btn dk-btn-primary"
                          onClick={() => onExecuteDmSent(activePendingDm, true)}
                          disabled={isWritingDmId === activePendingDm.id}
                        >
                          {isWritingDmId === activePendingDm.id ? (
                            <Loader2 size={18} className="animate-spin" />
                          ) : (
                            'Yes, mark sent'
                          )}
                        </button>
                        <button
                          className="dk-btn dk-btn-secondary"
                          onClick={() => setVerifyingDmId(null)}
                          disabled={isWritingDmId === activePendingDm.id}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <button
                        className="dk-btn dk-btn-primary dk-w-full"
                        style={{ height: 44, borderRadius: 10 }}
                        onClick={() => onTriggerWhatsApp(activePendingDm)}
                        disabled={
                          activePendingDm.doNotContact ||
                          !cleanPhoneNumber(activePendingDm.phone).isValid
                        }
                      >
                        <MessageCircle size={20} /> Open in WhatsApp
                      </button>
                      <div className="dk-btn-group" style={{ marginTop: 16 }}>
                        <button
                          className="dk-btn dk-btn-secondary dk-w-full"
                          onClick={() => onExecuteDmSent(activePendingDm, true)}
                          disabled={isWritingDmId === activePendingDm.id}
                        >
                          {isWritingDmId === activePendingDm.id ? (
                            <Loader2 size={18} className="animate-spin" />
                          ) : (
                            'Mark sent manually'
                          )}
                        </button>
                        <button
                          className="dk-btn dk-btn-secondary dk-w-full"
                          onClick={() => onViewFullRecord(activePendingDm)}
                        >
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
}

const DesktopPending = React.memo(DesktopPendingComponent);
export default DesktopPending;