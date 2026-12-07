import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {TYPEWRITER, SANS} from './fonts';

type Props = {
  scale?: number;
  showPromptCard?: boolean;
  insertProgress?: number;
  crankTurns?: number;
  paperOut?: number;
  stampDown?: number;
  label?: string;
  rejectMark?: boolean;
};

export const OmniBox: React.FC<Props> = ({
  scale = 1,
  showPromptCard = true,
  insertProgress = 0,
  crankTurns = 0,
  paperOut = 0,
  stampDown = 0,
  label,
  rejectMark = false,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const appear = spring({frame, fps, config: {damping: 14, stiffness: 90}});
  const boxScale = interpolate(appear, [0, 1], [0.85, 1]) * scale;

  const cardY = interpolate(insertProgress, [0, 1], [120, -70]);
  const cardOpacity = interpolate(insertProgress, [0, 0.05, 0.85, 1], [1, 1, 0.4, 0]);
  const crankAngle = crankTurns * 360;
  const paperWidth = interpolate(paperOut, [0, 1], [0, 140]);
  const stampY = interpolate(stampDown, [0, 1], [-160, -20]);
  const stampOpacity = stampDown > 0.05 ? 1 : 0;

  return (
    <div
      style={{
        position: 'relative',
        width: 420,
        height: 360,
        transform: `scale(${boxScale})`,
        transformOrigin: 'center bottom',
      }}
    >
      {/* Side panel */}
      <div
        style={{
          position: 'absolute',
          right: 28,
          top: 70,
          width: 90,
          height: 200,
          background: '#d8d4cc',
          border: '2px solid #b0aaa0',
          borderRadius: 4,
          boxShadow: '8px 10px 20px rgba(0,0,0,0.35)',
          transform: 'skewY(-6deg)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 28,
            left: 22,
            width: 46,
            height: 46,
            borderRadius: '50%',
            background: '#eee',
            border: '3px solid #999',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: 4,
              height: 16,
              background: '#c0392b',
              transformOrigin: 'bottom center',
              transform: `rotate(${crankAngle * 0.15}deg)`,
              borderRadius: 2,
            }}
          />
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 36,
            left: 18,
            width: 54,
            height: 54,
            transform: `rotate(${crankAngle}deg)`,
            transformOrigin: 'center',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 22,
              top: 22,
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: '#555',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 24,
              top: -6,
              width: 8,
              height: 36,
              background: '#f1c40f',
              borderRadius: 4,
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 18,
              top: -18,
              width: 20,
              height: 16,
              background: '#e74c3c',
              borderRadius: 4,
            }}
          />
        </div>
      </div>

      {/* Front face */}
      <div
        style={{
          position: 'absolute',
          left: 40,
          top: 60,
          width: 300,
          height: 230,
          background: 'linear-gradient(160deg, #f5f2ea 0%, #e4dfd4 100%)',
          border: '2px solid #c9c3b8',
          borderRadius: 6,
          boxShadow: '0 14px 28px rgba(0,0,0,0.4)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2,
        }}
      >
        {[
          [12, 12],
          [12, 206],
          [276, 12],
          [276, 206],
        ].map(([x, y], i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: '#9a958c',
            }}
          />
        ))}
        <div
          style={{
            fontFamily: TYPEWRITER,
            fontSize: 64,
            fontWeight: 700,
            letterSpacing: '0.08em',
            color: '#1a1a1a',
          }}
        >
          OMNI
        </div>
        <div
          style={{
            fontFamily: TYPEWRITER,
            fontSize: 16,
            letterSpacing: '0.2em',
            color: '#333',
            marginTop: 4,
          }}
        >
          AI VIDEO MODEL
        </div>
        {label ? (
          <div
            style={{
              marginTop: 16,
              background: '#fff',
              border: '1px solid #ccc',
              padding: '6px 14px',
              fontFamily: SERIF_LOCAL,
              fontSize: 20,
              fontWeight: 700,
              boxShadow: '2px 3px 0 rgba(0,0,0,0.15)',
            }}
          >
            ·{label}
          </div>
        ) : null}
        {/* output slot */}
        <div
          style={{
            position: 'absolute',
            bottom: 28,
            left: 40,
            right: 40,
            height: 8,
            background: '#222',
            borderRadius: 2,
            overflow: 'visible',
          }}
        >
          {paperOut > 0.02 ? (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: 4,
                width: paperWidth,
                height: 70,
                marginLeft: -paperWidth / 2,
                background: '#fff',
                border: '1px solid #bbb',
                boxShadow: '0 4px 8px rgba(0,0,0,0.25)',
                backgroundImage:
                  'linear-gradient(180deg, #ddd 0%, #eee 40%, #ccc 100%)',
              }}
            />
          ) : null}
        </div>
      </div>

      {/* Top face */}
      <div
        style={{
          position: 'absolute',
          left: 52,
          top: 28,
          width: 276,
          height: 48,
          background: '#ebe6dc',
          border: '2px solid #c9c3b8',
          borderBottom: 'none',
          transform: 'perspective(400px) rotateX(55deg)',
          transformOrigin: 'bottom',
          zIndex: 3,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-end',
          paddingBottom: 6,
        }}
      >
        <div
          style={{
            fontFamily: SANS,
            fontSize: 11,
            letterSpacing: '0.15em',
            color: '#444',
            marginBottom: 2,
          }}
        >
          PROMPT IN
        </div>
        <div
          style={{
            width: '70%',
            height: 6,
            background: '#1a1a1a',
            borderRadius: 1,
          }}
        />
      </div>

      {/* Prompt card */}
      {showPromptCard ? (
        <div
          style={{
            position: 'absolute',
            right: -40,
            top: 40,
            width: 180,
            height: 110,
            background: '#fffef8',
            border: '1px solid #ddd',
            borderRadius: 3,
            padding: '12px 14px',
            boxShadow: '4px 8px 16px rgba(0,0,0,0.3)',
            zIndex: 4,
            opacity: cardOpacity,
            transform: `translateY(${cardY}px) rotate(${8 - insertProgress * 6}deg)`,
            fontFamily: SERIF_LOCAL,
          }}
        >
          <div style={{color: '#c0392b', fontSize: 14, fontWeight: 700}}>
            一句话提示词
          </div>
          <div
            style={{
              marginTop: 8,
              borderTop: '1px solid #ccc',
              paddingTop: 8,
              fontSize: 18,
              color: '#222',
            }}
          >
            海边，女孩，电影感
          </div>
        </div>
      ) : null}

      {/* Stamp */}
      {stampOpacity > 0 ? (
        <div
          style={{
            position: 'absolute',
            right: 60,
            top: stampY,
            width: 70,
            height: 90,
            opacity: stampOpacity,
            zIndex: 5,
          }}
        >
          <div
            style={{
              width: 24,
              height: 50,
              margin: '0 auto',
              background: '#c4a574',
              borderRadius: 4,
            }}
          />
          <div
            style={{
              width: 70,
              height: 28,
              background: '#8b6914',
              borderRadius: 3,
              boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
            }}
          />
        </div>
      ) : null}

      {/* Rejected slip */}
      {rejectMark ? (
        <div
          style={{
            position: 'absolute',
            left: 100,
            bottom: -10,
            width: 120,
            height: 80,
            background: '#eee',
            border: '1px solid #bbb',
            boxShadow: '2px 4px 8px rgba(0,0,0,0.25)',
            zIndex: 1,
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 10,
              background:
                'linear-gradient(135deg, #bbb 0%, #999 50%, #ccc 100%)',
              opacity: 0.6,
            }}
          />
          <svg
            width="80"
            height="80"
            viewBox="0 0 80 80"
            style={{position: 'absolute', left: 20, top: 0}}
          >
            <circle
              cx="40"
              cy="40"
              r="28"
              fill="none"
              stroke="#e74c3c"
              strokeWidth="5"
            />
            <line
              x1="22"
              y1="22"
              x2="58"
              y2="58"
              stroke="#e74c3c"
              strokeWidth="5"
            />
            <line
              x1="58"
              y1="22"
              x2="22"
              y2="58"
              stroke="#e74c3c"
              strokeWidth="5"
            />
          </svg>
        </div>
      ) : null}
    </div>
  );
};

const SERIF_LOCAL =
  '"Noto Serif CJK SC", "Source Han Serif SC", "Noto Sans SC", serif';
