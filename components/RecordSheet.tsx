// components/RecordSheet.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { m, AnimatePresence, useDragControls } from 'framer-motion';
import { X, MessageCircle, Phone, CheckCircle2, Copy, RotateCcw, Loader2, ChevronDown } from 'lucide-react';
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
import { backdropVariants, sheetVariants, SPRING_BOUNCY } from '../lib/motion';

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
  const waLink = canContact ? `https://wa.me/91${phoneData.cleanPhone}?text=${waMessage}` : '#';

  const isWriting = isWritingDmId === item.id;

  const appr = isApproved(item.status);
  const rej = isRejected(item.status);
  let statusBg = 'var(--warn-bg)',
    statusCol = 'var(--warn)',
    statusBorder = 'var(--warn-line)',
    statusText = 'Pending',
    StatusIcon = null;
  if (appr) {
    statusBg = 'var(--ok-bg)';
    statusCol = 'var(--ok)';
    statusBorder = 'var(--ok-line)';
    statusText = 'Approved';
    StatusIcon = CheckCircle2;
  } else if (rej) {
    statusBg = 'var(--bad-bg)';
    statusCol = 'var(--bad)';
    statusBorder = 'var(--bad-line)';
    statusText = 'Rejected';
    StatusIcon = X;
  }

  const sheetContent = (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        pointerEvents: 'auto',
      }}
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop (Real blur #3 of max 4) */}
      <m.div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(15,23,42,0.48)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
          zIndex: 1,
        }}
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={onClose}
      />

      {/* Sheet Container */}
      <m.div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          maxHeight: '90dvh',
          background: '#ffffff',
          borderRadius: '32px 32px 0 0',
          boxShadow: '0 -10px 40px rgba(0,0,0,0.22)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
        variants={sheetVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        drag="y"
        dragControls={dragControls}
        dragListener={false}
        dragConstraints={{ top: 0 }}
        dragElastic={0.28}
        onDragEnd={(_, info) => {
          if (info.velocity.y > 200 || info.offset.y > 100) onClose();
        }}
      >
        {/* Header / Grabber Area */}
        <div
          style={{
            padding: '20px 24px 14px',
            flexShrink: 0,
            touchAction: 'none',
            borderBottom: '1px solid #e5e7eb',
            position: 'relative',
            background: '#ffffff',
          }}
          onPointerDown={(e) => dragControls.start(e)}
        >
          <div
            style={{
              width: 44,
              height: 5,
              borderRadius: 99,
              background: '#cbd5e1',
              margin: '0 auto 16px',
            }}
          />

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: 16,
            }}
          >
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  marginBottom: 8,
                  flexWrap: 'wrap',
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '4px 10px',
                    borderRadius: 99,
                    fontSize: 11,
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    background: statusBg,
                    color: statusCol,
                    border: `1px solid ${statusBorder}`,
                  }}
                >
                  {StatusIcon && <StatusIcon size={12} />} {statusText}
                </span>
                {item.isDuplicate && (
                  <span
                    style={{
                      padding: '2px 6px',
                      borderRadius: 4,
                      fontSize: 10,
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      background: 'var(--warn-bg)',
                      color: 'var(--warn)',
                      border: '1px solid var(--warn-line)',
                    }}
                  >
                    Dup
                  </span>
                )}
                {item.doNotContact && (
                  <span
                    style={{
                      padding: '2px 6px',
                      borderRadius: 4,
                      fontSize: 10,
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      background: 'var(--bad-bg)',
                      color: 'var(--bad)',
                      border: '1px solid var(--bad-line)',
                    }}
                  >
                    DNC
                  </span>
                )}
              </div>
              <h3
                style={{
                  fontSize: 24,
                  lineHeight: 1.15,
                  fontWeight: 900,
                  color: 'var(--ink)',
                  margin: 0,
                }}
              >
                {item.name}
              </h3>
              <p
                className="font-mono"
                style={{ marginTop: 4, color: 'var(--ink-3)', fontWeight: 700, fontSize: 13 }}
              >
                {formatRef(item.refId)}
              </p>
            </div>

            <button
              onClick={onClose}
              className="icon-btn"
              aria-label="Close"
              style={{ width: 36, height: 36, minWidth: 36, minHeight: 36, borderRadius: '50%' }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            overscrollBehavior: 'contain',
            padding: '16px 20px',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          <div className="info-grid" style={{ marginBottom: 20 }}>
            <div className="info">
              <small>Ward</small>
              <b>{item.locality}</b>
            </div>
            <div className="info">
              <small>Form</small>
              <b>{normalizeForm(item.type)}</b>
            </div>
            <div className="info">
              <small>Applied</small>
              <b>{item.appliedDate}</b>
            </div>
            <div className="info">
              <small>Member</small>
              <b>{item.worker}</b>
            </div>

            {/* Contact Box */}
            <div
              className="info wide"
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <div>
                <small>Phone Number</small>
                <b className="font-mono" style={{ fontSize: 15 }}>
                  {phoneData.isValid
                    ? `+91 ${phoneData.cleanPhone.slice(0, 5)} ${phoneData.cleanPhone.slice(5)}`
                    : item.phone || '—'}
                </b>
              </div>
              {phoneData.isValid && (
                <button
                  onClick={copyPhone}
                  className="icon-btn"
                  style={{ width: 38, height: 38, minWidth: 38, minHeight: 38, borderRadius: 10 }}
                >
                  {copied ? <CheckCircle2 size={18} color="var(--ok)" /> : <Copy size={18} />}
                </button>
              )}
            </div>

            {/* Rejection / Remarks */}
            {rej && item.rejectReason && item.rejectReason !== '—' && (
              <div className="info wide" style={{ background: 'var(--bad-bg)', borderColor: 'var(--bad-line)' }}>
                <small style={{ color: 'var(--bad)' }}>Rejection Reason</small>
                <b style={{ color: 'var(--bad)' }}>{item.rejectReason}</b>
              </div>
            )}

            {item.remarks && item.remarks !== '—' && (
              <div className="info wide">
                <small>Remarks</small>
                <b>{item.remarks}</b>
              </div>
            )}

            {/* Animated DM Tracking Badge */}
            {item.dmSent && (
              <m.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={SPRING_BOUNCY}
                className="info wide"
                style={{
                  background: 'var(--ok-bg)',
                  borderColor: 'var(--ok-line)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <m.div
                  initial={{ scale: 0.5, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={SPRING_BOUNCY}
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    background: '#fff',
                    display: 'grid',
                    placeItems: 'center',
                    color: 'var(--ok)',
                  }}
                >
                  <CheckCircle2 size={18} />
                </m.div>
                <div>
                  <small style={{ color: 'var(--ok)' }}>DM Sent Successfully</small>
                  <b style={{ color: 'var(--ok)' }}>
                    By {item.dmSentBy || 'Team'} · {item.dmSentAt || 'Recently'}
                  </b>
                </div>
              </m.div>
            )}
          </div>

          {/* Template Selector */}
          <label className="label-sm">Communication Template</label>
          <div className="select" style={{ marginBottom: 16 }}>
            <select
              value={msgTemplate}
              onChange={(e) => setMsgTemplate(e.target.value)}
              style={{ width: '100%', height: 48 }}
            >
              <option value="auto">Auto-Detect Status</option>
              <option value="approved">Approval Announcement</option>
              <option value="rejected">Correction Request</option>
              <option value="pending">Review Underway Update</option>
            </select>
            <ChevronDown size={20} />
          </div>

          <div
            className="preview"
            style={{
              margin: 0,
              padding: 16,
              borderRadius: 16,
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
            }}
          >
            <span className="eyebrow" style={{ display: 'block', marginBottom: 6 }}>
              Message Preview
            </span>
            <p
              style={{
                whiteSpace: 'pre-line',
                fontSize: 14,
                color: 'var(--ink)',
                margin: 0,
                lineHeight: 1.5,
              }}
            >
              {getWhatsAppMessageText(item, msgTemplate)}
            </p>
          </div>
        </div>

        {/* Sticky Action Bar */}
        <div
          style={{
            padding: '14px 20px calc(16px + env(safe-area-inset-bottom, 0px))',
            borderTop: '1px solid #e5e7eb',
            background: '#ffffff',
            flexShrink: 0,
          }}
        >
          <AnimatePresence mode="wait">
            {showVerification ? (
              <m.div
                key="verify"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                <div style={{ textAlign: 'center', fontWeight: 800, color: 'var(--ink)', fontSize: 14 }}>
                  Did the message send successfully?
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button
                    onClick={() => setShowVerification(false)}
                    disabled={isWriting}
                    className="btn btn-secondary"
                    style={{ flex: 1, height: 48, fontSize: 14 }}
                  >
                    Not yet
                  </button>
                  <button
                    onClick={() => handleMarkSent(true)}
                    disabled={isWriting}
                    className="btn btn-primary"
                    style={{ flex: 1, height: 48, fontSize: 14 }}
                  >
                    {isWriting ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <>
                        <CheckCircle2 size={18} /> Mark sent
                      </>
                    )}
                  </button>
                </div>
              </m.div>
            ) : (
              <m.div
                key="actions"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                <div style={{ display: 'flex', gap: 10 }}>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      if (!canContact) {
                        e.preventDefault();
                        return;
                      }
                      setShowVerification(true);
                    }}
                    className={`btn ${canContact ? 'btn-primary' : 'is-disabled'}`}
                    style={{ flex: 2, height: 50, fontSize: 15 }}
                  >
                    <MessageCircle size={18} /> WhatsApp
                  </a>

                  <a
                    href={canContact ? `tel:+91${phoneData.cleanPhone}` : '#'}
                    className={`btn ${canContact ? '' : 'is-disabled'}`}
                    style={{
                      flex: 1,
                      height: 50,
                      color: canContact ? '#2563eb' : '#9ca3af',
                      borderColor: canContact ? '#bfdbfe' : '#d1d5db',
                      background: canContact ? '#eff6ff' : '#e5e7eb',
                      fontSize: 15,
                    }}
                  >
                    <Phone size={18} /> Call
                  </a>
                </div>

                <button
                  onClick={() => handleMarkSent(!item.dmSent)}
                  disabled={isWriting}
                  className="btn btn-block"
                  style={{
                    height: 44,
                    fontSize: 13,
                    background: item.dmSent ? 'var(--warn-bg)' : '#f9fafb',
                    color: item.dmSent ? 'var(--warn)' : 'var(--ink)',
                    borderColor: item.dmSent ? 'var(--warn-line)' : '#d1d5db',
                  }}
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
                </button>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </m.div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(sheetContent, document.body) : null;
}