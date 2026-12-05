// components/desktop/DesktopAnalytics.tsx
'use client';

import React from 'react';
import { Printer } from 'lucide-react';
import { DkMemberBadge } from './DesktopShared';
import { DkRing } from '../Rings';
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

  const totals = metrics.memberReport.reduce(
    (acc, [, s]) => {
      acc.total += s.total;
      acc.approved += s.approved;
      acc.dmSent += s.dmSent;
      return acc;
    },
    { total: 0, approved: 0, dmSent: 0 }
  );

  const totalPending =
    metrics.aging['0-3'] + metrics.aging['4-7'] + metrics.aging['8+'] + metrics.aging.unknown;
  const approvalRate = totals.total > 0 ? Math.round((totals.approved / totals.total) * 100) : 0;
  const dmCompletionRate = totals.total > 0 ? Math.round((totals.dmSent / totals.total) * 100) : 0;

  return (
    <div>
      <div className="dk-page-header dk-flex-between">
        <div>
          <h1>Analytics</h1>
          <p>Approval velocity, pending aging, rejection causes, and team performance</p>
        </div>
        <Button type="button" variant="secondary" onClick={() => window.print()}>
          <Printer size={16} /> Print report
        </Button>
      </div>

      <div className="dk-grid">
        {/* Completion Rings */}
        <div className="dk-col-4 dk-card" style={{ justifyContent: 'space-between', minHeight: 256 }}>
          <div className="dk-card-header" style={{ marginBottom: 8 }}>
            <h2>Completion rates</h2>
            <span className="eyebrow tabular-nums">{totals.total} total</span>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-around',
              gap: 16,
              padding: '12px 0',
              flex: 1,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
              <DkRing value={approvalRate} size={116} stroke={9} />
              <span className="caption">Approval rate</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
              <DkRing value={dmCompletionRate} size={116} stroke={9} />
              <span className="caption">DM outreach</span>
            </div>
          </div>
        </div>

        {/* Pending Aging */}
        <div className="dk-col-4 dk-card" style={{ justifyContent: 'space-between', minHeight: 256 }}>
          <div>
            <div className="dk-card-header" style={{ marginBottom: 12 }}>
              <h2>Pending aging</h2>
              <span className="eyebrow tabular-nums">{totalPending} pending</span>
            </div>
            <div className="dk-list-bars">
              {[
                { label: '0–3 days', count: metrics.aging['0-3'], color: 'var(--status-ok)' },
                { label: '4–7 days', count: metrics.aging['4-7'], color: 'var(--status-warn)' },
                { label: '8+ days overdue', count: metrics.aging['8+'], color: 'var(--status-bad)' },
              ].map((b) => (
                <button
                  key={b.label}
                  type="button"
                  className="dk-bar-row"
                  style={{ textAlign: 'left', width: '100%' }}
                  onClick={() => onGoRecords('Pending')}
                >
                  <div className="dk-bar-labels">
                    <span style={{ fontWeight: b.label.startsWith('8+') ? 480 : 400 }}>{b.label}</span>
                    <span className="tabular-nums" style={{ fontWeight: 480 }}>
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
            </div>
          </div>

          {metrics.aging.unknown > 0 && (
            <div className="fine-print tabular-nums" style={{ paddingTop: 8 }}>
              Unknown date: {metrics.aging.unknown}
            </div>
          )}
        </div>

        {/* Rejection Reasons */}
        <div className="dk-col-4 dk-card" style={{ justifyContent: 'space-between', minHeight: 256 }}>
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            <div className="dk-card-header" style={{ marginBottom: 12 }}>
              <h2>Rejection reasons</h2>
              <span className="eyebrow tabular-nums">{metrics.rejected} rejected</span>
            </div>
            <div className="dk-list-bars" style={{ maxHeight: 176, overflowY: 'auto' }}>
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
                      <span
                        style={{
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          maxWidth: '75%',
                        }}
                      >
                        {reason}
                      </span>
                      <span className="tabular-nums" style={{ fontWeight: 480 }}>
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
        </div>

        {/* Team Performance Table */}
        <div className="dk-col-12 dk-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '20px 24px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2>Team performance</h2>
            <span className="eyebrow tabular-nums">{metrics.memberReport.length} members</span>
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
                        color: 'var(--accent-periwinkle)',
                        fontWeight: 480,
                      }}
                    >
                      {stats.total}
                    </td>
                    <td
                      onClick={() => onGoRecords('Approved', 'All', member)}
                      className="tabular-nums"
                      style={{ textAlign: 'center', cursor: 'pointer', color: 'var(--status-ok)' }}
                    >
                      {stats.approved}
                    </td>
                    <td
                      onClick={() => onGoRecords('Rejected', 'All', member)}
                      className="tabular-nums"
                      style={{ textAlign: 'center', cursor: 'pointer', color: 'var(--status-bad)' }}
                    >
                      {stats.rejected}
                    </td>
                    <td
                      onClick={() => onGoRecords('Pending', 'All', member)}
                      className="tabular-nums"
                      style={{ textAlign: 'center', cursor: 'pointer', color: 'var(--status-warn)' }}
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