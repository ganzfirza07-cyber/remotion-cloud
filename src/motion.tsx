import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';

export const amTail = Easing.bezier(0.42, 0.0, 0.356, 1.0);
export const amMid = Easing.bezier(0.42, 0.0, 0.439, 1.0);
export const amSym = Easing.bezier(0.42, 0.0, 0.58, 1.0);

export interface CamLeg {
  start: number;
  end: number;
  dx?: number;
  dy?: number;
  dz?: number;
  rx?: number;
  ry?: number;
  rz?: number;
  ease?: (t: number) => number;
}

export const evalCamChain = (frame: number, legs: CamLeg[]) => {
  let x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0;
  for (const leg of legs) {
    const p = interpolate(frame, [leg.start, leg.end], [0, 1], {
      easing: leg.ease ?? amMid,
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    x += (leg.dx ?? 0) * p;
    y += (leg.dy ?? 0) * p;
    z += (leg.dz ?? 0) * p;
    rx += (leg.rx ?? 0) * p;
    ry += (leg.ry ?? 0) * p;
    rz += (leg.rz ?? 0) * p;
  }
  return { x, y, z, rx, ry, rz };
};

export const KineticBeat: React.FC<{
  start: number;
  end: number;
  tag: string;
  headline: string;
  subtext: string;
  accent?: string;
}> = ({ start, end, tag, headline, subtext, accent = '#38bdf8' }) => {
  const frame = useCurrentFrame();
  if (frame < start - 4 || frame > end + 6) return null;

  const words = headline.split(' ');
  const outP = interpolate(frame, [end - 12, end], [0, 1], {
    easing: amSym,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const tagIn = interpolate(frame, [start, start + 12], [0, 1], {
    easing: amTail,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const subIn = interpolate(frame, [start + 10, start + 24], [0, 1], {
    easing: amTail,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '130px 68px 160px',
        opacity: 1 - outP,
        filter: `blur(${outP * 14}px)`,
        transform: `translateY(${outP * -22}px)`,
      }}
    >
      <div
        style={{
          alignSelf: 'flex-start',
          padding: '10px 22px',
          borderRadius: 999,
          border: `1.5px solid ${accent}66`,
          backgroundColor: 'rgba(5, 7, 13, 0.72)',
          color: accent,
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: 3,
          fontFamily: 'sans-serif',
          opacity: tagIn,
          transform: `translateY(${(1 - tagIn) * 16}px)`,
        }}
      >
        {tag}
      </div>

      <div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 18px', marginBottom: 22 }}>
          {words.map((word, idx) => {
            const wStart = start + idx * 4;
            const p = interpolate(frame, [wStart, wStart + 15], [0, 1], {
              easing: amTail,
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <span
                key={idx}
                style={{
                  display: 'inline-block',
                  color: '#f8fafc',
                  fontSize: 74,
                  fontWeight: 900,
                  lineHeight: 1.08,
                  fontFamily: 'sans-serif',
                  letterSpacing: -1.5,
                  opacity: p,
                  filter: `blur(${(1 - p) * 14}px)`,
                  transform: `translateY(${(1 - p) * 20}px) scale(${0.94 + p * 0.06})`,
                }}
              >
                {word}
              </span>
            );
          })}
        </div>

        <p
          style={{
            margin: 0,
            color: '#94a3b8',
            fontSize: 32,
            lineHeight: 1.45,
            fontFamily: 'sans-serif',
            opacity: subIn,
            filter: `blur(${(1 - subIn) * 8}px)`,
            transform: `translateY(${(1 - subIn) * 16}px)`,
          }}
        >
          {subtext}
        </p>
      </div>
    </div>
  );
};
