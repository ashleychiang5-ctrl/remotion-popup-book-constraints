import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {SERIF, TYPEWRITER} from './fonts';

const COLORS = ['#3498db', '#27ae60', '#f1c40f', '#e67e22', '#e74c3c', '#9b59b6'];

export const ColorPaperStack: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const base = spring({frame, fps, config: {damping: 16}});

  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '44%',
        transform: `translate(-50%, -50%) scale(${interpolate(base, [0, 1], [0.92, 1])})`,
        opacity: interpolate(base, [0, 1], [0, 1]),
        width: 820,
        height: 400,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 60,
          top: 40,
          width: 700,
          height: 300,
          background: '#faf8f2',
          border: '4px solid #1e3a6e',
          borderRadius: 4,
          boxShadow: '0 12px 28px rgba(0,0,0,0.4)',
        }}
      />

      {COLORS.map((c, i) => {
        const s = spring({
          frame: frame - 8 - i * 5,
          fps,
          config: {damping: 14, stiffness: 120},
        });
        return (
          <div
            key={c}
            style={{
              position: 'absolute',
              left: 140,
              top: 120 + i * 10,
              width: 540,
              height: 160 - i * 4,
              background: c,
              borderRadius: 2,
              boxShadow: '0 4px 10px rgba(0,0,0,0.25)',
              opacity: s,
              transform: `translateY(${interpolate(s, [0, 1], [40, 0])}px) scale(${interpolate(s, [0, 1], [0.95, 1])})`,
              zIndex: COLORS.length - i,
            }}
          />
        );
      })}

      <div
        style={{
          position: 'absolute',
          left: -10,
          bottom: 40,
          background: '#fff',
          borderBottom: '5px solid #f1c40f',
          padding: '8px 16px',
          fontFamily: SERIF,
          fontSize: 26,
          fontWeight: 700,
          boxShadow: '3px 5px 10px rgba(0,0,0,0.25)',
        }}
      >
        我
      </div>
      <div
        style={{
          position: 'absolute',
          right: -10,
          bottom: 40,
          background: '#fff',
          borderBottom: '5px solid #2980b9',
          padding: '8px 16px',
          fontFamily: TYPEWRITER,
          fontSize: 18,
          fontWeight: 700,
          color: '#1e3a6e',
          boxShadow: '3px 5px 10px rgba(0,0,0,0.25)',
        }}
      >
        ✦ Gemini
      </div>
    </div>
  );
};
