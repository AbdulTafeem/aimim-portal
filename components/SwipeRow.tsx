'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, animate, PanInfo } from 'framer-motion';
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

export default function SwipeRow({ item, onSelect, onWhatsApp, onMarkSent, children }: SwipeRowProps) {
const x = useMotionValue(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerDownPos = useRef<{ x: number; y: number } | null>(null);
  const phoneData = cleanPhoneNumber(item.phone);  const canContact = phoneData.isValid && !item.doNotContact;

  const handleDragEnd = (e: any, info: PanInfo) => {
    const currentX = x.get();
    const velocity = info.velocity.x;
    let targetX = 0;

    // Thresholds for opening - Apple Mail style
    if (currentX > 50 || velocity > 500) {
      targetX = canContact ? 140 : 0; // Open left (WhatsApp + Call)
    } else if (currentX < -50 || velocity < -500) {
      targetX = -80; // Open right (Mark Sent)
    }

animate(x, targetX, { type: 'spring', damping: 26, stiffness: 320, mass: 0.9 });
  };

  const handleTap = () => {
    // If the menu is swiped open, close it instead of opening the details sheet.
    if (Math.abs(x.get()) > 5) {
      animate(x, 0, { type: 'spring', damping: 26, stiffness: 320, mass: 0.9 });
    } else {
      onSelect(item); // Open detail sheet
    }
  };  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleTap();
    }
  };

  const closeAndAction = (action: () => void) => {
    animate(x, 0, { type: 'spring', damping: 26, stiffness: 320, mass: 0.9 });
    action();
  };

  return (
    <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 24, marginBottom: 12 }} ref={containerRef}>
      
      {/* Background Actions Layer */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(226, 232, 240, 0.5)', borderRadius: 24 }}>
        
        {/* Left Actions: WhatsApp + Call */}
        <div style={{ display: 'flex', height: '100%', alignItems: 'center' }}>
          <button
            onClick={(e) => { e.stopPropagation(); closeAndAction(() => onWhatsApp(item)); }}
            disabled={!canContact}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: 70, height: '100%', color: '#0f7a56', background: 'transparent', border: 'none', opacity: canContact ? 1 : 0.4, cursor: canContact ? 'pointer' : 'default', padding: 0 }}
            aria-label="WhatsApp"
            tabIndex={-1}
          >
            <MessageCircle size={22} style={{ marginBottom: 4 }} />
            <span style={{ fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em' }}>WhatsApp</span>
          </button>
          
          <a
            href={canContact ? `tel:+91${phoneData.cleanPhone}` : '#'}
            onClick={(e) => {
              e.stopPropagation();
              if (!canContact) e.preventDefault();
              else animate(x, 0);
            }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: 70, height: '100%', color: '#2563eb', background: 'transparent', textDecoration: 'none', opacity: canContact ? 1 : 0.4, pointerEvents: canContact ? 'auto' : 'none', padding: 0 }}
            aria-label="Call"
            tabIndex={-1}
          >
            <Phone size={22} style={{ marginBottom: 4 }} />
            <span style={{ fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Call</span>
          </a>
        </div>

        {/* Right Action: Mark Sent / Undo */}
        <div style={{ display: 'flex', height: '100%', alignItems: 'center' }}>
          <button
            onClick={(e) => { e.stopPropagation(); closeAndAction(() => onMarkSent(item, !item.dmSent)); }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: 80, height: '100%', color: item.dmSent ? '#d97706' : '#0f7a56', background: 'transparent', border: 'none', cursor: 'pointer', padding: 0 }}
            aria-label={item.dmSent ? "Undo Sent" : "Mark Sent"}
            tabIndex={-1}
          >
            {item.dmSent ? <RotateCcw size={22} style={{ marginBottom: 4 }} /> : <CheckCircle2 size={22} style={{ marginBottom: 4 }} />}
            <span style={{ fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{item.dmSent ? "Undo" : "Mark Sent"}</span>
          </button>
        </div>
      </div>

{/* Swipeable Foreground Row - Event handlers shifted here */}
      <motion.div
        drag="x"
        dragDirectionLock
        dragConstraints={{ left: -80, right: canContact ? 140 : 0 }}
        dragElastic={0.2}
        onDragEnd={handleDragEnd}
        style={{ x, position: 'relative', zIndex: 10, width: '100%', touchAction: 'pan-y', cursor: 'pointer' }}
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
      </motion.div>    </div>
  );
}