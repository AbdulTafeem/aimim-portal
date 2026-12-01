// components/RecordSheet.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { m, AnimatePresence, useDragControls } from 'framer-motion';
import {
  X,
  MessageCircle,
  Phone,
  CheckCircle2,
  Copy,
  RotateCcw,
  Loader2,
  ChevronDown,
} from 'lucide-react';
import {
  RecordItem,
  cleanPhoneNumber,
  normalizeForm,
  isRejected,
  isApproved,
  getWhatsAppMessageText,
  formatRef,
} from '../lib/utils';
import { useModalLock, useHistoryModal } from '../lib/hooks';
import { backdropVariants, sheetVariants } from '../lib/motion';
import {
  Badge,
  Button,
  IconButton,
  GroupedList,
  ListRow,
  Card,
} from './UIComponents';

interface RecordSheetProps {
  item: RecordItem | null;
  onClose: () => void;
  onMarkSent: (item: RecordItem, markState: boolean) => void;
  isWritingDmId: string | null;
}

export default function RecordSheet({
  item,
  onClose,
  onMarkSent,
  isWritingDmId,
}: RecordSheetProps) {
  const [mounted, setMounted] = useState(false);
  const dragControls = useDragControls();
  const [msgTemplate, setMsgTemplate] = useState('auto');
  const [showVerification, setShowVerification] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useModalLock(!!item);
  useHistoryModal(!!item, onClose);

  useEffect(() => {
    if (item) {
      setShowVerification(false);
      setMsgTemplate('auto');
      setCopied(false);
    }
  }, [item]);

  const copyPhone = () => {
    if (!item) return;
    const { cleanPhone } = cleanPhoneNumber(item.phone);
    if (cleanPhone) {
      navigator.clipboard.writeText(cleanPhone);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleMarkSent = (markState: boolean) => {
    if (item) onMarkSent(item, markState);
    setShowVerification(false);
  };

  if (!item || !mounted) return null;

  const phoneData = cleanPhoneNumber(item.phone);
  const canContact = phoneData.isValid && !item.doNotContact;
  const waMessage = encodeURIComponent(getWhatsAppMessageText(item, msgTemplate));
  const waLink = canContact
    ? `https://wa.me/91${phoneData.cleanPhone}?text=${waMessage}`
    : '#';

  const isWriting = isWritingDmId === item.id;
  const appr = isApproved(item.status);
  const rej = isRejected(item.status);

  const statusTone = appr ? 'approved' : rej ? 'rejected' : 'pending';
  const statusText = appr ? 'Approved' : rej ? 'Rejected' : 'Pending';

  const formattedPhone = phoneData.isValid
    ? `+91 ${phoneData.cleanPhone.slice(0, 5)} ${phoneData.cleanPhone.slice(5)}`
    : item.phone || '—';

  const sheetContent = (
    <div
      className="ios-sheet-root"
      style={{ zIndex: 99999 }}
      role="dialog"
      aria-modal="true"
      aria-label={`Record details for ${item.name}`}
    >
      {/* Plain dark backdrop (zero blur, keeps mobile blur budget <= 2) */}
      <m.div
        className="ios-sheet-backdrop"
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={onClose}
      />

      {/* iOS Bottom Sheet Panel */}
      <m.div
        className="ios-sheet-panel"
        variants={sheetVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        drag="y"
        dragControls={dragControls}
        dragListener={false}
        dragConstraints={{ top: 0 }}
        dragElastic={0.22}
        onDragEnd={(_, info) => {
          if (info.offset.y > 120 || info.velocity.y > 500) {
            onClose();
          }
        }}
      >
        {/* Drag Handle + Header */}
        <div
          className="ios-sheet-grabber-area"
          onPointerDown={(e) => dragControls.start(e)}
        >
          <div className="ios-sheet-grabber" />
        </div>

        <div
          className="ios-sheet-header"
          onPointerDown={(e) => dragControls.start(e)}
          style={{ alignItems: 'flex-start' }}
        >
          <div style={{ minWidth: 0, flex: 1 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                marginBottom: 6,
                flexWrap: 'wrap',
              }}
            >
              <Badge tone={statusTone}>{statusText}</Badge>
              {item.isDuplicate && <Badge tone="pending">Duplicate</Badge>}
              {item.doNotContact && <Badge tone="rejected">Do Not Contact</Badge>}
            </div>
            <h2
              style={{
                fontSize: 21,
                fontWeight: 600,
                lineHeight: 1.24,
                letterSpacing: '-0.224px',
                color: 'var(--ink-primary)',
                margin: 0,
              }}
            >
              {item.name}
            </h2>
            <p
              className="caption tabular-nums"
              style={{ marginTop: 2 }}
            >
              Ref: {formatRef(item.refId)}
            </p>
          </div>

          <IconButton label="Close record details" onClick={onClose}>
            <X size={18} />
          </IconButton>
        </div>

        {/* Scrollable Body */}
        <div className="ios-sheet-body">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Grouped Key-Value Rows */}
            <GroupedList header="Application Details">
              <ListRow
                title="Ward"
                trailing={
                  <span style={{ fontSize: 17, color: 'var(--ink-secondary)' }}>
                    {item.locality}
                  </span>
                }
              />
              <ListRow
                title="Form Type"
                trailing={
                  <span style={{ fontSize: 17, color: 'var(--ink-secondary)' }}>
                    {normalizeForm(item.type)}
                  </span>
                }
              />
              <ListRow
                title="Applied Date"
                trailing={
                  <span
                    className="tabular-nums"
                    style={{ fontSize: 17, color: 'var(--ink-secondary)' }}
                  >
                    {item.appliedDate}
                  </span>
                }
              />
              <ListRow
                title="Assigned Member"
                trailing={
                  <span style={{ fontSize: 17, color: 'var(--ink-secondary)' }}>
                    {item.worker}
                  </span>
                }
              />
              <ListRow
                title="Phone"
                subtitle={formattedPhone}
                trailing={
                  phoneData.isValid ? (
                    <IconButton label="Copy phone number" onClick={copyPhone}>
                      {copied ? (
                        <CheckCircle2 size={18} style={{ color: 'var(--status-ok)' }} />
                      ) : (
                        <Copy size={18} />
                      )}
                    </IconButton>
                  ) : undefined
                }
              />
            </GroupedList>

            {/* Rejection Reason / Remarks / DM Tracking */}
            {(rej && item.rejectReason && item.rejectReason !== '—') ||
            (item.remarks && item.remarks !== '—') ||
            item.dmSent ? (
              <GroupedList header="Status & Notes">
                {rej && item.rejectReason && item.rejectReason !== '—' && (
                  <ListRow
                    title={
                      <span style={{ color: 'var(--status-bad)' }}>
                        Rejection Reason
                      </span>
                    }
                    subtitle={item.rejectReason}
                  />
                )}
                {item.remarks && item.remarks !== '—' && (
                  <ListRow title="Remarks" subtitle={item.remarks} />
                )}
                {item.dmSent && (
                  <ListRow
                    leading={
                      <CheckCircle2
                        size={20}
                        style={{ color: 'var(--status-ok)', flexShrink: 0 }}
                      />
                    }
                    title="WhatsApp DM Sent"
                    subtitle={`By ${item.dmSentBy || 'Team'} · ${item.dmSentAt || 'Recently'}`}
                  />
                )}
              </GroupedList>
            ) : null}

            {/* Message Template & Preview */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <label htmlFor="sheet-msg-template" className="ios-group-header">
                Message Template
              </label>
              <div style={{ position: 'relative' }}>
                <select
                  id="sheet-msg-template"
                  value={msgTemplate}
                  onChange={(e) => setMsgTemplate(e.target.value)}
                  style={{
                    width: '100%',
                    height: 44,
                    minHeight: 44,
                    padding: '0 40px 0 14px',
                    borderRadius: 'var(--r-md)',
                    border: '1px solid var(--hairline)',
                    backgroundColor: 'var(--bg-page)',
                    color: 'var(--ink-primary)',
                    fontSize: 17,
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
                  size={18}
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

              <Card style={{ backgroundColor: 'var(--bg-page)' }}>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    color: 'var(--ink-secondary)',
                    marginBottom: 6,
                  }}
                >
                  Preview
                </div>
                <p
                  style={{
                    whiteSpace: 'pre-line',
                    fontSize: 14,
                    lineHeight: 1.43,
                    letterSpacing: '-0.224px',
                    color: 'var(--ink-primary)',
                    margin: 0,
                  }}
                >
                  {getWhatsAppMessageText(item, msgTemplate)}
                </p>
              </Card>
            </div>
          </div>
        </div>

        {/* Sticky Bottom Actions Above Safe Area */}
        <div className="ios-sheet-footer">
          <AnimatePresence mode="wait">
            {showVerification ? (
              <m.div
                key="verify"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
              >
                <div
                  style={{
                    textAlign: 'center',
                    fontSize: 14,
                    fontWeight: 600,
                    color: 'var(--ink-primary)',
                  }}
                >
                  Did the message send successfully?
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Button
                    type="button"
                    variant="secondary"
                    block
                    disabled={isWriting}
                    onClick={() => setShowVerification(false)}
                  >
                    Not yet
                  </Button>
                  <Button
                    type="button"
                    variant="primary"
                    block
                    disabled={isWriting}
                    onClick={() => handleMarkSent(true)}
                  >
                    {isWriting ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <>
                        <CheckCircle2 size={18} /> Mark sent
                      </>
                    )}
                  </Button>
                </div>
              </m.div>
            ) : (
              <m.div
                key="actions"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
              >
                <div style={{ display: 'flex', gap: 8 }}>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-disabled={!canContact}
                    onClick={(e) => {
                      if (!canContact) {
                        e.preventDefault();
                        return;
                      }
                      setShowVerification(true);
                    }}
                    className={`ios-btn ios-btn--primary ${
                      !canContact ? 'is-disabled' : ''
                    }`}
                    style={{
                      flex: 2,
                      opacity: canContact ? 1 : 0.45,
                      pointerEvents: canContact ? 'auto' : 'none',
                    }}
                  >
                    <MessageCircle size={18} /> WhatsApp
                  </a>

                  <a
                    href={canContact ? `tel:+91${phoneData.cleanPhone}` : '#'}
                    aria-disabled={!canContact}
                    onClick={(e) => {
                      if (!canContact) e.preventDefault();
                    }}
                    className="ios-btn ios-btn--secondary"
                    style={{
                      flex: 1,
                      opacity: canContact ? 1 : 0.45,
                      pointerEvents: canContact ? 'auto' : 'none',
                    }}
                  >
                    <Phone size={18} /> Call
                  </a>
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  block
                  disabled={isWriting}
                  onClick={() => handleMarkSent(!item.dmSent)}
                >
                  {isWriting ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : item.dmSent ? (
                    <>
                      <RotateCcw size={16} /> Undo DM Sent status
                    </>
                  ) : (
                    'Mark as sent manually'
                  )}
                </Button>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </m.div>
    </div>
  );

  return typeof document !== 'undefined'
    ? createPortal(sheetContent, document.body)
    : null;
}