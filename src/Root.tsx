import React from 'react';
import {Composition} from 'remotion';
import {PopupBook} from './PopupBook';

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const DURATION_IN_FRAMES = 1146;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PopupBook"
        component={PopupBook}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
