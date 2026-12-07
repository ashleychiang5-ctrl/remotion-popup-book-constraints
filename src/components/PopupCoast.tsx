import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {ConstraintTabs} from './ConstraintTabs';

type Props = {
  showTimeline?: boolean;
  timelineProgress?: number;
  highlightTab?: number;
  checkedTabs?: number;
  showGirl?: boolean;
};

export const PopupCoast: React.FC<Props> = ({
  showTimeline = false,
  timelineProgress = 1,
  highlightTab = -1,
  checkedTabs = 0,
  showGirl = true,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const book = spring({frame, fps, config: {damping: 16, stiffness: 90}});
  const night = spring({
    frame: frame - 12,
    fps,
    config: {damping: 14, stiffness: 100},
  });
  const girl = spring({
    frame: frame - 28,
    fps,
    config: {damping: 12, stiffness: 140},
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '46%',
        width: 1100,
        height: 620,
        transform: `translate(-50%, -50%) scale(${interpolate(book, [0, 1], [0.88, 1])})`,
        opacity: interpolate(book, [0, 1], [0, 1]),
      }}
    >
      {/* vertical back */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: 20,
          width: 940,
          height: 340,
          background: '#0d2a3a',
          border: '5px solid #12253a',
          borderBottom: 'none',
          borderRadius: '6px 6px 0 0',
          overflow: 'hidden',
          boxShadow: '10px 0 24px rgba(0,0,0,0.35)',
          opacity: night,
          transform: `scaleY(${interpolate(night, [0, 1], [0.2, 1])})`,
          transformOrigin: 'bottom',
        }}
      >
        {/* moon */}
        <div
          style={{
            position: 'absolute',
            left: 80,
            top: 36,
            width: 90,
            height: 90,
            borderRadius: '50%',
            background: '#f5f0e0',
            boxShadow: '0 0 30px rgba(255,255,220,0.45)',
          }}
        />
        {/* stars */}
        {Array.from({length: 28}).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 40 + ((i * 97) % 860),
              top: 20 + ((i * 53) % 160),
              width: 3 + (i % 3),
              height: 3 + (i % 3),
              borderRadius: '50%',
              background: '#fff',
              opacity: 0.7 + (i % 4) * 0.07,
            }}
          />
        ))}
        {/* mountains */}
        <svg
          width="940"
          height="160"
          style={{position: 'absolute', bottom: 70, left: 0}}
        >
          <polygon points="0,160 120,60 260,120 400,40 560,110 720,50 940,140 940,160" fill="#2c5f6e" />
          <polygon points="0,160 180,90 320,130 480,70 640,120 800,80 940,150 940,160" fill="#1e4a55" />
        </svg>
        {/* houses */}
        <div style={{position: 'absolute', left: 60, bottom: 78, display: 'flex', gap: 8}}>
          {[
            '#e74c3c',
            '#f1c40f',
            '#9b59b6',
            '#3498db',
            '#2ecc71',
          ].map((c, i) => (
            <House key={i} roof={c} />
          ))}
        </div>
        {/* lighthouse */}
        <div style={{position: 'absolute', right: 90, bottom: 70}}>
          <div
            style={{
              position: 'absolute',
              right: 18,
              top: 10,
              width: 160,
              height: 40,
              background:
                'linear-gradient(90deg, rgba(255,230,120,0.55), transparent)',
              clipPath: 'polygon(0 40%, 0 60%, 100% 100%, 100% 0)',
              transformOrigin: 'left center',
              transform: `rotate(${Math.sin(frame / 18) * 8}deg)`,
            }}
          />
          <div
            style={{
              width: 36,
              height: 110,
              background:
                'repeating-linear-gradient(180deg,#e74c3c 0 14px,#fff 14px 28px)',
              borderRadius: '4px 4px 0 0',
              margin: '0 auto',
              boxShadow: '2px 4px 8px rgba(0,0,0,0.35)',
            }}
          />
          <div
            style={{
              width: 48,
              height: 18,
              background: '#f1c40f',
              margin: '-4px auto 0',
              borderRadius: 2,
            }}
          />
          <div
            style={{
              width: 70,
              height: 28,
              background: '#4a3728',
              marginTop: -2,
              clipPath: 'polygon(10% 0, 90% 0, 100% 100%, 0 100%)',
            }}
          />
        </div>
        {/* sea */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 70,
            background: 'linear-gradient(180deg,#1a4d6e,#0f3550)',
          }}
        >
          <svg width="940" height="24" style={{position: 'absolute', top: -4}}>
            <path
              d="M0 16 Q40 0 80 16 T160 16 T240 16 T320 16 T400 16 T480 16 T560 16 T640 16 T720 16 T800 16 T880 16 T960 16 V24 H0Z"
              fill="#5dade2"
              opacity="0.7"
            />
          </svg>
        </div>
      </div>

      {/* base page */}
      <div
        style={{
          position: 'absolute',
          left: 80,
          top: 355,
          width: 940,
          height: 200,
          background: '#f7f2e8',
          border: '5px solid #12253a',
          borderTop: 'none',
          borderRadius: '0 0 6px 6px',
          boxShadow: '0 16px 28px rgba(0,0,0,0.4)',
        }}
      />

      {/* timeline fold */}
      {showTimeline ? (
        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 280,
            display: 'flex',
            gap: 0,
            opacity: timelineProgress,
            transform: `translateY(${interpolate(timelineProgress, [0, 1], [40, 0])}px) scale(${interpolate(timelineProgress, [0, 1], [0.85, 1])})`,
            transformOrigin: 'bottom center',
            zIndex: 5,
          }}
        >
          <TimelinePanel
            year="1925"
            styleLabel="剪影"
            bg="linear-gradient(180deg,#e67e22,#c0392b)"
            delay={0}
          >
            <TrainIcon />
          </TimelinePanel>
          <TimelinePanel
            year="1965"
            styleLabel="网点"
            bg="linear-gradient(180deg,#5dade2,#2980b9)"
            delay={4}
          >
            <RocketIcon />
          </TimelinePanel>
          <TimelinePanel
            year="1995"
            styleLabel="像素"
            bg="linear-gradient(180deg,#58d68d,#1e8449)"
            delay={8}
          >
            <ComputerIcon />
          </TimelinePanel>
          <TimelinePanel
            year="2035"
            styleLabel="霓虹"
            bg="linear-gradient(180deg,#1a1a2e,#9b59b6)"
            delay={12}
          >
            <DroneIcon />
          </TimelinePanel>
        </div>
      ) : null}

      {/* girl */}
      {showGirl ? (
        <div
          style={{
            position: 'absolute',
            right: 120,
            top: 300,
            opacity: girl,
            transform: `translateY(${interpolate(girl, [0, 1], [30, 0])}px) scale(${girl})`,
            zIndex: 6,
          }}
        >
          <GirlCutout />
        </div>
      ) : null}

      {/* tabs */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 8,
          zIndex: 8,
        }}
      >
        <ConstraintTabs
          highlightIndex={highlightTab}
          checkedCount={checkedTabs}
          startFrame={18}
        />
      </div>
    </div>
  );
};

