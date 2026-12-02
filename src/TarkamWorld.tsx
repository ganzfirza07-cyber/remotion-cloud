import React, { useMemo } from 'react';
import * as THREE from 'three';

function createNumberBadge(num: string, bg: string, fg: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = fg;
  ctx.font = 'bold 76px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(num, 64, 68);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createCrowdTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#1e3a8a';
  ctx.fillRect(0, 0, 512, 256);

  const colors = ['#ef4444', '#ffffff', '#facc15', '#3b82f6', '#fb923c', '#1e293b', '#38bdf8'];
  const cols = 32;
  const rows = 18;
  const cw = 512 / cols;
  const rh = 256 / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = (r * 37 + c * 13 + (r % 3) * 5) % colors.length;
      ctx.fillStyle = colors[idx];
      ctx.fillRect(c * cw + 1.5, r * rh + 1.5, cw - 3, rh - 3);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(3, 1);
  tex.needsUpdate = true;
  return tex;
}

export const StadiumEnvironment: React.FC<{ lightsOff?: boolean }> = ({ lightsOff = false }) => {
  const crowdTex = useMemo(() => createCrowdTexture(), []);

  return (
    <group>
      {/* Rumput Hijau Mint Khas Referensi */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[28, 38]} />
        <meshLambertMaterial color={lightsOff ? '#06281e' : '#34d399'} />
      </mesh>

      {/* Garis Lapangan Putih */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[2.1, 2.22, 48]} />
        <meshBasicMaterial color={lightsOff ? '#334155' : '#ffffff'} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <planeGeometry args={[18, 0.12]} />
        <meshBasicMaterial color={lightsOff ? '#334155' : '#ffffff'} />
      </mesh>
      {/* Garis Pinggir Kiri & Kanan */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-8.8, 0.01, 0]}>
        <planeGeometry args={[0.12, 30]} />
        <meshBasicMaterial color={lightsOff ? '#334155' : '#ffffff'} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[8.8, 0.01, 0]}>
        <planeGeometry args={[0.12, 30]} />
        <meshBasicMaterial color={lightsOff ? '#334155' : '#ffffff'} />
      </mesh>

      {/* Kotak Penalti & Gawang Belakang (z = -12) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -9.5]}>
        <planeGeometry args={[8.5, 0.12]} />
        <meshBasicMaterial color={lightsOff ? '#334155' : '#ffffff'} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-4.2, 0.01, -11.5]}>
        <planeGeometry args={[0.12, 4.1]} />
        <meshBasicMaterial color={lightsOff ? '#334155' : '#ffffff'} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[4.2, 0.01, -11.5]}>
        <planeGeometry args={[0.12, 4.1]} />
        <meshBasicMaterial color={lightsOff ? '#334155' : '#ffffff'} />
      </mesh>

      {/* Tiang Gawang Putih */}
      <group position={[0, 0, -13.2]}>
        <mesh position={[-2.1, 0.9, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 1.8, 10]} />
          <meshBasicMaterial color={lightsOff ? '#475569' : '#ffffff'} />
        </mesh>
        <mesh position={[2.1, 0.9, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 1.8, 10]} />
          <meshBasicMaterial color={lightsOff ? '#475569' : '#ffffff'} />
        </mesh>
        <mesh position={[0, 1.8, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.07, 0.07, 4.28, 10]} />
          <meshBasicMaterial color={lightsOff ? '#475569' : '#ffffff'} />
        </mesh>
        {/* Jaring Gawang Tipis */}
        <mesh position={[0, 0.9, -0.45]}>
          <boxGeometry args={[4.15, 1.75, 0.85]} />
          <meshBasicMaterial color="#e2e8f0" wireframe opacity={lightsOff ? 0.12 : 0.35} transparent />
        </mesh>
      </group>

      {/* Dinding Pembatas Stadion Biru + Garis Oranye */}
      <mesh position={[0, 0.65, -16.2]}>
        <boxGeometry args={[32, 1.3, 0.4]} />
        <meshLambertMaterial color={lightsOff ? '#0f172a' : '#1d4ed8'} />
      </mesh>
      <mesh position={[0, 1.35, -16.0]}>
        <boxGeometry args={[32, 0.14, 0.45]} />
        <meshBasicMaterial color={lightsOff ? '#1e293b' : '#f97316'} />
      </mesh>

      {/* Tribun Penonton Mozaik Miring */}
      <mesh position={[0, 3.6, -18.2]} rotation={[-0.36, 0, 0]}>
        <planeGeometry args={[34, 5.2]} />
        <meshBasicMaterial map={crowdTex} color={lightsOff ? '#1e293b' : '#ffffff'} />
      </mesh>
      <mesh position={[-15.5, 3.6, -4]} rotation={[0, Math.PI / 2, -0.36]}>
        <planeGeometry args={[30, 5.2]} />
        <meshBasicMaterial map={crowdTex} color={lightsOff ? '#1e293b' : '#ffffff'} />
      </mesh>
      <mesh position={[15.5, 3.6, -4]} rotation={[0, -Math.PI / 2, 0.36]}>
        <planeGeometry args={[30, 5.2]} />
        <meshBasicMaterial map={crowdTex} color={lightsOff ? '#1e293b' : '#ffffff'} />
      </mesh>
    </group>
  );
};

