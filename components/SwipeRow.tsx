// components/SwipeRow.tsx
'use client';

import React, { useRef, useCallback } from 'react';
import {
  m,
  useMotionValue,
  useTransform,
  animate,
  PanInfo,
  useReducedMotion,
} from 'framer-motion';
import { MessageCircle, CheckCircle2, RotateCcw } from 'lucide-react';
import { RecordItem, cleanPhoneNumber } from '../lib/utils';

interface SwipeRowProps {
  item: RecordItem;
  onSelect: (item: RecordItem) => void;
  onWhatsApp: (item: RecordItem, e?: React.MouseEvent) => void;
  onMarkSent: (item: RecordItem, markState: boolean) => void;
  children: React.ReactNode;
}

function SwipeRowComponent({
  item,
  onSelect,
  onWhatsApp,
  onMarkSent,
  children,
}: SwipeRowProps) {
  const x = useMotionValue(0);
  const pointerDownPos = useRef<{ x: number; y: number } | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const phoneData = cleanPhoneNumber(item.phone);
  const canContact = phoneData.isValid && !item.doNotContact;

  // Reveal right-side actions as row swipes left (transform + opacity only)
  const actionsOpacity = useTransform(x, [0, -32, -110], [0, 0.7, 1]);
  const actionsScale = useTransform(x, [0, -144], [0.9, 1]);

  const snapTo = useCallback(
    (targetX: number) => {
      if (prefersReducedMotion) {
        x.set(targetX);
        return;
      }
      animate(x, targetX, {
        type: 'spring',
        stiffness: 400,
        damping: 35,
        mass: 0.85,
      });
    },
    [x, prefersReducedMotion]
  );

  const handleDragEnd = useCallback(
    (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      const currentX = x.get();
      const velocity = info.velocity.x;
      if (currentX < -54 || velocity < -420) {
        snapTo(-144);
      } else {
        snapTo(0);
      }
    },
    [x, snapTo]
  );

  const handleTap = useCallback(() => {
    if (Math.abs(x.get()) > 6) {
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

  const closeAndRun = useCallback(
    (fn: () => void) => {
      snapTo(0);
      fn();
    },
    [snapTo]
  );

  return (
    <div className="ios-swipe-row m-row-item">
      {/* Trailing iOS Swipe Actions (Revealed on Left Swipe) */}
      <m.div
        className="ios-swipe-row__actions"
        style={{
          opacity: actionsOpacity,
          scale: actionsScale,
          transformOrigin: 'right center',
        }}
        aria-hidden="true"
      >
        <button
          type="button"
          tabIndex={-1}
          disabled={!canContact}
          onClick={(e) => {
            e.stopPropagation();
            closeAndRun(() => onWhatsApp(item));
          }}
          className="ios-swipe-action ios-swipe-action--wa"
          aria-label="Send WhatsApp"
        >
          <MessageCircle size={18} />
          <span>WhatsApp</span>
        </button>

        <button
          type="button"
          tabIndex={-1}
          onClick={(e) => {
            e.stopPropagation();
            closeAndRun(() => onMarkSent(item, !item.dmSent));
          }}
          className={`ios-swipe-action ${
            item.dmSent ? 'ios-swipe-action--undo' : 'ios-swipe-action--mark'
          }`}
          aria-label={item.dmSent ? 'Undo sent' : 'Mark sent'}
        >
          {item.dmSent ? <RotateCcw size={18} /> : <CheckCircle2 size={18} />}
          <span>{item.dmSent ? 'Undo' : 'Mark Sent'}</span>
        </button>
      </m.div>

      {/* Foreground Row Surface */}
      <m.div
        drag="x"
        dragDirectionLock
        dragConstraints={{ left: -144, right: 0 }}
        dragElastic={0.14}
        onDragEnd={handleDragEnd}
        style={{ x }}
        className="ios-swipe-row__content"
        role="button"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-label={`View record for ${item.name}`}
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
      >
        {children}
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
    prev.item.type === next.item.type &&
    prev.item.appliedDate === next.item.appliedDate &&
    prev.item.worker === next.item.worker &&
    prev.item.phone === next.item.phone &&
    prev.item.doNotContact === next.item.doNotContact &&
    prev.onSelect === next.onSelect &&
    prev.onWhatsApp === next.onWhatsApp &&
    prev.onMarkSent === next.onMarkSent
  );
});

export default SwipeRow;