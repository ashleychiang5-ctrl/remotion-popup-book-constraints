import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {ConstraintTabs} from './ConstraintTabs';
import {SANS} from './fonts';

export const ClosingFolder: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 14}});

  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '44%',
        width: 900,
        height: 520,
        transform: `translate(-50%, -50%) scale(${interpolate(enter, [0, 1], [0.9, 1])})`,
        opacity: interpolate(enter, [0, 1], [0, 1]),
      }}
    >
      {/* scattered papers */}
      {Array.from({length: 14}).map((_, i) => {
        const s = spring({
          frame: frame - i * 2,
          fps,
          config: {damping: 16},
        });
        const x = (i % 7) * 110 - 40;
        const y = Math.floor(i / 7) * 160 + 40 + (i % 3) * 20;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: 100,
              height: 120,
              background: '#fffef8',
              border: '1px solid #ddd',
              boxShadow: '2px 4px 8px rgba(0,0,0,0.2)',
              opacity: s * 0.9,
              transform: `rotate(${(i % 5) * 4 - 8}deg)`,
            }}
          >
            <div
              style={{
                margin: 10,
                height: 50,
                background: '#ddd',
                opacity: 0.7,
              }}
            />
            <div
              style={{
                margin: '8px 10px',
                height: 6,
                background: '#ccc',
              }}
            />
            <div
              style={{
                margin: '4px 10px',
                height: 6,
                width: '60%',
                background: '#ccc',
              }}
            />
          </div>
        );
      })}

      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 80,
          width: 420,
          height: 280,
          marginLeft: -210,
          background: '#1a2a4a',
          border: '4px solid #c9a227',
          borderRadius: 4,
          boxShadow: '0 12px 28px rgba(0,0,0,0.45)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: SANS,
          fontSize: 36,
          fontWeight: 700,
          color: '#f1c40f',
          letterSpacing: '0.12em',
        }}
      >
        视频约束手册
      </div>

      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 20,
        }}
      >
        <ConstraintTabs checkedCount={3} startFrame={6} />
      </div>
    </div>
  );
};
