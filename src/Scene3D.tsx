import React, { useMemo } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { amMid, amSym, amTail, CamLeg, evalCamChain } from './motion';

const CAMERA_LEGS: CamLeg[] = [
  { start: 0, end: 140, dz: 3.0, ry: 0.55, rx: -0.14, ease: amTail },
  { start: 100, end: 340, dx: 0.75, dy: 0.4, ry: 1.2, dz: -0.9, ease: amMid },
  { start: 270, end: 540, dx: -1.35, dy: -0.55, ry: 1.55, rx: 0.28, dz: 1.15, ease: amSym },
  { start: 460, end: 740, dx: 0.9, dy: 0.35, ry: 1.45, rx: -0.22, dz: -0.85, ease: amMid },
  { start: 650, end: 900, dx: -0.3, dy: -0.2, ry: 1.65, rx: 0.08, dz: -2.4, ease: amTail },
];

export const Scene3D: React.FC = () => {
  const frame = useCurrentFrame();
  const cam = evalCamChain(frame, CAMERA_LEGS);

  const pulse = 1 + Math.sin(frame * 0.09) * 0.06;
  const burst = interpolate(frame, [440, 490, 670, 720], [1, 1.46, 1.46, 1.05], {
    easing: amSym,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const nodes = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        angle: (i / 20) * Math.PI * 2,
        radius: 2.5 + (i % 3) * 0.52,
        yOffset: ((i % 5) - 2) * 0.62,
        speed: 0.015 + (i % 4) * 0.005,
      })),
    []
  );

  return (
    <>
      <color attach="background" args={['#05070d']} />
      <fog attach="fog" args={['#05070d', 7, 20]} />

      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 8, 6]} intensity={2.2} color="#38bdf8" />
      <pointLight position={[-5, -4, 4]} intensity={18} color="#a855f7" />
      <pointLight position={[0, 3, 5]} intensity={14} color="#22d3ee" />

      <group position={[-cam.x, -cam.y, -1.5 + cam.z]} rotation={[cam.rx, cam.ry, cam.rz]}>
        <group rotation={[frame * 0.013, frame * 0.022, 0]} scale={[pulse, pulse, pulse]}>
          <mesh>
            <icosahedronGeometry args={[1.25, 1]} />
            <meshStandardMaterial
              color="#0ea5e9"
              emissive="#0369a1"
              emissiveIntensity={0.85}
              roughness={0.2}
              metalness={0.85}
            />
          </mesh>
          <mesh scale={[1.16, 1.16, 1.16]}>
            <icosahedronGeometry args={[1.25, 1]} />
            <meshBasicMaterial color="#7dd3fc" wireframe transparent opacity={0.45} />
          </mesh>
        </group>

        <mesh rotation={[Math.PI / 3 + frame * 0.018, frame * 0.012, 0]}>
          <torusGeometry args={[2.1, 0.035, 16, 96]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.2} />
        </mesh>
        <mesh rotation={[-Math.PI / 4, frame * 0.016, frame * 0.01]}>
          <torusGeometry args={[2.55, 0.025, 16, 96]} />
          <meshStandardMaterial color="#c084fc" emissive="#a855f7" emissiveIntensity={1.1} />
        </mesh>

        {nodes.map((n, i) => {
          const a = n.angle + frame * n.speed;
          return (
            <mesh
              key={i}
              position={[
                Math.cos(a) * n.radius * burst,
                n.yOffset * burst + Math.sin(frame * 0.06 + i) * 0.15,
                Math.sin(a) * n.radius * burst,
              ]}
              rotation={[a, a * 0.5, 0]}
            >
              <octahedronGeometry args={[0.11, 0]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? '#38bdf8' : '#e879f9'}
                emissive={i % 2 === 0 ? '#0284c7' : '#9333ea'}
                emissiveIntensity={0.9}
              />
            </mesh>
          );
        })}
      </group>
    </>
  );
};
