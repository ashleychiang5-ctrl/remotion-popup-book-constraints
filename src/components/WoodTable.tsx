import React from 'react';
import {AbsoluteFill} from 'remotion';

export const WoodTable: React.FC<{children?: React.ReactNode}> = ({
  children,
}) => {
  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 70% 55% at 50% 45%, #6b4423 0%, #3d2414 45%, #1a0e08 100%)',
        overflow: 'hidden',
      }}
    >
      <AbsoluteFill
        style={{
          opacity: 0.35,
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent 0px,
            transparent 18px,
            rgba(0,0,0,0.08) 18px,
            rgba(0,0,0,0.08) 20px
          ), repeating-linear-gradient(
            0deg,
            transparent 0px,
            transparent 40px,
            rgba(255,200,120,0.03) 40px,
            rgba(255,200,120,0.03) 42px
          )`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 40%, transparent 20%, rgba(0,0,0,0.55) 75%)',
          pointerEvents: 'none',
        }}
      />
      {children}
    </AbsoluteFill>
  );
};
