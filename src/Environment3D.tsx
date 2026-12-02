import React, { useMemo } from 'react';
import { useCurrentFrame } from 'remotion';

export const Environment3D: React.FC = () => {
  const frame = useCurrentFrame();
  const scrollZ = (frame * 0.14) % 2;

  const pillars = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => {
        const side = i % 2 === 0 ? -1 : 1;
        const row = Math.floor(i / 2);
        return {
          x: side * (3.1 + (row % 3) * 0.85),
          h: 3.5 + (row % 4) * 1.4,
          zOffset: row * 3.2,
          accent: row % 2 === 0 ? '#0284c7' : '#7e22ce',
        };
      }),
    []
  );

  const sparks = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        x: ((i * 1.73) % 5) - 2.5,
        y: ((i * 2.19) % 4) - 1.2,
        z: ((i * 1.37) % 6) - 3,
        speed: 0.02 + (i % 4) * 0.008,
      })),
    []
  );

  return (
    <group>
      {/* Lantai Neon Grid Tanpa Putus */}
      <group position={[0, -1.45, scrollZ]}>
        <gridHelper args={[28, 28, '#38bdf8', '#1e293b']} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
          <planeGeometry args={[28, 28]} />
          <meshStandardMaterial color="#04060c" roughness={0.4} metalness={0.8} />
        </mesh>
      </group>

      {/* Pilar Kota / Arena Paralaks */}
      {pillars.map((p, idx) => {
        const z = ((p.zOffset + frame * 0.14) % 22) - 16;
        return (
          <group key={idx} position={[p.x, -1.45 + p.h / 2, z]}>
            <mesh>
              <boxGeometry args={[0.75, p.h, 0.75]} />
              <meshStandardMaterial color="#090d1a" metalness={0.85} roughness={0.3} />
            </mesh>
            <mesh position={[p.x < 0 ? 0.39 : -0.39, 0, 0]}>
              <boxGeometry args={[0.04, p.h * 0.85, 0.14]} />
              <meshStandardMaterial color={p.accent} emissive={p.accent} emissiveIntensity={1.3} />
            </mesh>
          </group>
        );
      })}

      {/* Cincin Portal Latar */}
      <mesh position={[0, 0.4, -7.5]} rotation={[0, 0, frame * 0.01]}>
        <torusGeometry args={[3.4, 0.04, 8, 36]} />
        <meshStandardMaterial color="#a855f7" emissive="#9333ea" emissiveIntensity={1.2} />
      </mesh>

      {/* Partikel Cahaya Melayang */}
      {sparks.map((s, i) => {
        const y = ((s.y + frame * s.speed + 2) % 4.5) - 1.3;
        return (
          <mesh key={i} position={[s.x, y, s.z]}>
            <octahedronGeometry args={[0.045, 0]} />
            <meshBasicMaterial color={i % 2 === 0 ? '#38bdf8' : '#e879f9'} />
          </mesh>
        );
      })}
    </group>
  );
};
