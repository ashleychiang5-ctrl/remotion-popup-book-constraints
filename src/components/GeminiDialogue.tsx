import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {SERIF, TYPEWRITER} from './fonts';

export const GeminiDialogue: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const page = spring({frame, fps, config: {damping: 16}});
  const leftBubble = spring({
    frame: frame - 10,
    fps,
    config: {damping: 12, stiffness: 140},
  });
  const rightBubble = spring({
    frame: frame - 20,
    fps,
    config: {damping: 12, stiffness: 140},
  });
  const leftBubble2 = spring({
    frame: frame - 35,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '42%',
        transform: `translate(-50%, -50%) scale(${interpolate(page, [0, 1], [0.9, 1])})`,
        opacity: interpolate(page, [0, 1], [0, 1]),
        width: 900,
        height: 420,
      }}
    >
      {/* open page */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: 80,
          width: 740,
          height: 260,
          background: '#faf8f2',
          border: '4px solid #1e3a6e',
          borderRadius: 4,
          boxShadow: '0 12px 28px rgba(0,0,0,0.4)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: '50%',
            height: 3,
            background: '#1e3a6e',
            opacity: 0.5,
          }}
        />
      </div>

      {/* Me */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 40,
          transform: `scale(${leftBubble})`,
          transformOrigin: 'bottom center',
        }}
      >
        <Bubble color="#2aa9a0" icon="globe" />
        <div style={{height: 10}} />
        <div
          style={{
            opacity: interpolate(leftBubble2, [0, 1], [0, 1]),
            transform: `scale(${leftBubble2}) translateY(${interpolate(leftBubble2, [0, 1], [20, 0])}px)`,
          }}
        >
          <Bubble color="#c0392b" icon="calendar" />
        </div>
        <Nameplate text="我" accent="#f1c40f" handwritten />
      </div>

      {/* Gemini */}
      <div
        style={{
          position: 'absolute',
          right: 0,
          top: 60,
          transform: `scale(${rightBubble})`,
          transformOrigin: 'bottom center',
        }}
      >
        <Bubble color="#e67e22" icon="hourglass" />
        <Nameplate text="✦ Gemini" accent="#2980b9" />
      </div>
    </div>
  );
};

const Bubble: React.FC<{color: string; icon: 'globe' | 'hourglass' | 'calendar'}> = ({
  color,
  icon,
}) => (
  <div
    style={{
      width: 88,
      height: 88,
      borderRadius: '50%',
      background: color,
      boxShadow: '4px 6px 12px rgba(0,0,0,0.3)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 8px',
    }}
  >
    {icon === 'globe' && (
      <svg width="44" height="44" viewBox="0 0 44 44">
        <circle cx="22" cy="22" r="16" fill="none" stroke="#fff" strokeWidth="3" />
        <ellipse cx="22" cy="22" rx="8" ry="16" fill="none" stroke="#fff" strokeWidth="2.5" />
        <line x1="6" y1="22" x2="38" y2="22" stroke="#fff" strokeWidth="2.5" />
      </svg>
    )}
    {icon === 'hourglass' && (
      <svg width="40" height="40" viewBox="0 0 40 40">
        <path
          d="M10 6h20v4L22 20l8 10v4H10v-4l8-10L10 10V6z"
          fill="none"
          stroke="#fff"
          strokeWidth="3"
        />
      </svg>
    )}
    {icon === 'calendar' && (
      <svg width="40" height="40" viewBox="0 0 40 40">
        <rect x="6" y="8" width="28" height="26" rx="3" fill="none" stroke="#fff" strokeWidth="3" />
        <line x1="6" y1="16" x2="34" y2="16" stroke="#fff" strokeWidth="2.5" />
        <line x1="14" y1="4" x2="14" y2="12" stroke="#fff" strokeWidth="3" />
        <line x1="26" y1="4" x2="26" y2="12" stroke="#fff" strokeWidth="3" />
      </svg>
    )}
  </div>
);

const Nameplate: React.FC<{
  text: string;
  accent: string;
  handwritten?: boolean;
}> = ({text, accent, handwritten}) => (
  <div
    style={{
      marginTop: 4,
      background: '#fff',
      border: '1px solid #ccc',
      borderBottom: `5px solid ${accent}`,
      padding: '8px 18px',
      fontFamily: handwritten ? SERIF : TYPEWRITER,
      fontSize: handwritten ? 28 : 20,
      fontWeight: 700,
      color: handwritten ? '#111' : '#1e3a6e',
      boxShadow: '3px 5px 10px rgba(0,0,0,0.25)',
      textAlign: 'center',
      minWidth: 90,
    }}
  >
    {text}
  </div>
);
