import React from 'react';
import { AbsoluteFill, Composition, useCurrentFrame, useVideoConfig } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { Character3D } from './Character3D';
import { Environment3D } from './Environment3D';
import { amMid, amSym, amTail, CamLeg, evalCamChain, KineticBeat } from './motion';

const CAM_LEGS_15S: CamLeg[] = [
  { start: 0, end: 110, dz: 1.8, ry: -0.48, rx: -0.1, ease: amTail },
  { start: 80, end: 230, dx: 0.55, ry: 1.05, dy: 0.25, dz: -0.5, ease: amMid },
  { start: 185, end: 340, dx: -0.85, ry: 0.72, rx: 0.16, dz: 0.95, ease: amSym },
  { start: 290, end: 450, dx: 0.3, dy: -0.15, ry: -0.65, dz: -1.45, ease: amTail },
];

const Stage3D: React.FC = () => {
  const frame = useCurrentFrame();
  const cam = evalCamChain(frame, CAM_LEGS_15S);

  return (
    <>
      <color attach="background" args={['#05070d']} />
      <fog attach="fog" args={['#05070d', 6, 18]} />

      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 7, 5]} intensity={2.4} color="#38bdf8" />
      <directionalLight position={[-4, 4, -3]} intensity={1.8} color="#c084fc" />
      <pointLight position={[0, 1.2, 3.2]} intensity={12} color="#22d3ee" />

      <group position={[-cam.x, -cam.y, -0.6 + cam.z]} rotation={[cam.rx, cam.ry, cam.rz]}>
        <Character3D />
        <Environment3D />
      </group>
    </>
  );
};

const MainVideo: React.FC = () => {
  const { width, height } = useVideoConfig();
  const frame = useCurrentFrame();
  const pct = Math.min(100, Math.round((frame / 450) * 100));

  return (
    <AbsoluteFill style={{ backgroundColor: '#05070d' }}>
      <ThreeCanvas width={width} height={height} camera={{ fov: 42, position: [0, 0.35, 6.4] }}>
        <Stage3D />
      </ThreeCanvas>

      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <KineticBeat
          start={6}
          end={145}
          tag="STAGE 01 // UNIT ACTIVE"
          headline="KARAKTER 3D & ARENA DINAMIS"
          subtext="Artikulasi tubuh, drone orbit, dan lantai grid berjalan mulus per frame."
          accent="#38bdf8"
        />
        <KineticBeat
          start={150}
          end={295}
          tag="STAGE 02 // CAMERA RELAY"
          headline="SUDUT PANDANG TANPA JEDA"
          subtext="Kamera estafet menyapu karakter dan latar kota neon secara sinematik."
          accent="#c084fc"
        />
        <KineticBeat
          start={300}
          end={446}
          tag="STAGE 03 // FINZA STUDIO"
          headline="TES VISUAL 15 DETIK SIAP"
          subtext="Render cepat di cloud langsung masuk ke galeri HP."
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
              width: `${pct}%`,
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
    durationInFrames={450}
    fps={30}
    width={1080}
    height={1920}
  />
);
