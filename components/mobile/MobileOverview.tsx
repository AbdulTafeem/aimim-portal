// components/mobile/MobileOverview.tsx
'use client';

import React from 'react';
import { MotionValue } from 'framer-motion';
import { Bell, BookOpen } from 'lucide-react';
import { AnimatedNumber } from '../AnimatedNumber';
import { Ring } from '../Rings';
import { Card, GroupedList, ListRow, Badge } from '../UIComponents';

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
  wardSummaries?: { name: string; total: number; pending: number }[];
  pct: (n: number) => number;
  titleY?: MotionValue<number>;
  titleOpacity?: MotionValue<number>;
  onGoRecords: (status: string, ward?: string) => void;
  onNavigateTab: (tab: string) => void;
}

function MobileOverviewComponent({
  metrics,
  wardSummaries = [],
  pct,
  onGoRecords,
  onNavigateTab,
}: MobileOverviewProps) {
  const dmScale = Math.max(0, Math.min(1, pct(metrics.dmSent) / 100));

  const kpiCards = [
    {
      label: 'Total',
      filterStatus: 'All',
      value: metrics.total,
      dotColor: 'var(--ink-primary)',
    },
    {
      label: 'Approved',
      filterStatus: 'Approved',
      value: metrics.approved,
      dotColor: 'var(--status-ok)',
    },
    {
      label: 'Pending',
      filterStatus: 'Pending',
      value: metrics.pending,
      dotColor: 'var(--status-warn)',
    },
    {
      label: 'Rejected',
      filterStatus: 'Rejected',
      value: metrics.rejected,
      dotColor: 'var(--status-bad)',
    },
  ];

  return (
    <div className="ios-m-stack">
      {/* 2x2 Stat Card Grid */}
      <div className="ios-m-kpi-grid">
        {kpiCards.map((item) => (
          <button
            key={item.label}
            type="button"
            className="ios-m-kpi"
            onClick={() => onGoRecords(item.filterStatus)}
          >
            <span className="ios-m-kpi__top">
              <span
                className="ios-m-kpi__dot"
                style={{ backgroundColor: item.dotColor }}
                aria-hidden="true"
              />
              <span>{item.label}</span>
            </span>
            <span className="ios-m-kpi__val">
              <AnimatedNumber value={item.value} format />
            </span>
          </button>
        ))}
      </div>

      {/* Approval Rate & DM Progress Card */}
      <Card style={{ borderTop: '2px solid var(--gold)' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <div style={{ minWidth: 0 }}>
            <h2 style={{ marginBottom: 4 }}>Approval rate</h2>
            <p className="caption">
              {metrics.approved} of {metrics.total} applications approved
            </p>
            {metrics.today > 0 && (
              <p className="caption" style={{ color: 'var(--accent)', fontWeight: 600, marginTop: 4 }}>
                +{metrics.today} updated today
              </p>
            )}
          </div>
          <Ring value={metrics.approvalRate} size={72} stroke={7} />
        </div>

        <div style={{ marginTop: 16 }}>
          <div className="meter-row">
            <span>WhatsApp DMs sent</span>
            <b className="tabular-nums">
              {metrics.dmSent} / {metrics.total}
            </b>
          </div>
          <div className="bar">
            <div
              className="bar-fill"
              style={{ transform: `scaleX(${dmScale})` }}
            />
          </div>
        </div>
      </Card>

      {/* Action Queue & Electoral Rolls Quick Access */}
      <GroupedList header="Action Queue & Rolls">
        <ListRow
          leading={
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 'var(--r-md)',
                backgroundColor:
                  metrics.pendingDmsCount > 0 ? 'var(--status-warn-bg)' : 'var(--status-ok-bg)',
                color: metrics.pendingDmsCount > 0 ? 'var(--status-warn)' : 'var(--status-ok)',
                display: 'grid',
                placeItems: 'center',
                flexShrink: 0,
              }}
            >
              <Bell size={18} />
            </div>
          }
          title="Pending WhatsApp DMs"
          subtitle={
            metrics.pendingDmsCount > 0
              ? `${metrics.pendingDmsCount} applicants waiting for update`
              : 'All applicants notified'
          }
          trailing={
            metrics.pendingDmsCount > 0 ? (
              <Badge tone="pending">{metrics.pendingDmsCount}</Badge>
            ) : (
              <Badge tone="approved">Done</Badge>
            )
          }
          chevron
          onClick={() => onNavigateTab('Pending DMs')}
        />
        <ListRow
          leading={
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 'var(--r-md)',
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent)',
                display: 'grid',
                placeItems: 'center',
                flexShrink: 0,
              }}
            >
              <BookOpen size={18} />
            </div>
          }
          title="Electoral Rolls (Parts 97–122)"
          subtitle="Search Kismatpur Votes & Draft List 2026"
          trailing={<Badge tone="accent">Search</Badge>}
          chevron
          onClick={() => onNavigateTab('Rolls')}
        />
      </GroupedList>

      {/* Wards Grouped Inset List */}
      {wardSummaries.length > 0 && (
        <GroupedList header="Wards">
          {wardSummaries.map((ward) => (
            <ListRow
              key={ward.name}
              title={ward.name}
              subtitle={`${ward.total} total`}
              trailing={
                ward.pending > 0 ? (
                  <Badge tone="pending">{ward.pending} pending</Badge>
                ) : (
                  <Badge tone="neutral">0 pending</Badge>
                )
              }
              chevron
              onClick={() => onGoRecords('All', ward.name)}
            />
          ))}
        </GroupedList>
      )}
    </div>
  );
}

const MobileOverview = React.memo(MobileOverviewComponent);
export default MobileOverview;
