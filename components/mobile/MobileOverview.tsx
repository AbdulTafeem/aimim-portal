// components/mobile/MobileOverview.tsx
'use client';

import React from 'react';
import { m, MotionValue } from 'framer-motion';
import { GlassSurface } from '../LiquidGlass';
import { AnimatedNumber } from '../AnimatedNumber';
import { Ring } from '../Rings';
import { SPRING_SNAPPY, stagger } from '../../lib/motion';
import { todayLabel, greetingFor } from './MobileShared';

export interface MobileMetricsSummary {
  total: number;
  approved: number;
  rejected: number;
  pending: number;
  dmSent: number;
  today: number;
  approvalRate: number;
  pendingDmsCount: number;
}

interface MobileOverviewProps {
  firstName: string;
  metrics: MobileMetricsSummary;
  pct: (n: number) => number;
  titleY: MotionValue<number>;
  titleOpacity: MotionValue<number>;
  onGoRecords: (status: string) => void;
  onNavigateTab: (tab: string) => void;
}

function MobileOverviewComponent({
  firstName,
  metrics,
  pct,
  titleY,
  titleOpacity,
  onGoRecords,
  onNavigateTab,
}: MobileOverviewProps) {
  const dmScale = Math.max(0, Math.min(1, pct(metrics.dmSent) / 100));

  return (
    <m.div
      key="overview"
      initial={{ opacity: 0, y: 10, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.985 }}
      transition={SPRING_SNAPPY}
      className="m-stack"
    >
      <m.div style={{ y: titleY, opacity: titleOpacity }} className="m-greet">
        <p className="eyebrow">{todayLabel()}</p>
        <h1 className="m-title">
          {greetingFor()},<br />
          {firstName}.
        </h1>
      </m.div>

      <GlassSurface variant="card" className="m-card reveal">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <p className="eyebrow text-emerald-600">Constituency total</p>
          <Ring value={metrics.approvalRate} size={64} stroke={7} />
        </div>
        <h2 className="m-total">
          <AnimatedNumber value={metrics.total} /> <small>apps</small>
        </h2>
        <div className="meter-row" style={{ marginTop: '8px' }}>
          <span>DMs sent</span>
          <b>
            {metrics.dmSent} of {metrics.total}
          </b>
        </div>
        <div className="bar" style={{ background: 'rgba(15,23,42,0.1)' }}>
          <div
            className="bar-fill"
            style={{ transform: `scaleX(${dmScale})`, background: '#0f7a56' }}
          />
        </div>
      </GlassSurface>

      <div className="m-tiles">
        {[
          { label: 'Approved', val: metrics.approved, col: '#10b981' },
          { label: 'Pending', val: metrics.pending, col: '#f59e0b' },
          { label: 'Rejected', val: metrics.rejected, col: '#ef4444' },
        ].map((k, i) => (
          <GlassSurface
            key={k.label}
            variant="card"
            interactive
            className="m-tile reveal"
            {...stagger(1 + i)}
            onClick={() => onGoRecords(k.label)}
          >
            <span className="label">
              <span
                style={{
                  display: 'inline-block',
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: k.col,
                }}
              />{' '}
              {k.label}
            </span>
            <span className="value num">
              <AnimatedNumber value={k.val} />
            </span>
          </GlassSurface>
        ))}
      </div>

      <div className="m-duo">
        <GlassSurface variant="card" className="m-card reveal" {...stagger(4)}>
          <p className="eyebrow">Added today</p>
          <p className="big num">
            <AnimatedNumber value={metrics.today} />
          </p>
        </GlassSurface>
        <GlassSurface
          variant="card"
          interactive
          className={`m-card reveal ${metrics.pendingDmsCount !== 0 ? 'is-alert' : ''}`}
          {...stagger(5)}
          onClick={() => onNavigateTab('Pending DMs')}
        >
          <p
            className="eyebrow"
            style={{ color: metrics.pendingDmsCount !== 0 ? 'var(--bad)' : 'var(--ink-3)' }}
          >
            Action req.
          </p>
          <p className="big num">
            <AnimatedNumber value={metrics.pendingDmsCount} />
          </p>
          <span className="link" style={{ color: '#0f7a56' }}>
            Review →
          </span>
        </GlassSurface>
      </div>
    </m.div>
  );
}

const MobileOverview = React.memo(MobileOverviewComponent);
export default MobileOverview;