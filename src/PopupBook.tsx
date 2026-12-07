import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {WoodTable} from './components/WoodTable';
import {Subtitle} from './components/Subtitle';
import {OmniBox} from './components/OmniBox';
import {GeminiDialogue} from './components/GeminiDialogue';
import {ColorPaperStack} from './components/ColorPaperStack';
import {PopupCoast} from './components/PopupCoast';
import {ContrastScene} from './components/ContrastScene';
import {ClosingFolder} from './components/ClosingFolder';

/**
 * Timeline (~30fps, 1146 frames ≈ 38.2s)
 * 0–150   OMNI intro / insert / crank / paper
 * 150–300 Gemini dialogue
 * 300–420 Color paper stack
 * 420–540 Empty book + tabs
 * 540–780 Coast popup + timeline grows
 * 780–960 Timeline styles focus
 * 960–1080 Contrast average ≠ constrained
 * 1080–1146 Closing folder / standout line
 */
export const PopupBook: React.FC = () => {
  return (
    <WoodTable>
      <Sequence from={0} durationInFrames={160}>
        <OmniScene />
      </Sequence>
      <Sequence from={150} durationInFrames={160}>
        <GeminiScene />
      </Sequence>
      <Sequence from={300} durationInFrames={130}>
        <StackScene />
      </Sequence>
      <Sequence from={420} durationInFrames={130}>
        <BookEmptyScene />
      </Sequence>
      <Sequence from={540} durationInFrames={250}>
        <CoastScene />
      </Sequence>
      <Sequence from={780} durationInFrames={190}>
        <StyleFocusScene />
      </Sequence>
      <Sequence from={960} durationInFrames={130}>
        <ContrastBlock />
      </Sequence>
      <Sequence from={1080} durationInFrames={66}>
        <ClosingBlock />
      </Sequence>
    </WoodTable>
  );
};

const Center: React.FC<{children: React.ReactNode; y?: number}> = ({
  children,
  y = 0,
}) => (
  <AbsoluteFill
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transform: `translateY(${y}px)`,
    }}
  >
    {children}
  </AbsoluteFill>
);

const OmniScene: React.FC = () => {
  const frame = useCurrentFrame();
  const insert = interpolate(frame, [40, 85], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const crank = interpolate(frame, [85, 140], [0, 3], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const paper = interpolate(frame, [100, 145], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [145, 160], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <Center y={-30}>
        <OmniBox
          insertProgress={insert}
          crankTurns={crank}
          paperOut={paper}
          showPromptCard
        />
      </Center>
      {frame >= 50 ? (
        <Subtitle text="我通常不会给Omni模型直接写提示词" delay={50} />
      ) : null}
    </AbsoluteFill>
  );
};

const GeminiScene: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [140, 160], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill style={{opacity: fadeIn * fadeOut}}>
      <GeminiDialogue />
      <Subtitle text="而是反复和 Gemini 对话" />
    </AbsoluteFill>
  );
};

const StackScene: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [110, 130], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <ColorPaperStack />
      <Subtitle text="产生一套视频生成提示词" />
    </AbsoluteFill>
  );
};

const BookEmptyScene: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [110, 130], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <PopupCoast
        showTimeline={false}
        showGirl={false}
        highlightTab={frame > 40 ? Math.min(4, Math.floor((frame - 40) / 14)) : -1}
      />
      <Subtitle text="例如我会从不同的角度进行约束" />
    </AbsoluteFill>
  );
};

const CoastScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const timeline = interpolate(frame, [60, 120], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [230, 250], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const tab =
    frame < 50 ? 0 : frame < 100 ? 1 : frame < 160 ? 2 : frame < 200 ? 3 : 4;

  let sub = '这条片子的时间跨度';
  if (frame > 90) sub = '每个镜头都有哪些特殊的时代背景';
  if (frame > 160) sub = '不同的镜头分别应用';

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <PopupCoast
        showTimeline={frame > 55}
        timelineProgress={timeline}
        highlightTab={tab}
        checkedTabs={0}
        showGirl
      />
      <Subtitle text={sub} key={sub} />
    </AbsoluteFill>
  );
};

const StyleFocusScene: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [170, 190], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  let sub = '什么样的画面风格';
  if (frame > 70) sub = '节奏·声音会如何配合';
  if (frame > 130) sub = '约束越多，作品越能脱颖而出';

  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <PopupCoast
        showTimeline
        timelineProgress={1}
        highlightTab={frame < 70 ? 3 : 4}
        checkedTabs={frame > 140 ? 5 : frame > 100 ? 4 : 2}
        showGirl
      />
      <Subtitle text={sub} key={sub} />
    </AbsoluteFill>
  );
};

const ContrastBlock: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [110, 130], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <ContrastScene />
      <Subtitle text="产出不同于平均水平的内容" />
    </AbsoluteFill>
  );
};

const ClosingBlock: React.FC = () => {
  const frame = useCurrentFrame();
  // brief folder then return to full popup standout
  if (frame < 28) {
    return (
      <AbsoluteFill>
        <ClosingFolder />
        <Subtitle text="足够多的约束意味着独特性" />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <PopupCoast
        showTimeline
        timelineProgress={1}
        checkedTabs={5}
        showGirl
        highlightTab={-1}
      />
      <Subtitle text="也能让一条视频脱颖而出" />
    </AbsoluteFill>
  );
};
