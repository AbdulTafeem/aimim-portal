// components/SwipeRow.tsx
'use client';

import React, { useRef, useCallback } from 'react';
import { m, useMotionValue, useTransform, animate, PanInfo, useReducedMotion } from 'framer-motion';
import { MessageCircle, Phone, CheckCircle2, RotateCcw } from 'lucide-react';
import { RecordItem, cleanPhoneNumber } from '../lib/utils';
import { GlassSurface } from './LiquidGlass';

interface SwipeRowProps {
  item: RecordItem;
  onSelect: (item: RecordItem) => void;
  onWhatsApp: (item: RecordItem, e?: React.MouseEvent) => void;
  onMarkSent: (item: RecordItem, markState: boolean) => void;
  children: React.ReactNode;
}

function SwipeRowComponent({ item, onSelect, onWhatsApp, onMarkSent, children }: SwipeRowProps) {
  const x = useMotionValue(0);
  const pointerDownPos = useRef<{ x: number; y: number } | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const phoneData = cleanPhoneNumber(item.phone);
  const canContact = phoneData.isValid && !item.doNotContact;

  // Transform-driven action icon reveal (GPU-only)
  const leftOpacity = useTransform(x, [0, 35, 110], [0, 0.65, 1]);
  const leftScale = useTransform(x, [0, 140], [0.85, 1]);
  const rightOpacity = useTransform(x, [0, -25, -65], [0, 0.65, 1]);
  const rightScale = useTransform(x, [0, -80], [0.85, 1]);

  const snapTo = useCallback(
    (targetX: number) => {
      if (prefersReducedMotion) {
        x.set(targetX);
        return;
      }
      animate(x, targetX, { type: 'spring', damping: 28, stiffness: 360, mass: 0.85 });
    },
    [x, prefersReducedMotion]
  );

  const handleDragEnd = useCallback(
    (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      const currentX = x.get();
      const velocity = info.velocity.x;
      let targetX = 0;

      if (currentX > 48 || velocity > 450) {
        targetX = canContact ? 140 : 0;
      } else if (currentX < -44 || velocity < -450) {
        targetX = -80;
      }

      snapTo(targetX);
    },
    [x, canContact, snapTo]
  );

  const handleTap = useCallback(() => {
    if (Math.abs(x.get()) > 5) {
      snapTo(0);
    } else {
      onSelect(item);
    }
  }, [x, snapTo, onSelect, item]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleTap();
      }
    },
    [handleTap]
  );

  const closeAndAction = useCallback(
    (action: () => void) => {
      snapTo(0);
      action();
    },
    [snapTo]
  );

  return (
    <div
      className="m-row-item"
      style={{ position: 'relative', overflow: 'hidden', borderRadius: 24, marginBottom: 12 }}
    >
      {/* Background Actions Layer */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(226, 232, 240, 0.65)',
          borderRadius: 24,
        }}
      >
        {/* Left Actions: WhatsApp + Call */}
        <m.div
          style={{
            display: 'flex',
            height: '100%',
            alignItems: 'center',
            opacity: leftOpacity,
            scale: leftScale,
            transformOrigin: 'left center',
          }}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              closeAndAction(() => onWhatsApp(item));
            }}
            disabled={!canContact}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              width: 70,
              height: '100%',
              color: '#0f7a56',
              background: 'transparent',
              border: 'none',
              opacity: canContact ? 1 : 0.4,
              cursor: canContact ? 'pointer' : 'default',
              padding: 0,
            }}
            aria-label="WhatsApp"
            tabIndex={-1}
          >
            <MessageCircle size={22} style={{ marginBottom: 4 }} />
            <span style={{ fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              WhatsApp
            </span>
          </button>

          <a
            href={canContact ? `tel:+91${phoneData.cleanPhone}` : '#'}
            onClick={(e) => {
              e.stopPropagation();
              if (!canContact) e.preventDefault();
              else snapTo(0);
            }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              width: 70,
              height: '100%',
              color: '#2563eb',
              background: 'transparent',
              textDecoration: 'none',
              opacity: canContact ? 1 : 0.4,
              pointerEvents: canContact ? 'auto' : 'none',
              padding: 0,
            }}
            aria-label="Call"
            tabIndex={-1}
          >
            <Phone size={22} style={{ marginBottom: 4 }} />
            <span style={{ fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Call
            </span>
          </a>
        </m.div>

        {/* Right Action: Mark Sent / Undo */}
        <m.div
          style={{
            display: 'flex',
            height: '100%',
            alignItems: 'center',
            opacity: rightOpacity,
            scale: rightScale,
            transformOrigin: 'right center',
          }}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              closeAndAction(() => onMarkSent(item, !item.dmSent));
            }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              width: 80,
              height: '100%',
              color: item.dmSent ? '#d97706' : '#0f7a56',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
            }}
            aria-label={item.dmSent ? 'Undo Sent' : 'Mark Sent'}
            tabIndex={-1}
          >
            {item.dmSent ? (
              <RotateCcw size={22} style={{ marginBottom: 4 }} />
            ) : (
              <CheckCircle2 size={22} style={{ marginBottom: 4 }} />
            )}
            <span style={{ fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {item.dmSent ? 'Undo' : 'Mark Sent'}
            </span>
          </button>
        </m.div>
      </div>

      {/* Swipeable Foreground Row */}
      <m.div
        drag="x"
        dragDirectionLock
        dragConstraints={{ left: -80, right: canContact ? 140 : 0 }}
        dragElastic={0.18}
        onDragEnd={handleDragEnd}
        style={{
          x,
          position: 'relative',
          zIndex: 10,
          width: '100%',
          touchAction: 'pan-y',
          cursor: 'pointer',
        }}
      >
        <GlassSurface
          as="div"
          variant="card"
          onPointerDown={(e: React.PointerEvent) => {
            pointerDownPos.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerUp={(e: React.PointerEvent) => {
            if (!pointerDownPos.current) return;
            const dx = Math.abs(e.clientX - pointerDownPos.current.x);
            const dy = Math.abs(e.clientY - pointerDownPos.current.y);
            pointerDownPos.current = null;
            if (dx < 6 && dy < 6) {
              handleTap();
            }
          }}
          onPointerCancel={() => {
            pointerDownPos.current = null;
          }}
          className="m-row lg-scrim"
          style={{ marginBottom: 0, width: '100%', borderRadius: 24 }}
          role="button"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-label={`View record for ${item.name}`}
        >
          {children}
        </GlassSurface>
      </m.div>
    </div>
  );
}

const SwipeRow = React.memo(SwipeRowComponent, (prev, next) => {
  return (
    prev.item.id === next.item.id &&
    prev.item.name === next.item.name &&
    prev.item.refId === next.item.refId &&
    prev.item.status === next.item.status &&
    prev.item.dmSent === next.item.dmSent &&
    prev.item.locality === next.item.locality &&
    prev.item.worker === next.item.worker &&
    prev.item.phone === next.item.phone &&
    prev.item.doNotContact === next.item.doNotContact &&
    prev.onSelect === next.onSelect &&
    prev.onWhatsApp === next.onWhatsApp &&
    prev.onMarkSent === next.onMarkSent
  );
});

export default SwipeRow;