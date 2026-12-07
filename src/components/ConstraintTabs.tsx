import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {SANS} from './fonts';

export const TABS = [
  {label: '世界观·故事', color: '#1abc9c', icon: 'globe'},
  {label: '时间跨度', color: '#f39c12', icon: 'hourglass'},
  {label: '时代背景', color: '#e74c3c', icon: 'calendar'},
  {label: '画面风格', color: '#3498db', icon: 'pen'},
  {label: '节奏·声音', color: '#9b59b6', icon: 'note'},
] as const;

type Props = {
  highlightIndex?: number;
  checkedCount?: number;
  startFrame?: number;
};

export const ConstraintTabs: React.FC<Props> = ({
  highlightIndex = -1,
  checkedCount = 0,
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <div
      style={{
        display: 'flex',
        gap: 14,
        justifyContent: 'center',
        alignItems: 'flex-end',
      }}
    >
      {TABS.map((tab, i) => {
        const enter = spring({
          frame: frame - startFrame - i * 4,
          fps,
          config: {damping: 14, stiffness: 130},
        });
        const lit = highlightIndex === i;
        const checked = i < checkedCount;
        const lift = lit ? -14 : 0;
        return (
          <div
            key={tab.label}
            style={{
              position: 'relative',
              background: '#fffef8',
              borderTop: `5px solid ${tab.color}`,
              border: `1px solid #ddd`,
              borderTopWidth: 5,
              borderTopColor: tab.color,
              padding: '10px 12px 10px 10px',
              minWidth: 148,
              boxShadow: lit
                ? `0 10px 20px rgba(0,0,0,0.35), 0 0 0 2px ${tab.color}`
                : '0 6px 12px rgba(0,0,0,0.28)',
              opacity: enter,
              transform: `translateY(${interpolate(enter, [0, 1], [30, 0]) + lift}px) scale(${lit ? 1.06 : 1})`,
              fontFamily: SANS,
              fontSize: 15,
              fontWeight: 700,
              color: '#222',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <TabIcon kind={tab.icon} color={tab.color} />
            <span>{tab.label}</span>
            {checked ? (
              <span
                style={{
                  position: 'absolute',
                  top: -10,
                  right: -8,
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  background: '#e74c3c',
                  color: '#fff',
                  fontSize: 14,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
                }}
              >
                ✓
              </span>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};

const TabIcon: React.FC<{kind: string; color: string}> = ({kind, color}) => {
  const size = 22;
  if (kind === 'globe') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" fill={color} />
        <ellipse cx="12" cy="12" rx="4" ry="9" fill="none" stroke="#fff" strokeWidth="1.5" />
        <line x1="3" y1="12" x2="21" y2="12" stroke="#fff" strokeWidth="1.5" />
      </svg>
    );
  }
  if (kind === 'hourglass') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24">
        <path d="M6 3h12v3l-5 6 5 6v3H6v-3l5-6L6 6V3z" fill={color} />
      </svg>
    );
  }
  if (kind === 'calendar') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24">
        <rect x="3" y="5" width="18" height="16" rx="2" fill={color} />
        <rect x="3" y="5" width="18" height="4" fill="#fff" opacity="0.35" />
      </svg>
    );
  }
  if (kind === 'pen') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24">
        <path d="M4 20l4-1 11-11-3-3L5 16l-1 4z" fill={color} />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M9 18V6l10 6-10 6z" fill={color} />
      <circle cx="7" cy="18" r="3" fill={color} />
    </svg>
  );
};
