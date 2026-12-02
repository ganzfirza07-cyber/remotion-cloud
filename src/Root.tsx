import React from 'react';
import { AbsoluteFill, Composition, useCurrentFrame, useVideoConfig } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { Scene3D } from './Scene3D';
import { KineticBeat } from './motion';

const MainVideo: React.FC = () => {
  const { width, height } = useVideoConfig();
  const frame = useCurrentFrame();
  const progressPct = Math.min(100, Math.round((frame / 900) * 100));

  return (
    <AbsoluteFill style={{ backgroundColor: '#05070d' }}>
      <ThreeCanvas width={width} height={height} camera={{ fov: 42, position: [0, 0, 8.5] }}>
        <Scene3D />
      </ThreeCanvas>

      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <KineticBeat
          start={10}
          end={225}
          tag="01 // CLOUD ENGINE"
          headline="RENDER 3D TANPA BEBANI HP"
          subtext="Kode dikirim ringan dari Termux, server cloud mengeksekusi tiap frame."
          accent="#38bdf8"
        />
        <KineticBeat
          start={230}
          end={450}
          tag="02 // CAMERA RELAY"
          headline="KAMERA ESTAFET TANPA JEDA"
          subtext="Vektor gerakan saling tumpang-tindih menjaga momentum tetap mengalir."
          accent="#22d3ee"
        />
        <KineticBeat
          start={455}
          end={675}
          tag="03 // 3D DETERMINISTIC"
          headline="PRESISI GRAFIK TIGA DIMENSI"
          subtext="Rotasi inti, orbit node, dan pencahayaan terkunci akurat ke timeline."
          accent="#c084fc"
        />
        <KineticBeat
          start={680}
          end={895}
          tag="04 // FINZA DEV"
          headline="SIAP EKSPOR FULL HD 30 DETIK"
          subtext="Otomatis tersimpan ke folder Download HP setelah render selesai."
          accent="#4ade80"
        />

        <div
          style={{
            position: 'absolute',
            bottom: 72,
            left: 68,
            right: 68,
            height: 6,
            backgroundColor: 'rgba(148, 163, 184, 0.2)',
            borderRadius: 99,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${progressPct}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #38bdf8, #c084fc)',
            }}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <Composition
    id="MainVideo"
    component={MainVideo}
    durationInFrames={900}
    fps={30}
    width={1080}
    height={1920}
  />
);