const House: React.FC<{roof: string}> = ({roof}) => (
  <div style={{width: 36, position: 'relative'}}>
    <div
      style={{
        width: 0,
        height: 0,
        borderLeft: '18px solid transparent',
        borderRight: '18px solid transparent',
        borderBottom: `16px solid ${roof}`,
        margin: '0 auto',
      }}
    />
    <div
      style={{
        width: 32,
        height: 26,
        background: '#f5f5f5',
        margin: '0 auto',
        border: '1px solid #ccc',
      }}
    >
      <div
        style={{
          width: 8,
          height: 10,
          background: '#f1c40f',
          margin: '10px auto 0',
          opacity: 0.9,
        }}
      />
    </div>
  </div>
);

const TimelinePanel: React.FC<{
  year: string;
  styleLabel: string;
  bg: string;
  delay: number;
  children: React.ReactNode;
}> = ({year, styleLabel, bg, delay, children}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({
    frame: frame - delay,
    fps,
    config: {damping: 14, stiffness: 120},
  });
  return (
    <div
      style={{
        width: 160,
        marginRight: 6,
        opacity: s,
        transform: `rotateY(${interpolate(s, [0, 1], [-40, 0])}deg)`,
        transformOrigin: 'left center',
      }}
    >
      <div
        style={{
          background: '#fff',
          border: '2px solid #ccc',
          borderRadius: 3,
          overflow: 'hidden',
          boxShadow: '3px 6px 12px rgba(0,0,0,0.3)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: '4px 8px',
            fontSize: 12,
            fontWeight: 700,
            fontFamily: 'monospace',
            background: '#f0ece4',
            color: '#c0392b',
          }}
        >
          <span>{year}</span>
          <span style={{color: '#555'}}>{styleLabel}</span>
        </div>
        <div style={{height: 90, background: bg, position: 'relative'}}>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'radial-gradient(circle, rgba(0,0,0,0.15) 1px, transparent 1px)',
              backgroundSize: '6px 6px',
              opacity: styleLabel === '网点' ? 0.5 : 0,
            }}
          />
        </div>
        <div
          style={{
            height: 10,
            background:
              'repeating-linear-gradient(90deg,#ddd 0 4px,transparent 4px 8px)',
          }}
        />
      </div>
      <div style={{display: 'flex', justifyContent: 'center', marginTop: 6}}>
        {children}
      </div>
    </div>
  );
};

