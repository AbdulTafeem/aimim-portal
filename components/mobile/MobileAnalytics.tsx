// components/mobile/MobileAnalytics.tsx
'use client';

import React, { useMemo } from 'react';
import { ChevronRight } from 'lucide-react';
import { AnimatedNumber } from '../AnimatedNumber';
import { Card, GroupedList, ListRow, Badge } from '../UIComponents';
import { Avatar } from './MobileShared';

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

function MobileAnalyticsComponent({
  metrics,
  pct,
  onGoRecords,
}: MobileAnalyticsProps) {
  const clampScale = (ratio: number) => Math.max(0, Math.min(1, ratio));

  const totalPendingAged = useMemo(
    () =>
      metrics.aging['0-3'] +
      metrics.aging['4-7'] +
      metrics.aging['8+'] +
      metrics.aging.unknown,
    [metrics.aging]
  );

  const agingBuckets = [
    {
      key: '0-3',
      label: '0–3 days',
      count: metrics.aging['0-3'],
      color: 'var(--status-ok)',
    },
    {
      key: '4-7',
      label: '4–7 days',
      count: metrics.aging['4-7'],
      color: 'var(--status-warn)',
    },
    {
      key: '8+',
      label: '8+ days overdue',
      count: metrics.aging['8+'],
      color: 'var(--status-bad)',
    },
  ];

  return (
    <div className="ios-m-stack">
      {/* 1. Apple Health-Style Pending Aging Card */}
      <Card>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: 12,
            marginBottom: 4,
          }}
        >
          <h3>Pending aging</h3>
          <button
            type="button"
            onClick={() => onGoRecords('Pending')}
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: 'var(--accent)',
              minHeight: 44,
              padding: '0 4px',
            }}
          >
            View all
          </button>
        </div>

        <div
          style={{
            fontSize: 34,
            fontWeight: 600,
            lineHeight: 1.1,
            letterSpacing: '-0.374px',
            color: 'var(--ink-primary)',
            marginBottom: 16,
          }}
          className="tabular-nums"
        >
          <AnimatedNumber value={totalPendingAged} format />{' '}
          <span
            style={{
              fontSize: 14,
              fontWeight: 400,
              letterSpacing: '-0.224px',
              color: 'var(--ink-secondary)',
            }}
          >
            pending review
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {agingBuckets.map((bucket) => (
            <button
              key={bucket.key}
              type="button"
              onClick={() => onGoRecords('Pending')}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
                textAlign: 'left',
                width: '100%',
                minHeight: 44,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: 14,
                }}
              >
                <span
                  style={{
                    fontWeight: bucket.key === '8+' ? 600 : 400,
                    color:
                      bucket.key === '8+' ? 'var(--status-bad)' : 'var(--ink-primary)',
                  }}
                >
                  {bucket.label}
                </span>
                <span
                  className="tabular-nums"
                  style={{
                    fontWeight: 600,
                    color:
                      bucket.key === '8+' ? 'var(--status-bad)' : 'var(--ink-secondary)',
                  }}
                >
                  {bucket.count}
                </span>
              </div>
              <div className="bar">
                <div
                  className="bar-fill"
                  style={{
                    transform: `scaleX(${clampScale(pct(bucket.count) / 100)})`,
                    backgroundColor: bucket.color,
                  }}
                />
              </div>
            </button>
          ))}

          {metrics.aging.unknown > 0 && (
            <p className="fine-print tabular-nums">
              Unknown applied date: {metrics.aging.unknown}
            </p>
          )}
        </div>
      </Card>

      {/* 2. Rejection Reasons Card */}
      <Card>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: 12,
            marginBottom: 4,
          }}
        >
          <h3>Rejection reasons</h3>
          <button
            type="button"
            onClick={() => onGoRecords('Rejected')}
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: 'var(--accent)',
              minHeight: 44,
              padding: '0 4px',
            }}
          >
            View all
          </button>
        </div>

        <div
          style={{
            fontSize: 34,
            fontWeight: 600,
            lineHeight: 1.1,
            letterSpacing: '-0.374px',
            color: 'var(--ink-primary)',
            marginBottom: 16,
          }}
          className="tabular-nums"
        >
          <AnimatedNumber value={metrics.rejected} format />{' '}
          <span
            style={{
              fontSize: 14,
              fontWeight: 400,
              letterSpacing: '-0.224px',
              color: 'var(--ink-secondary)',
            }}
          >
            rejected total
          </span>
        </div>

        {metrics.rejectBreakdown.length === 0 ? (
          <p className="caption">No rejected applications found.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {metrics.rejectBreakdown.slice(0, 6).map(([reason, count]) => {
              const ratio = metrics.rejected > 0 ? count / metrics.rejected : 0;
              return (
                <button
                  key={reason}
                  type="button"
                  onClick={() => onGoRecords('Rejected', 'All', 'All', reason)}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                    textAlign: 'left',
                    width: '100%',
                    minHeight: 44,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: 12,
                      fontSize: 14,
                    }}
                  >
                    <span
                      style={{
                        color: 'var(--ink-primary)',
                        flex: 1,
                        lineHeight: 1.35,
                      }}
                    >
                      {reason}
                    </span>
                    <span
                      className="tabular-nums"
                      style={{
                        fontWeight: 600,
                        color: 'var(--ink-secondary)',
                        flexShrink: 0,
                      }}
                    >
                      {count}
                    </span>
                  </div>
                  <div className="bar">
                    <div
                      className="bar-fill"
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
        )}
      </Card>

      {/* 3. Team Performance Grouped Inset List */}
      <GroupedList header="Team Performance">
        {metrics.memberReport.length === 0 ? (
          <ListRow title="No assigned records" subtitle="Records will appear once synced" />
        ) : (
          metrics.memberReport.map(([member, stats]) => (
            <ListRow
              key={member}
              leading={<Avatar name={member} size={36} />}
              title={member}
              subtitle={`${stats.approved} approved · ${stats.pending} pending · ${stats.rejected} rejected · ${stats.dmSent} DMs`}
              trailing={<Badge tone="accent">{stats.total}</Badge>}
              chevron
              onClick={() => onGoRecords('All', 'All', member)}
            />
          ))
        )}
      </GroupedList>
    </div>
  );
}

const MobileAnalytics = React.memo(MobileAnalyticsComponent);
export default MobileAnalytics;