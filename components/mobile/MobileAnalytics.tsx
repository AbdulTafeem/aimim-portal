// components/mobile/MobileAnalytics.tsx
'use client';

import React from 'react';
import { m } from 'framer-motion';
import { GlassSurface } from '../LiquidGlass';
import { SPRING_SNAPPY, stagger } from '../../lib/motion';
import { MemberBadge } from './MobileShared';

export interface MobileAnalyticsMetrics {
  rejected: number;
  aging: { '0-3': number; '4-7': number; '8+': number; unknown: number };
  rejectBreakdown: [string, number][];
  memberReport: [
    string,
    { total: number; approved: number; rejected: number; pending: number; dmSent: number }
  ][];
}

interface MobileAnalyticsProps {
  metrics: MobileAnalyticsMetrics;
  pct: (n: number) => number;
  onGoRecords: (status: string, ward?: string, worker?: string, reject?: string) => void;
}

function MobileAnalyticsComponent({ metrics, pct, onGoRecords }: MobileAnalyticsProps) {
  const clampScale = (ratio: number) => Math.max(0, Math.min(1, ratio));

  return (
    <m.div
      key="analytics"
      initial={{ opacity: 0, y: 10, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.985 }}
      transition={SPRING_SNAPPY}
      className="m-stack"
    >
      <GlassSurface variant="card" className="m-card reveal">
        <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 16 }}>Pending aging</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div onClick={() => onGoRecords('Pending')}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 8,
                fontSize: 14,
              }}
            >
              <b style={{ color: 'var(--ink)' }}>0-3 days</b>
              <span style={{ fontWeight: 700, color: 'var(--ink-3)' }}>{metrics.aging['0-3']}</span>
            </div>
            <div className="bar">
              <div
                className="bar-fill"
                style={{
                  transform: `scaleX(${clampScale(pct(metrics.aging['0-3']) / 100)})`,
                  background: '#10b981',
                }}
              />
            </div>
          </div>

          <div onClick={() => onGoRecords('Pending')}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 8,
                fontSize: 14,
              }}
            >
              <b style={{ color: 'var(--ink)' }}>4-7 days</b>
              <span style={{ fontWeight: 700, color: 'var(--ink-3)' }}>{metrics.aging['4-7']}</span>
            </div>
            <div className="bar">
              <div
                className="bar-fill"
                style={{
                  transform: `scaleX(${clampScale(pct(metrics.aging['4-7']) / 100)})`,
                  background: '#f59e0b',
                }}
              />
            </div>
          </div>

          <div onClick={() => onGoRecords('Pending')}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 8,
                fontSize: 14,
              }}
            >
              <b style={{ color: '#ef4444' }}>8+ days</b>
              <span style={{ fontWeight: 700, color: '#ef4444' }}>{metrics.aging['8+']}</span>
            </div>
            <div className="bar">
              <div
                className="bar-fill"
                style={{
                  transform: `scaleX(${clampScale(pct(metrics.aging['8+']) / 100)})`,
                  background: '#ef4444',
                }}
              />
            </div>
          </div>

          {metrics.aging.unknown > 0 && (
            <div style={{ fontSize: 12, color: 'var(--ink-3)', fontWeight: 600, marginTop: 4 }}>
              Unknown date: {metrics.aging.unknown}
            </div>
          )}
        </div>
      </GlassSurface>

      <GlassSurface variant="card" className="m-card reveal" {...stagger(1)}>
        <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 16 }}>Rejection reasons</h2>
        {metrics.rejectBreakdown.length === 0 && <p className="muted">No rejected applications found.</p>}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {metrics.rejectBreakdown.slice(0, 5).map(([reason, count]) => {
            const ratio = metrics.rejected > 0 ? count / metrics.rejected : 0;
            return (
              <div key={reason} onClick={() => onGoRecords('Rejected', 'All', 'All', reason)}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: 8,
                    fontSize: 14,
                  }}
                >
                  <b style={{ color: 'var(--ink)', flex: 1, paddingRight: 10, lineHeight: 1.2 }}>
                    {reason}
                  </b>
                  <span style={{ fontWeight: 700, color: 'var(--ink-3)' }}>{count}</span>
                </div>
                <div className="bar">
                  <div
                    className="bar-fill"
                    style={{
                      transform: `scaleX(${clampScale(ratio)})`,
                      background: '#ef4444',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </GlassSurface>

      <GlassSurface variant="card" className="m-card reveal" {...stagger(2)}>
        <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 16 }}>Team performance</h2>
        {metrics.memberReport.length === 0 && <p className="muted">No assigned records yet.</p>}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {metrics.memberReport.map(([member, stats]) => (
            <div key={member}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 8,
                  fontWeight: 700,
                  fontSize: 14,
                }}
              >
                <MemberBadge name={member} />
                <span
                  style={{ color: 'var(--emerald)', textDecoration: 'underline', cursor: 'pointer' }}
                  onClick={() => onGoRecords('All', 'All', member)}
                >
                  {stats.total} total
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: 6,
                  fontSize: 12,
                  fontWeight: 600,
                  color: 'var(--ink-3)',
                  marginTop: 4,
                  flexWrap: 'wrap',
                }}
              >
                <span style={{ background: '#e5e7eb', padding: '4px 8px', borderRadius: 6 }}>
                  {stats.approved} App
                </span>
                <span style={{ background: '#e5e7eb', padding: '4px 8px', borderRadius: 6 }}>
                  {stats.rejected} Rej
                </span>
                <span style={{ background: '#e5e7eb', padding: '4px 8px', borderRadius: 6 }}>
                  {stats.pending} Pen
                </span>
                <span style={{ background: '#e5e7eb', padding: '4px 8px', borderRadius: 6 }}>
                  {stats.dmSent} DMs
                </span>
              </div>
            </div>
          ))}
        </div>
      </GlassSurface>
    </m.div>
  );
}

const MobileAnalytics = React.memo(MobileAnalyticsComponent);
export default MobileAnalytics;