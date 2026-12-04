// components/desktop/DesktopPending.tsx
'use client';

import React from 'react';
import {
  CheckCircle2,
  Loader2,
  MessageCircle,
  Info,
  Phone,
  FileText,
} from 'lucide-react';
import {
  RecordItem,
  isRejected,
  getWhatsAppMessageText,
  cleanPhoneNumber,
  normalizeForm,
} from '../../lib/utils';
import { DkStatusPill, DkMemberBadge } from './DesktopShared';
import { Avatar } from '../mobile/MobileShared';
import { Badge, Button, Card, SearchField, SegmentedControl } from '../UIComponents';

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

const TEMPLATE_OPTIONS = [
  { label: 'Auto', value: 'auto' },
  { label: 'Approved', value: 'approved' },
  { label: 'Correction', value: 'rejected' },
  { label: 'Under Review', value: 'pending' },
];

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
        <h1>Pending DMs</h1>
        <p className="tabular-nums">{pendingDms.length} applicants awaiting WhatsApp status update</p>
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
          {/* Pane 1: Queue List with Ward Filter */}
          <div className="dk-split-pane" style={{ width: 320, flexShrink: 0 }}>
            <div
              style={{
                padding: 14,
                borderBottom: '1px solid var(--divider)',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="eyebrow">Queue</span>
                <Badge tone="pending">{filteredPendingDms.length}</Badge>
              </div>
              <SearchField
                value={pendingSearch}
                onChange={setPendingSearch}
                placeholder="Search applicant or ref"
                ariaLabel="Search pending DMs"
              />
              <div
                style={{
                  display: 'flex',
                  gap: 6,
                  overflowX: 'auto',
                  scrollbarWidth: 'none',
                  paddingBottom: 2,
                }}
              >
                <button
                  type="button"
                  onClick={() => setPendingWardFilter('All')}
                  style={{
                    height: 30,
                    padding: '0 12px',
                    borderRadius: 'var(--r-pill)',
                    fontSize: 12,
                    fontWeight: 480,
                    whiteSpace: 'nowrap',
                    backgroundColor:
                      pendingWardFilter === 'All' ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                    color:
                      pendingWardFilter === 'All'
                        ? 'var(--accent-periwinkle)'
                        : 'var(--ink-secondary)',
                  }}
                >
                  All ({pendingDms.length})
                </button>
                {pendingWards.map((ward) => {
                  const count = pendingDms.filter((d) => d.locality === ward).length;
                  const active = pendingWardFilter === ward;
                  return (
                    <button
                      key={ward}
                      type="button"
                      onClick={() => setPendingWardFilter(ward)}
                      style={{
                        height: 30,
                        padding: '0 12px',
                        borderRadius: 'var(--r-pill)',
                        fontSize: 12,
                        fontWeight: 480,
                        whiteSpace: 'nowrap',
                        backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                        color: active ? 'var(--accent-periwinkle)' : 'var(--ink-secondary)',
                      }}
                    >
                      {ward} ({count})
                    </button>
                  );
                })}
              </div>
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
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                      <Avatar name={item.name} size={32} />
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            fontSize: 14,
                            fontWeight: 460,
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
                    </div>
                    <DkStatusPill status={item.status} />
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Pane 2: Selected Applicant Profile */}
          <div className="dk-split-pane" style={{ width: 320, flexShrink: 0, padding: 24 }}>
            {activePendingDm ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20, height: '100%' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Avatar name={activePendingDm.name} size={44} />
                    <div style={{ minWidth: 0 }}>
                      <h2
                        style={{
                          fontSize: 18,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {activePendingDm.name}
                      </h2>
                      <div className="fine-print tabular-nums">Ref: {activePendingDm.refId}</div>
                    </div>
                  </div>
                  <div>
                    <DkStatusPill status={activePendingDm.status} />
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                    paddingTop: 16,
                    borderTop: '1px solid var(--divider)',
                    fontSize: 13,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ color: 'var(--ink-tertiary)' }}>Ward</span>
                    <span style={{ color: 'var(--ink-primary)', fontWeight: 460 }}>
                      {activePendingDm.locality}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ color: 'var(--ink-tertiary)' }}>Form Type</span>
                    <span style={{ color: 'var(--ink-primary)' }}>
                      {normalizeForm(activePendingDm.type)}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ color: 'var(--ink-tertiary)' }}>Applied</span>
                    <span className="tabular-nums" style={{ color: 'var(--ink-primary)' }}>
                      {activePendingDm.appliedDate}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <span style={{ color: 'var(--ink-tertiary)' }}>Member</span>
                    <DkMemberBadge name={activePendingDm.worker} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ color: 'var(--ink-tertiary)' }}>Phone</span>
                    <span className="tabular-nums" style={{ color: 'var(--ink-primary)' }}>
                      {cleanPhoneNumber(activePendingDm.phone).isValid
                        ? `+91 ${cleanPhoneNumber(activePendingDm.phone).cleanPhone}`
                        : activePendingDm.phone}
                    </span>
                  </div>
                </div>

                {activePendingDm.rejectReason !== '—' && isRejected(activePendingDm.status) && (
                  <div
                    style={{
                      backgroundColor: 'var(--status-bad-bg)',
                      borderRadius: 'var(--r-md)',
                      padding: 12,
                      fontSize: 13,
                      color: 'var(--status-bad)',
                    }}
                  >
                    <div className="eyebrow" style={{ color: 'var(--status-bad)', marginBottom: 4 }}>
                      Rejection Reason
                    </div>
                    {activePendingDm.rejectReason}
                  </div>
                )}

                <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {cleanPhoneNumber(activePendingDm.phone).isValid &&
                    !activePendingDm.doNotContact && (
                      <a
                        href={`tel:+91${cleanPhoneNumber(activePendingDm.phone).cleanPhone}`}
                        className="dk-btn dk-btn-secondary dk-w-full"
                      >
                        <Phone size={15} /> Call applicant
                      </a>
                    )}
                  <Button
                    type="button"
                    variant="ghost"
                    block
                    onClick={() => onViewFullRecord(activePendingDm)}
                  >
                    <FileText size={15} /> Open full record
                  </Button>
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
                  textAlign: 'center',
                  gap: 8,
                }}
              >
                <Info size={24} style={{ color: 'var(--ink-tertiary)' }} />
                <p className="caption">Select an applicant from the queue.</p>
              </div>
            )}
          </div>

          {/* Pane 3: Live WhatsApp Preview & Template Switcher */}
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
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                    paddingBottom: 16,
                    borderBottom: '1px solid var(--divider)',
                  }}
                >
                  <span className="eyebrow">Message Template</span>
                  <SegmentedControl
                    options={TEMPLATE_OPTIONS}
                    value={msgTemplate}
                    onChange={setMsgTemplate}
                    ariaLabel="WhatsApp message template"
                  />
                </div>

                {/* Live WhatsApp Message Bubble Preview */}
                <div
                  style={{
                    flex: 1,
                    overflowY: 'auto',
                    backgroundColor: 'var(--bg-page)',
                    borderRadius: 'var(--r-md)',
                    padding: 20,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-start',
                    gap: 12,
                  }}
                >
                  <div className="eyebrow">Live WhatsApp Preview</div>
                  <div
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderRadius: '16px 16px 16px 4px',
                      padding: '16px 18px',
                      maxWidth: 520,
                    }}
                  >
                    <p
                      style={{
                        whiteSpace: 'pre-line',
                        fontSize: 15,
                        lineHeight: 1.55,
                        color: 'var(--ink-primary)',
                      }}
                    >
                      {getWhatsAppMessageText(activePendingDm, msgTemplate)}
                    </p>
                    <div
                      className="fine-print"
                      style={{ textAlign: 'right', marginTop: 8 }}
                    >
                      AIMIM Bandlaguda Jagir
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    paddingTop: 16,
                    borderTop: '1px solid var(--divider)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                  }}
                >
                  {verifyingDmId === activePendingDm.id ? (
                    <Card
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        textAlign: 'center',
                        gap: 12,
                        padding: 16,
                      }}
                    >
                      <p style={{ fontWeight: 480 }}>Did the message send successfully?</p>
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
                    <div className="dk-btn-group">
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
                          'Mark sent'
                        )}
                      </Button>
                    </div>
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
                <Info size={28} style={{ color: 'var(--ink-tertiary)' }} />
                <p className="caption">
                  Select an applicant from the queue to preview and send their update.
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