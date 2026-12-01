// components/desktop/DesktopAnalytics.tsx
'use client';

import React from 'react';
import { Printer } from 'lucide-react';
import { DkMemberBadge } from './DesktopShared';
import { Button } from '../UIComponents';

export interface DesktopAnalyticsMetrics {
  rejected: number;
  aging: { '0-3': number; '4-7': number; '8+': number; unknown: number };
  rejectBreakdown: [string, number][];
  memberReport: [
    string,
    { total: number; approved: number; rejected: number; pending: number; dmSent: number }
  ][];
}

interface DesktopAnalyticsProps {
  metrics: DesktopAnalyticsMetrics;
  pct: (n: number) => number;
  onGoRecords: (status: string, ward?: string, worker?: string, reject?: string) => void;
}

function DesktopAnalyticsComponent({ metrics, pct, onGoRecords }: DesktopAnalyticsProps) {
  const clampScale = (v: number) => Math.max(0, Math.min(1, v));

  return (
    <div>
      <div className="dk-page-header dk-flex-between">
        <div>
          <h1>Analytics</h1>
          <p>Team workload, rejection breakdown, and pending aging</p>
        </div>
        <Button type="button" variant="utility" onClick={() => window.print()}>
          <Printer size={16} /> Print report
        </Button>
      </div>

      <div className="dk-grid">
        {/* Pending Aging */}
        <div className="dk-col-4 dk-card">
          <div className="dk-card-header">
            <h2>Pending aging</h2>
          </div>
          <div className="dk-list-bars">
            {[
              { label: '0–3 days', count: metrics.aging['0-3'], color: 'var(--status-ok)' },
              { label: '4–7 days', count: metrics.aging['4-7'], color: 'var(--status-warn)' },
              { label: '8+ days', count: metrics.aging['8+'], color: 'var(--status-bad)' },
            ].map((b) => (
              <button
                key={b.label}
                type="button"
                className="dk-bar-row"
                style={{ textAlign: 'left', width: '100%' }}
                onClick={() => onGoRecords('Pending')}
              >
                <div className="dk-bar-labels">
                  <span style={{ fontWeight: b.label === '8+ days' ? 600 : 400 }}>{b.label}</span>
                  <span className="tabular-nums" style={{ fontWeight: 600 }}>
                    {b.count}
                  </span>
                </div>
                <div className="dk-progress">
                  <div
                    className="dk-progress-fill"
                    style={{
                      transform: `scaleX(${clampScale(pct(b.count) / 100)})`,
                      backgroundColor: b.color,
                    }}
                  />
                </div>
              </button>
            ))}

            {metrics.aging.unknown > 0 && (
              <div className="fine-print tabular-nums">Unknown date: {metrics.aging.unknown}</div>
            )}
          </div>
        </div>

        {/* Rejection Reasons */}
        <div className="dk-col-8 dk-card">
          <div className="dk-card-header">
            <h2>Rejection reasons</h2>
          </div>
          <div className="dk-list-bars" style={{ maxHeight: 240, overflowY: 'auto' }}>
            {metrics.rejectBreakdown.length === 0 && (
              <p className="caption">No rejected applications found.</p>
            )}
            {metrics.rejectBreakdown.map(([reason, count]) => {
              const ratio = metrics.rejected > 0 ? count / metrics.rejected : 0;
              return (
                <button
                  key={reason}
                  type="button"
                  className="dk-bar-row"
                  style={{ textAlign: 'left', width: '100%' }}
                  onClick={() => onGoRecords('Rejected', 'All', 'All', reason)}
                >
                  <div className="dk-bar-labels">
                    <span>{reason}</span>
                    <span className="tabular-nums" style={{ fontWeight: 600 }}>
                      {count}
                    </span>
                  </div>
                  <div className="dk-progress">
                    <div
                      className="dk-progress-fill"
                      style={{
                        transform: `scaleX(${clampScale(ratio)})`,
                        backgroundColor: 'var(--status-bad)',
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Team Performance Table */}
        <div className="dk-col-12 dk-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '20px 24px 16px' }}>
            <h2 style={{ fontSize: 21 }}>Team performance report</h2>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="dk-table dk-static-head">
              <thead>
                <tr>
                  <th>Member</th>
                  <th style={{ textAlign: 'center' }}>Total handled</th>
                  <th style={{ textAlign: 'center' }}>Approved</th>
                  <th style={{ textAlign: 'center' }}>Rejected</th>
                  <th style={{ textAlign: 'center' }}>Pending</th>
                  <th style={{ textAlign: 'center' }}>DMs Sent</th>
                </tr>
              </thead>
              <tbody>
                {metrics.memberReport.map(([member, stats]) => (
                  <tr key={member} style={{ cursor: 'default' }}>
                    <td>
                      <DkMemberBadge name={member} />
                    </td>
                    <td
                      onClick={() => onGoRecords('All', 'All', member)}
                      className="tabular-nums"
                      style={{
                        textAlign: 'center',
                        cursor: 'pointer',
                        color: 'var(--accent)',
                        fontWeight: 600,
                      }}
                    >
                      {stats.total}
                    </td>
                    <td
                      onClick={() => onGoRecords('Approved', 'All', member)}
                      className="tabular-nums"
                      style={{ textAlign: 'center', cursor: 'pointer' }}
                    >
                      {stats.approved}
                    </td>
                    <td
                      onClick={() => onGoRecords('Rejected', 'All', member)}
                      className="tabular-nums"
                      style={{ textAlign: 'center', cursor: 'pointer' }}
                    >
                      {stats.rejected}
                    </td>
                    <td
                      onClick={() => onGoRecords('Pending', 'All', member)}
                      className="tabular-nums"
                      style={{ textAlign: 'center', cursor: 'pointer' }}
                    >
                      {stats.pending}
                    </td>
                    <td className="tabular-nums" style={{ textAlign: 'center' }}>
                      {stats.dmSent}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

const DesktopAnalytics = React.memo(DesktopAnalyticsComponent);
export default DesktopAnalytics;