export const TarkamPlayer: React.FC<{
  position: [number, number, number];
  rotY?: number;
  number: string;
  role?: 'mu' | 'gk' | 'pln';
  skinTone?: string;
  celebrate?: boolean;
  fallen?: boolean;
  scale?: number;
}> = ({
  position,
  rotY = 0,
  number,
  role = 'mu',
  skinTone = '#fed7aa',
  celebrate = false,
  fallen = false,
  scale = 1,
}) => {
  const jerseyColor = role === 'gk' ? '#2563eb' : role === 'pln' ? '#f59e0b' : '#ef4444';
  const badgeTex = useMemo(
    () => createNumberBadge(role === 'pln' ? 'PLN' : number, jerseyColor, '#ffffff'),
    [number, jerseyColor, role]
  );

  return (
    <group
      position={[position[0], fallen ? 0.25 : position[1], position[2]]}
      rotation={[fallen ? -Math.PI / 2 : 0, rotY, fallen ? 0.2 : 0]}
      scale={[scale, scale, scale]}
    >
      {/* Bayangan Kontak */}
      {!fallen && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <circleGeometry args={[0.38, 16]} />
          <meshBasicMaterial color="#064e3b" transparent opacity={0.35} />
        </mesh>
      )}

      {/* Kaki Kiri & Kanan */}
      <mesh position={[-0.14, 0.28, 0]}>
        <capsuleGeometry args={[0.09, 0.34, 4, 8]} />
        <meshLambertMaterial color={skinTone} />
      </mesh>
      <mesh position={[0.14, 0.28, 0]}>
        <capsuleGeometry args={[0.09, 0.34, 4, 8]} />
        <meshLambertMaterial color={skinTone} />
      </mesh>

      {/* Celana Pendek Putih */}
      <mesh position={[0, 0.62, 0]}>
        <cylinderGeometry args={[0.26, 0.27, 0.28, 14]} />
        <meshLambertMaterial color="#f8fafc" />
      </mesh>

      {/* Badan / Jersey */}
      <mesh position={[0, 1.02, 0]}>
        <capsuleGeometry args={[0.27, 0.42, 6, 12]} />
        <meshLambertMaterial color={jerseyColor} />
      </mesh>

      {/* Nomor Punggung / Dada */}
      <mesh position={[0, 1.04, 0.275]}>
        <planeGeometry args={[0.34, 0.3]} />
        <meshBasicMaterial map={badgeTex} />
      </mesh>
      <mesh position={[0, 1.04, -0.275]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[0.34, 0.3]} />
        <meshBasicMaterial map={badgeTex} />
      </mesh>

      {/* Lengan Kiri & Kanan */}
      <group position={[-0.36, 1.18, 0]} rotation={[0, 0, celebrate ? 2.55 : 0.22]}>
        <mesh position={[0, -0.22, 0]}>
          <capsuleGeometry args={[0.085, 0.34, 4, 8]} />
          <meshLambertMaterial color={jerseyColor} />
        </mesh>
        <mesh position={[0, -0.44, 0]}>
          <sphereGeometry args={[0.085, 8, 8]} />
          <meshLambertMaterial color={skinTone} />
        </mesh>
      </group>
      <group position={[0.36, 1.18, 0]} rotation={[0, 0, celebrate ? -2.55 : -0.22]}>
        <mesh position={[0, -0.22, 0]}>
          <capsuleGeometry args={[0.085, 0.34, 4, 8]} />
          <meshLambertMaterial color={jerseyColor} />
        </mesh>
        <mesh position={[0, -0.44, 0]}>
          <sphereGeometry args={[0.085, 8, 8]} />
          <meshLambertMaterial color={skinTone} />
        </mesh>
      </group>

      {/* Kepala + Rambut + Kacamata Hitam Khas Referensi */}
      <group position={[0, 1.58, 0]}>
        <mesh>
          <sphereGeometry args={[0.24, 14, 14]} />
          <meshLambertMaterial color={skinTone} />
        </mesh>
        {/* Rambut atau Helm Kuning PLN */}
        {role === 'pln' ? (
          <mesh position={[0, 0.08, 0]}>
            <sphereGeometry args={[0.255, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
            <meshLambertMaterial color="#facc15" />
          </mesh>
        ) : (
          <mesh position={[0, 0.06, -0.02]}>
            <sphereGeometry args={[0.248, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
            <meshLambertMaterial color="#1c1917" />
          </mesh>
        )}
        {/* Visor Kacamata Hitam */}
        <mesh position={[0, 0.01, 0.22]}>
          <boxGeometry args={[0.32, 0.08, 0.06]} />
          <meshBasicMaterial color="#090d16" />
        </mesh>
      </group>
    </group>
  );
};

export const YakultBottle3D: React.FC<{
  position: [number, number, number];
  rotY?: number;
  tiltZ?: number;
  number: string;
  scale?: number;
  lightsOff?: boolean;
}> = ({ position, rotY = 0, tiltZ = 0, number, scale = 1, lightsOff = false }) => {
  const numTex = useMemo(() => createNumberBadge(number, '#dc2626', '#ffffff'), [number]);

  return (
    <group position={position} rotation={[0, rotY, tiltZ]} scale={[scale, scale, scale]}>
      {/* Bayangan Kontak */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <circleGeometry args={[0.34, 14]} />
        <meshBasicMaterial color="#064e3b" transparent opacity={0.35} />
      </mesh>

      {/* Badan Bawah Botol Yakult */}
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.26, 0.25, 0.52, 16]} />
        <meshLambertMaterial color={lightsOff ? '#475569' : '#f8fafc'} />
      </mesh>

      {/* Label Merah + Nomor */}
      <mesh position={[0, 0.29, 0]}>
        <cylinderGeometry args={[0.265, 0.262, 0.26, 16, 1, true]} />
        <meshLambertMaterial color={lightsOff ? '#7f1d1d' : '#dc2626'} />
      </mesh>
      <mesh position={[0, 0.29, 0.268]}>
        <planeGeometry args={[0.24, 0.22]} />
        <meshBasicMaterial map={numTex} />
      </mesh>

      {/* Pinggang Ramping */}
      <mesh position={[0, 0.61, 0]}>
        <cylinderGeometry args={[0.18, 0.26, 0.16, 16]} />
        <meshLambertMaterial color={lightsOff ? '#475569' : '#f1f5f9'} />
      </mesh>

      {/* Bahu Atas */}
      <mesh position={[0, 0.8, 0]}>
        <cylinderGeometry args={[0.17, 0.18, 0.22, 16]} />
        <meshLambertMaterial color={lightsOff ? '#475569' : '#f8fafc'} />
      </mesh>

      {/* Tutup Foil Merah */}
      <mesh position={[0, 0.94, 0]}>
        <cylinderGeometry args={[0.185, 0.185, 0.07, 16]} />
        <meshLambertMaterial color={lightsOff ? '#7f1d1d' : '#ef4444'} />
      </mesh>
    </group>
  );
};

export const SoccerBall3D: React.FC<{ position: [number, number, number]; rot?: number }> = ({
  position,
  rot = 0,
}) => (
  <group position={position} rotation={[rot, rot * 0.7, 0]}>
    <mesh>
      <icosahedronGeometry args={[0.18, 1]} />
      <meshLambertMaterial color="#ffffff" />
    </mesh>
    <mesh>
      <icosahedronGeometry args={[0.184, 0]} />
      <meshBasicMaterial color="#0f172a" wireframe />
    </mesh>
  </group>
);

export const Kite3D: React.FC<{ position: [number, number, number]; color: string; sway?: number }> = ({
  position,
  color,
  sway = 0,
}) => (
  <group position={position} rotation={[0, 0, sway]}>
    <mesh rotation={[0, 0, Math.PI / 4]}>
      <planeGeometry args={[0.85, 0.85]} />
      <meshBasicMaterial color={color} side={THREE.DoubleSide} />
    </mesh>
    {/* Tali Layangan ke Bawah */}
    <mesh position={[0, -2.5, 0]}>
      <cylinderGeometry args={[0.012, 0.012, 5.0, 4]} />
      <meshBasicMaterial color="#ffffff" />
    </mesh>
  </group>
);
