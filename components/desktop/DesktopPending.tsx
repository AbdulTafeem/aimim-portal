// components/desktop/DesktopPending.tsx
'use client';

import React from 'react';
import {
  CheckCircle2,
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
import { Badge, Button, Card, SearchField } from '../UIComponents';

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
    <div>
      <div className="dk-page-header">
        <h1>Action desk</h1>
        <p className="tabular-nums">{pendingDms.length} applicants awaiting status updates</p>
      </div>

      {pendingDms.length === 0 && !loading ? (
        <Card
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            padding: 48,
            gap: 12,
          }}
        >
          <CheckCircle2 size={36} style={{ color: 'var(--status-ok)' }} />
          <h2>All caught up</h2>
          <p className="caption">Every applicant has received their latest status update.</p>
        </Card>
      ) : (
        <div className="dk-split-view">
          {/* Pane 1: Ward Filter List */}
          <div className="dk-split-pane" style={{ width: 240, flexShrink: 0 }}>
            <div
              style={{
                padding: '14px 16px',
                borderBottom: '1px solid var(--divider)',
                fontSize: 12,
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
                color: 'var(--ink-secondary)',
              }}
            >
              Wards
            </div>
            <div className="dk-queue-list">
              <button
                type="button"
                className={`dk-queue-item ${pendingWardFilter === 'All' ? 'is-active' : ''}`}
                style={{ width: '100%', textAlign: 'left' }}
                onClick={() => setPendingWardFilter('All')}
              >
                <span style={{ fontSize: 14, fontWeight: 600 }}>All Wards</span>
                <Badge tone="pending">{pendingDms.length}</Badge>
              </button>
              {pendingWards.map((ward) => {
                const count = pendingDms.filter((d) => d.locality === ward).length;
                return (
                  <button
                    key={ward}
                    type="button"
                    className={`dk-queue-item ${pendingWardFilter === ward ? 'is-active' : ''}`}
                    style={{ width: '100%', textAlign: 'left' }}
                    onClick={() => setPendingWardFilter(ward)}
                  >
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {ward}
                    </span>
                    <Badge tone="neutral">{count}</Badge>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pane 2: Applicant Queue */}
          <div className="dk-split-pane" style={{ width: 320, flexShrink: 0 }}>
            <div
              style={{
                padding: 12,
                borderBottom: '1px solid var(--divider)',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  Queue
                </span>
                <Badge tone="pending">{filteredPendingDms.length}</Badge>
              </div>
              <SearchField
                value={pendingSearch}
                onChange={setPendingSearch}
                placeholder="Search queue"
                ariaLabel="Search pending DMs"
              />
            </div>

            <div className="dk-queue-list">
              {filteredPendingDms.length === 0 ? (
                <div style={{ padding: 24, textAlign: 'center' }} className="caption">
                  No matches found.
                </div>
              ) : (
                filteredPendingDms.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`dk-queue-item ${activePendingDm?.id === item.id ? 'is-active' : ''}`}
                    style={{ width: '100%', textAlign: 'left' }}
                    onClick={() => setActivePendingDm(item)}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: 14,
                          fontWeight: 600,
                          color: 'var(--ink-primary)',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {item.name}
                      </div>
                      <div className="fine-print">{item.locality}</div>
                    </div>
                    <DkStatusPill status={item.status} />
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Pane 3: Message Preview & Actions */}
          <div className="dk-split-pane" style={{ flex: 1, padding: 24 }}>
            {activePendingDm ? (
              <div
                key={activePendingDm.id}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  gap: 20,
                }}
              >
                <div
                  style={{
                    paddingBottom: 16,
                    borderBottom: '1px solid var(--divider)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
                    <h2 style={{ fontSize: 24 }}>{activePendingDm.name}</h2>
                    <DkStatusPill status={activePendingDm.status} />
                  </div>
                  <div className="caption tabular-nums">
                    Ref: {activePendingDm.refId} · Ward: {activePendingDm.locality}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1, overflowY: 'auto' }}>
                  <label htmlFor="dk-pending-template" className="ios-group-header" style={{ padding: 0 }}>
                    Communication Template
                  </label>
                  <div style={{ position: 'relative' }}>
                    <select
                      id="dk-pending-template"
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
                    <p style={{ whiteSpace: 'pre-line', fontSize: 15 }}>
                      {getWhatsAppMessageText(activePendingDm, msgTemplate)}
                    </p>
                  </Card>

                  {activePendingDm.rejectReason !== '—' &&
                    isRejected(activePendingDm.status) && (
                      <Card
                        style={{
                          backgroundColor: 'var(--status-bad-bg)',
                          borderColor: 'transparent',
                          padding: 16,
                        }}
                      >
                        <div style={{ fontSize: 14, color: 'var(--status-bad)' }}>
                          <strong>Rejection Reason:</strong> {activePendingDm.rejectReason}
                        </div>
                      </Card>
                    )}
                </div>

                <div
                  style={{
                    paddingTop: 16,
                    borderTop: '1px solid var(--divider)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  {verifyingDmId === activePendingDm.id ? (
                    <Card style={{ textAlign: 'center', gap: 12 }}>
                      <p style={{ fontWeight: 600 }}>Did the message send successfully?</p>
                      <div className="dk-btn-group">
                        <Button
                          type="button"
                          variant="primary"
                          block
                          onClick={() => onExecuteDmSent(activePendingDm, true)}
                          disabled={isWritingDmId === activePendingDm.id}
                        >
                          {isWritingDmId === activePendingDm.id ? (
                            <Loader2 size={18} className="animate-spin" />
                          ) : (
                            'Yes, mark sent'
                          )}
                        </Button>
                        <Button
                          type="button"
                          variant="secondary"
                          block
                          onClick={() => setVerifyingDmId(null)}
                          disabled={isWritingDmId === activePendingDm.id}
                        >
                          Cancel
                        </Button>
                      </div>
                    </Card>
                  ) : (
                    <>
                      <Button
                        type="button"
                        variant="primary"
                        block
                        onClick={() => onTriggerWhatsApp(activePendingDm)}
                        disabled={
                          activePendingDm.doNotContact ||
                          !cleanPhoneNumber(activePendingDm.phone).isValid
                        }
                      >
                        <MessageCircle size={18} /> Open in WhatsApp
                      </Button>
                      <div className="dk-btn-group">
                        <Button
                          type="button"
                          variant="secondary"
                          block
                          onClick={() => onExecuteDmSent(activePendingDm, true)}
                          disabled={isWritingDmId === activePendingDm.id}
                        >
                          {isWritingDmId === activePendingDm.id ? (
                            <Loader2 size={18} className="animate-spin" />
                          ) : (
                            'Mark sent manually'
                          )}
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          block
                          onClick={() => onViewFullRecord(activePendingDm)}
                        >
                          View full record
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ) : (
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 12,
                  textAlign: 'center',
                }}
              >
                <Info size={28} style={{ color: 'var(--ink-secondary)' }} />
                <p className="caption">
                  Select an applicant from the queue to review and send their update.
                </p>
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