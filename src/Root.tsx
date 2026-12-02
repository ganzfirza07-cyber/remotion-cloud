import React from 'react';
import { Composition, AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';

const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 30], [0.5, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0f172a', justifyContent: 'center', alignItems: 'center' }}>
      <h1 style={{ color: '#38bdf8', fontSize: 80, fontFamily: 'sans-serif', transform: `scale(${scale})` }}>
        FINZA DEV
      </h1>
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MainVideo"
      component={MainVideo}
      durationInFrames={90}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
