import React, { useMemo } from 'react';
import {
  AbsoluteFill,
  Audio,
  Composition,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { ThreeCanvas } from '@remotion/three';

const easeSmooth = Easing.bezier(0.22, 1, 0.36, 1);

const Scene3D: React.FC = () => {
  const frame = useCurrentFrame();
  const hover = Math.sin(frame * 0.12) * 0.15;
  const swing = Math.sin(frame * 0.16) * 0.45;
  const camYaw = interpolate(frame, [0, 150, 300, 450], [-0.45, 0.55, -0.35, 0.25], {
    easing: easeSmooth,
  });
  const camZoom = interpolate(frame, [0, 150, 300, 450], [6.5, 4.8, 5.8, 4.5], {
    easing: easeSmooth,
  });
  const scrollZ = (frame * 0.16) % 2;

  const pillars = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        x: (i % 2 === 0 ? -1 : 1) * 3.1,
        zOff: Math.floor(i / 2) * 3.8,
        color: i % 2 === 0 ? '#38bdf8' : '#c084fc',
      })),
    []
  );

  return (
    <>
      <color attach="background" args={['#050811']} />
      <fog attach="fog" args={['#050811', 6, 17]} />
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 6, 5]} intensity={2.4} color="#38bdf8" />
      <directionalLight position={[-4, 4, -3]} intensity={1.8} color="#c084fc" />

      <group position={[0, -0.2, 6.2 - camZoom]} rotation={[0.08, camYaw, 0]}>
        {/* Karakter 3D */}
        <group position={[0, hover, 0]}>
          {/* Badan */}
          <mesh position={[0, 0.45, 0]}>
            <boxGeometry args={[0.9, 1.05, 0.52]} />
            <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.25} />
          </mesh>
          {/* Core Dada */}
          <mesh position={[0, 0.55, 0.28]}>
            <octahedronGeometry args={[0.18, 0]} />
            <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.6} />
          </mesh>
          {/* Kepala & Visor */}
          <group position={[0, 1.32, 0]} rotation={[0, Math.sin(frame * 0.05) * 0.25, 0]}>
            <mesh>
              <boxGeometry args={[0.66, 0.56, 0.6]} />
              <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.03, 0.31]}>
              <boxGeometry args={[0.54, 0.15, 0.05]} />
              <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.8} />
            </mesh>
          </group>
          {/* Lengan Kiri & Kanan */}
          <mesh position={[-0.63, 0.52, 0]} rotation={[swing, 0, 0.12]}>
            <boxGeometry args={[0.24, 0.82, 0.26]} />
            <meshStandardMaterial color="#334155" metalness={0.75} roughness={0.3} />
          </mesh>
          <mesh position={[0.63, 0.52, 0]} rotation={[-swing, 0, -0.12]}>
            <boxGeometry args={[0.24, 0.82, 0.26]} />
            <meshStandardMaterial color="#334155" metalness={0.75} roughness={0.3} />
          </mesh>
          {/* Kaki Kiri & Kanan */}
          <mesh position={[-0.24, -0.52, 0]} rotation={[-swing * 0.7, 0, 0]}>
            <boxGeometry args={[0.28, 0.9, 0.32]} />
            <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.25} />
          </mesh>
          <mesh position={[0.24, -0.52, 0]} rotation={[swing * 0.7, 0, 0]}>
            <boxGeometry args={[0.28, 0.9, 0.32]} />
            <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.25} />
          </mesh>
        </group>

        {/* Lantai Grid & Pilar Arena */}
        <group position={[0, -1.1, scrollZ]}>
          <gridHelper args={[24, 24, '#38bdf8', '#1e293b']} />
        </group>
        {pillars.map((p, i) => {
          const z = ((p.zOff + frame * 0.16) % 19) - 14;
          return (
            <mesh key={i} position={[p.x, 0.6, z]}>
              <boxGeometry args={[0.55, 3.6, 0.55]} />
              <meshStandardMaterial color="#0b1120" emissive={p.color} emissiveIntensity={0.28} />
            </mesh>
          );
        })}
      </group>
    </>
  );
};

const TitleCard: React.FC<{ start: number; end: number; tag: string; title: string; color: string }> = ({
  start,
  end,
  tag,
  title,
  color,
}) => {
  const frame = useCurrentFrame();
  if (frame < start || frame > end) return null;
  const enter = interpolate(frame, [start, start + 14], [0, 1], {
    easing: easeSmooth,
    extrapolateRight: 'clamp',
  });
  const exit = interpolate(frame, [end - 10, end], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = enter * exit;
  const y = (1 - enter) * 36;

  return (
    <div
      style={{
        position: 'absolute',
        top: 150,
        left: 64,
        right: 64,
        opacity,
        transform: `translateY(${y}px)`,
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'inline-block',
          padding: '8px 18px',
          borderRadius: 999,
          backgroundColor: 'rgba(15, 23, 42, 0.85)',
          border: `2px solid ${color}`,
          color,
          fontSize: 24,
          fontWeight: 800,
          letterSpacing: 2,
          marginBottom: 18,
        }}
      >
        {tag}
      </div>
      <div
        style={{
          color: '#f8fafc',
          fontSize: 64,
          fontWeight: 900,
          lineHeight: 1.08,
          textShadow: '0 8px 30px rgba(0,0,0,0.85)',
        }}
      >
        {title}
      </div>
    </div>
  );
};

const MainVideo: React.FC = () => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: '#050811' }}>
      <Audio src={staticFile('sound.wav')} />
      <ThreeCanvas width={width} height={height} camera={{ fov: 44, position: [0, 0.3, 6.2] }}>
        <Scene3D />
      </ThreeCanvas>
      <TitleCard start={4} end={148} tag="TEST 01 // 3D + AUDIO" title="KARAKTER & ARENA NEON" color="#38bdf8" />
      <TitleCard start={152} end={298} tag="TEST 02 // CAMERA RELAY" title="GERAKAN MULUS 30 FPS" color="#c084fc" />
      <TitleCard start={302} end={448} tag="TEST 03 // FAST CLOUD" title="SIAP PUTAR DI ANDROID" color="#4ade80" />
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <Composition id="MainVideo" component={MainVideo} durationInFrames={450} fps={30} width={1080} height={1920} />
);
