// components/desktop/DesktopAnalytics.tsx
'use client';

import React from 'react';
import { Printer } from 'lucide-react';
import { DkMemberBadge } from './DesktopShared';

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
    <div className="dk-analytics">
      <div className="dk-page-header dk-flex-between">
        <div>
          <h1>Analytics</h1>
          <p>Team workload, rejections, and aging reports</p>
        </div>
        <button className="dk-btn dk-btn-secondary" onClick={() => window.print()}>
          <Printer size={18} /> Print report
        </button>
      </div>

      <div className="dk-grid">
        <div className="dk-col-4 dk-liquid dk-card">
          <div className="dk-card-header">
            <h2>Pending aging</h2>
          </div>
          <div className="dk-list-bars">
            <div className="dk-bar-row" onClick={() => onGoRecords('Pending')}>
              <div className="dk-bar-labels">
                <span>0-3 days</span>
                <span className="dk-bar-val">{metrics.aging['0-3']}</span>
              </div>
              <div className="dk-progress">
                <div
                  className="dk-progress-fill"
                  style={{
                    transform: `scaleX(${clampScale(pct(metrics.aging['0-3']) / 100)})`,
                    background: 'var(--dk-emerald)',
                  }}
                />
              </div>
            </div>

            <div className="dk-bar-row" onClick={() => onGoRecords('Pending')}>
              <div className="dk-bar-labels">
                <span>4-7 days</span>
                <span className="dk-bar-val">{metrics.aging['4-7']}</span>
              </div>
              <div className="dk-progress">
                <div
                  className="dk-progress-fill"
                  style={{
                    transform: `scaleX(${clampScale(pct(metrics.aging['4-7']) / 100)})`,
                    background: 'var(--dk-amber)',
                  }}
                />
              </div>
            </div>

            <div className="dk-bar-row" onClick={() => onGoRecords('Pending')}>
              <div className="dk-bar-labels">
                <span style={{ color: 'var(--dk-red)', fontWeight: 600 }}>8+ days</span>
                <span className="dk-bar-val" style={{ color: 'var(--dk-red)' }}>
                  {metrics.aging['8+']}
                </span>
              </div>
              <div className="dk-progress">
                <div
                  className="dk-progress-fill"
                  style={{
                    transform: `scaleX(${clampScale(pct(metrics.aging['8+']) / 100)})`,
                    background: 'var(--dk-red)',
                  }}
                />
              </div>
            </div>

            {metrics.aging.unknown > 0 && (
              <div style={{ fontSize: 12, color: 'var(--dk-ink-muted)', marginTop: 8, paddingLeft: 4 }}>
                Unknown date: {metrics.aging.unknown}
              </div>
            )}
          </div>
        </div>

        <div className="dk-col-8 dk-liquid dk-card">
          <div className="dk-card-header">
            <h2>Rejection reasons</h2>
          </div>
          <div className="dk-list-bars" style={{ maxHeight: 220, overflowY: 'auto', paddingRight: 8 }}>
            {metrics.rejectBreakdown.length === 0 && (
              <p className="dk-muted-text">No rejected applications found.</p>
            )}
            {metrics.rejectBreakdown.map(([reason, count]) => {
              const ratio = metrics.rejected > 0 ? count / metrics.rejected : 0;
              return (
                <div
                  key={reason}
                  className="dk-bar-row"
                  onClick={() => onGoRecords('Rejected', 'All', 'All', reason)}
                >
                  <div className="dk-bar-labels">
                    <span className="dk-bar-title">{reason}</span>
                    <span className="dk-bar-val">{count}</span>
                  </div>
                  <div className="dk-progress">
                    <div
                      className="dk-progress-fill"
                      style={{
                        transform: `scaleX(${clampScale(ratio)})`,
                        background: 'var(--dk-red)',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="dk-col-12 dk-liquid dk-card">
          <div className="dk-card-header">
            <h2>Team performance report</h2>
          </div>
          <div style={{ overflowX: 'auto', margin: '-12px' }}>
            <table className="dk-table dk-static-head">
              <thead>
                <tr>
                  <th style={{ background: 'transparent' }}>Member</th>
                  <th style={{ background: 'transparent', textAlign: 'center' }}>Total handled</th>
                  <th style={{ background: 'transparent', textAlign: 'center' }}>Approved</th>
                  <th style={{ background: 'transparent', textAlign: 'center' }}>Rejected</th>
                  <th style={{ background: 'transparent', textAlign: 'center' }}>Pending</th>
                  <th style={{ background: 'transparent', textAlign: 'center' }}>DMs Sent</th>
                </tr>
              </thead>
              <tbody>
                {metrics.memberReport.map(([member, stats]) => (
                  <tr key={member}>
                    <td>
                      <DkMemberBadge name={member} />
                    </td>
                    <td
                      onClick={() => onGoRecords('All', 'All', member)}
                      className="dk-mono center"
                      style={{
                        cursor: 'pointer',
                        color: 'var(--dk-emerald)',
                        textDecoration: 'underline',
                      }}
                    >
                      {stats.total}
                    </td>
                    <td
                      onClick={() => onGoRecords('Approved', 'All', member)}
                      className="dk-mono center"
                      style={{ cursor: 'pointer' }}
                    >
                      {stats.approved}
                    </td>
                    <td
                      onClick={() => onGoRecords('Rejected', 'All', member)}
                      className="dk-mono center"
                      style={{ cursor: 'pointer' }}
                    >
                      {stats.rejected}
                    </td>
                    <td
                      onClick={() => onGoRecords('Pending', 'All', member)}
                      className="dk-mono center"
                      style={{ cursor: 'pointer' }}
                    >
                      {stats.pending}
                    </td>
                    <td className="dk-mono center">{stats.dmSent}</td>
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