const GirlCutout: React.FC = () => (
  <svg width="70" height="120" viewBox="0 0 70 120">
    <ellipse cx="35" cy="22" rx="16" ry="18" fill="#2c2c2c" />
    <circle cx="35" cy="24" r="12" fill="#f0d0b0" />
    <path d="M18 42 h34 l6 50 h-46 z" fill="#f1c40f" stroke="#d4ac0d" />
    <rect x="22" y="90" width="10" height="22" fill="#e74c3c" rx="2" />
    <rect x="38" y="90" width="10" height="22" fill="#e74c3c" rx="2" />
  </svg>
);

const TrainIcon = () => (
  <svg width="56" height="36" viewBox="0 0 56 36">
    <rect x="4" y="8" width="40" height="18" rx="3" fill="#1a1a1a" />
    <rect x="8" y="12" width="10" height="8" fill="#f5f5f5" />
    <circle cx="14" cy="30" r="5" fill="#c0392b" />
    <circle cx="34" cy="30" r="5" fill="#c0392b" />
    <rect x="44" y="14" width="8" height="10" fill="#333" />
  </svg>
);
const RocketIcon = () => (
  <svg width="40" height="48" viewBox="0 0 40 48">
    <path d="M20 2 L28 30 L20 36 L12 30 Z" fill="#e74c3c" />
    <rect x="16" y="18" width="8" height="10" fill="#fff" />
    <path d="M12 30 L8 40 L16 34 Z" fill="#3498db" />
    <path d="M28 30 L32 40 L24 34 Z" fill="#3498db" />
  </svg>
);
const ComputerIcon = () => (
  <svg width="48" height="40" viewBox="0 0 48 40">
    <rect x="6" y="4" width="36" height="24" rx="2" fill="#c4b59a" />
    <rect x="10" y="8" width="28" height="16" fill="#2ecc71" />
    <rect x="16" y="28" width="16" height="4" fill="#a08968" />
    <rect x="10" y="32" width="28" height="4" fill="#8b7355" />
  </svg>
);
const DroneIcon = () => (
  <svg width="48" height="36" viewBox="0 0 48 36">
    <rect x="16" y="14" width="16" height="10" rx="2" fill="#ecf0f1" />
    <line x1="4" y1="10" x2="16" y2="16" stroke="#9b59b6" strokeWidth="3" />
    <line x1="44" y1="10" x2="32" y2="16" stroke="#9b59b6" strokeWidth="3" />
    <circle cx="4" cy="10" r="4" fill="#2ecc71" />
    <circle cx="44" cy="10" r="4" fill="#2ecc71" />
  </svg>
);
