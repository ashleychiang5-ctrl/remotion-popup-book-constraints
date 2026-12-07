import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {OmniBox} from './OmniBox';
import {PopupCoast} from './PopupCoast';
import {SERIF} from './fonts';

export const ContrastScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const left = spring({frame, fps, config: {damping: 14}});
  const mid = spring({frame: frame - 10, fps, config: {damping: 12, stiffness: 140}});
  const right = spring({frame: frame - 16, fps, config: {damping: 14}});

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 20,
      }}
    >
      <div
        style={{
          opacity: left,
          transform: `translateX(${interpolate(left, [0, 1], [-40, 0])}px) scale(0.72)`,
          transformOrigin: 'center',
        }}
      >
        <OmniBox
          showPromptCard={false}
          label="平均水平"
          rejectMark
          paperOut={0}
        />
      </div>

      <div
        style={{
          opacity: mid,
          transform: `scale(${interpolate(mid, [0, 1], [0.5, 1])})`,
          fontFamily: SERIF,
          fontSize: 96,
          fontWeight: 900,
          color: '#e74c3c',
          textShadow: '0 4px 0 #fff, 0 8px 16px rgba(0,0,0,0.35)',
          zIndex: 10,
          marginTop: -40,
        }}
      >
        ≠
      </div>

      <div
        style={{
          opacity: right,
          transform: `translateX(${interpolate(right, [0, 1], [40, 0])}px) scale(0.55)`,
          transformOrigin: 'center',
          width: 1100,
          height: 620,
          position: 'relative',
        }}
      >
        <PopupCoast
          showTimeline
          timelineProgress={1}
          checkedTabs={3}
          showGirl={false}
        />
      </div>
    </div>
  );
};
