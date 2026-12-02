import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { amSym } from './motion';

export const Character3D: React.FC = () => {
  const frame = useCurrentFrame();

  const hoverY = Math.sin(frame * 0.11) * 0.16;
  const bodyTiltZ = Math.sin(frame * 0.055) * 0.06;
  const headYaw = Math.sin(frame * 0.045) * 0.22;
  const limbSwing = Math.sin(frame * 0.14) * 0.42;
  const visorPulse = 1.4 + Math.sin(frame * 0.25) * 0.45;

  const powerUp = interpolate(frame, [160, 195, 340, 380], [1, 1.18, 1.18, 1.02], {
    easing: amSym,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const droneAngle = frame * 0.065;

  return (
    <group position={[0, -0.35 + hoverY, 0]} rotation={[0, 0, bodyTiltZ]}>
      {/* Torso / Armor Dada */}
      <mesh position={[0, 0.45, 0]}>
        <boxGeometry args={[0.92, 1.08, 0.54]} />
        <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.25} />
      </mesh>
      {/* Chest Core */}
      <mesh position={[0, 0.55, 0.29]} scale={[powerUp, powerUp, 1]}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={visorPulse} />
      </mesh>

      {/* Kepala + Visor */}
      <group position={[0, 1.35, 0]} rotation={[0.05, headYaw, 0]}>
        <mesh>
          <boxGeometry args={[0.68, 0.58, 0.62]} />
          <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Visor Neon */}
        <mesh position={[0, 0.03, 0.32]}>
          <boxGeometry args={[0.56, 0.16, 0.05]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={visorPulse} />
        </mesh>
        {/* Antena Samping */}
        <mesh position={[0.38, 0.24, -0.05]} rotation={[0, 0, -0.18]}>
          <cylinderGeometry args={[0.025, 0.035, 0.46, 8]} />
          <meshStandardMaterial color="#c084fc" emissive="#a855f7" emissiveIntensity={1.1} />
        </mesh>
      </group>

      {/* Lengan Kiri & Kanan */}
      <group position={[-0.64, 0.85, 0]} rotation={[limbSwing, 0, 0.14]}>
        <mesh position={[0, -0.36, 0]}>
          <boxGeometry args={[0.26, 0.78, 0.28]} />
          <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.78, 0]}>
          <boxGeometry args={[0.22, 0.2, 0.24]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.9} />
        </mesh>
      </group>

      <group position={[0.64, 0.85, 0]} rotation={[-limbSwing, 0, -0.14]}>
        <mesh position={[0, -0.36, 0]}>
          <boxGeometry args={[0.26, 0.78, 0.28]} />
          <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.78, 0]}>
          <boxGeometry args={[0.22, 0.2, 0.24]} />
          <meshStandardMaterial color="#c084fc" emissive="#9333ea" emissiveIntensity={0.9} />
        </mesh>
      </group>

      {/* Kaki Kiri & Kanan */}
      <group position={[-0.25, -0.12, 0]} rotation={[-limbSwing * 0.75, 0, 0]}>
        <mesh position={[0, -0.46, 0]}>
          <boxGeometry args={[0.3, 0.92, 0.34]} />
          <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.28} />
        </mesh>
        <mesh position={[0, -0.92, 0.08]}>
          <boxGeometry args={[0.32, 0.16, 0.48]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0369a1" emissiveIntensity={0.7} />
        </mesh>
      </group>

      <group position={[0.25, -0.12, 0]} rotation={[limbSwing * 0.75, 0, 0]}>
        <mesh position={[0, -0.46, 0]}>
          <boxGeometry args={[0.3, 0.92, 0.34]} />
          <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.28} />
        </mesh>
        <mesh position={[0, -0.92, 0.08]}>
          <boxGeometry args={[0.32, 0.16, 0.48]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0369a1" emissiveIntensity={0.7} />
        </mesh>
      </group>

      {/* Drone Pendamping Mengorbit */}
      <group
        position={[
          Math.cos(droneAngle) * 1.35,
          1.25 + Math.sin(frame * 0.16) * 0.18,
          Math.sin(droneAngle) * 1.35,
        ]}
        rotation={[0, -droneAngle, 0]}
      >
        <mesh>
          <sphereGeometry args={[0.16, 12, 12]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.15} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.26, 0.02, 8, 24]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.4} />
        </mesh>
      </group>
    </group>
  );
};
