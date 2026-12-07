import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const FONT =
  '"Noto Serif CJK SC", "Source Han Serif SC", "Noto Sans SC", "Songti SC", serif';

export const Subtitle: React.FC<{text: string; delay?: number}> = ({
  text,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - delay;
  const enter = spring({
    frame: local,
    fps,
    config: {damping: 16, stiffness: 120},
  });
  const opacity = interpolate(local, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const y = interpolate(enter, [0, 1], [24, 0]);

  if (local < 0) return null;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 56,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 50,
        opacity,
        transform: `translateY(${y}px)`,
      }}
    >
      <div
        style={{
          position: 'relative',
          background: '#f7f4ee',
          color: '#1a1a1a',
          fontFamily: FONT,
          fontSize: 36,
          fontWeight: 700,
          padding: '14px 36px',
          boxShadow: '0 6px 18px rgba(0,0,0,0.35)',
          clipPath:
            'polygon(2% 0%, 98% 2%, 100% 18%, 99% 82%, 97% 100%, 3% 98%, 0% 80%, 1% 20%)',
          maxWidth: 1400,
          textAlign: 'center',
          letterSpacing: '0.04em',
        }}
      >
        {text}
      </div>
    </div>
  );
};
