import React from 'react';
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
import {
  Kite3D,
  SoccerBall3D,
  StadiumEnvironment,
  TarkamPlayer,
  YakultBottle3D,
} from './TarkamWorld';

const smooth = Easing.bezier(0.25, 1, 0.4, 1);

const ImpactTitle: React.FC<{ line1: string; line2?: string; top?: number }> = ({
  line1,
  line2,
  top = 195,
}) => (
  <div
    style={{
      position: 'absolute',
      top,
      left: 40,
      right: 40,
      textAlign: 'center',
      fontFamily: 'Impact, "Arial Black", sans-serif',
      pointerEvents: 'none',
    }}
  >
    <div
      style={{
        color: '#facc15',
        fontSize: 78,
        fontWeight: 900,
        lineHeight: 1.05,
        letterSpacing: 1,
        WebkitTextStroke: '5px #000000',
        textShadow: '0 8px 0 #000000, 0 12px 24px rgba(0,0,0,0.65)',
        textTransform: 'uppercase',
      }}
    >
      {line1}
    </div>
    {line2 && (
      <div
        style={{
          color: '#facc15',
          fontSize: 78,
          fontWeight: 900,
          lineHeight: 1.05,
          letterSpacing: 1,
          WebkitTextStroke: '5px #000000',
          textShadow: '0 8px 0 #000000, 0 12px 24px rgba(0,0,0,0.65)',
          textTransform: 'uppercase',
        }}
      >
        {line2}
      </div>
    )}
  </div>
);

const BottomPill: React.FC<{ text: string; bottom?: number }> = ({ text, bottom = 360 }) => (
  <div
    style={{
      position: 'absolute',
      bottom,
      left: 40,
      right: 40,
      display: 'flex',
      justifyContent: 'center',
      pointerEvents: 'none',
    }}
  >
    <div
      style={{
        backgroundColor: 'rgba(30, 41, 59, 0.88)',
        color: '#ffffff',
        padding: '14px 32px',
        borderRadius: 999,
        fontSize: 34,
        fontWeight: 800,
        fontFamily: 'sans-serif',
        boxShadow: '0 8px 20px rgba(0,0,0,0.35)',
      }}
    >
      {text}
    </div>
  </div>
);

const ScoreboardHUD: React.FC<{ yakult: number; mu: number; minute: string }> = ({
  yakult,
  mu,
  minute,
}) => (
  <div
    style={{
      position: 'absolute',
      top: 105,
      left: 48,
      display: 'flex',
      alignItems: 'center',
      backgroundColor: 'rgba(15, 23, 42, 0.88)',
      borderRadius: 16,
      padding: '8px 14px',
      gap: 10,
      fontFamily: 'sans-serif',
      boxShadow: '0 8px 20px rgba(0,0,0,0.35)',
    }}
  >
    <div
      style={{
        backgroundColor: '#0284c7',
        color: '#ffffff',
        fontWeight: 900,
        fontSize: 24,
        padding: '6px 14px',
        borderRadius: 10,
      }}
    >
      YAKULT
    </div>
    <div style={{ color: '#ffffff', fontWeight: 900, fontSize: 28, padding: '0 8px' }}>
      {yakult} - {mu}
    </div>
    <div
      style={{
        backgroundColor: '#dc2626',
        color: '#ffffff',
        fontWeight: 900,
        fontSize: 24,
        padding: '6px 14px',
        borderRadius: 10,
      }}
    >
      MU
    </div>
    <div style={{ color: '#e2e8f0', fontWeight: 800, fontSize: 24, paddingLeft: 6 }}>{minute}</div>
  </div>
);

const Scene3D: React.FC<{ frame: number }> = ({ frame }) => {
  // Pembagian waktu (Total 1920 frame = 64 detik @ 30fps)
  // 0-240: Lineup MU vs 11 Yakult + Zoom ke Yakult
  // 240-360: Formasi 4-4-2 Top-Down
  // 360-450: Perbandingan tinggi 1,8 m vs 0,15 m
  // 450-630: Kickoff (tendang -> WUSSS -> balik lagi)
  // 630-840: Menit 20' Kiper lempar kena Yakult #9 -> Gol 1-0
  // 840-1080: Menit 37'-38' Tendangan bebas -> Tembok 5 Yakult -> Gol 2-0
  // 1080-1350: Menit 60'-61' Mati lampu -> Gol MU 2-1 -> Selebrasi bareng Petugas PLN
  // 1350-1590: Menit 88'-90' Sepak pojok 11 Yakult -> Gol 3-1
  // 1590-1770: Kartu Statistik Selesai (3D diam di belakang)
  // 1770-1920: Main Layangan

  const lightsOff = frame >= 1080 && frame < 1185;

  // Posisi & arah kamera per adegan
  let camPos: [number, number, number] = [0, 2.2, 6.2];
  let camRot: [number, number, number] = [-0.14, 0, 0];

  if (frame < 240) {
    camPos = [
      interpolate(frame, [0, 140, 240], [-0.4, 0.8, 0.2], { easing: smooth }),
      interpolate(frame, [0, 140, 240], [2.1, 1.5, 1.4], { easing: smooth }),
      interpolate(frame, [0, 140, 240], [5.8, 4.2, 3.6], { easing: smooth }),
    ];
    camRot = [-0.12, 0, 0];
  } else if (frame < 360) {
    // Top-Down Formasi 4-4-2
    camPos = [0, 14.5, 0.5];
    camRot = [-Math.PI / 2 + 0.04, 0, 0];
  } else if (frame < 450) {
    // Perbandingan Tinggi MU #9 vs Yakult #9
    camPos = [0, 1.35, 3.4];
    camRot = [-0.05, 0, 0];
  } else if (frame < 630) {
    // Kickoff samping
    camPos = [0.2, 2.6, 5.4];
    camRot = [-0.26, 0, 0];
  } else if (frame < 840) {
    // Area penalti kiper MU
    camPos = [0.4, 2.2, -7.8];
    camRot = [-0.18, 0.12, 0];
  } else if (frame < 1080) {
    // Tendangan bebas vs tembok 5 Yakult
    camPos = [0.6, 2.1, 4.8];
    camRot = [-0.16, 0.18, 0];
  } else if (frame < 1350) {
    // Mati lampu & selebrasi petugas PLN
    camPos = [0, 1.8, 4.2];
    camRot = [-0.1, 0, 0];
  } else if (frame < 1590) {
    // Sepak pojok kanan
    camPos = [4.6, 2.0, -7.2];
    camRot = [-0.14, 0.42, 0];
  } else {
    // Penutup Layangan
    camPos = [0, 2.3, 6.2];
    camRot = [-0.06, 0, 0];
  }

  // Hitung posisi bola
  let ballPos: [number, number, number] = [0, 0.18, 0];
  if (frame >= 450 && frame < 630) {
    const p = (frame - 450) / 180;
    if (p < 0.45) {
      ballPos = [interpolate(p, [0, 0.45], [-0.4, 1.9]), 0.18 + Math.sin((p / 0.45) * Math.PI) * 0.55, 0];
    } else {
      ballPos = [
        interpolate(p, [0.45, 1], [1.9, -1.8]),
        0.18 + Math.sin(((p - 0.45) / 0.55) * Math.PI) * 0.65,
        0,
      ];
    }
  } else if (frame >= 630 && frame < 840) {
    const p = (frame - 630) / 210;
    if (p < 0.35) {
      ballPos = [0, 1.95, -11.2];
    } else if (p < 0.6) {
      ballPos = [0, interpolate(p, [0.35, 0.6], [1.95, 0.9]), interpolate(p, [0.35, 0.6], [-11.2, -9.8])];
    } else {
      ballPos = [0, interpolate(p, [0.6, 1], [0.9, 0.35]), interpolate(p, [0.6, 1], [-9.8, -13.3])];
    }
  } else if (frame >= 840 && frame < 1080) {
    const p = (frame - 840) / 240;
    if (p < 0.45) {
      ballPos = [interpolate(p, [0, 0.45], [-1.6, 0.9]), 0.85, 0.5];
    } else if (p < 0.65) {
      // Berhenti di udara depan Yakult!
      ballPos = [0.9, 0.85, 0.5];
    } else {
      ballPos = [interpolate(p, [0.65, 1], [0.9, -2.5]), 0.35, 0.5];
    }
  } else if (frame >= 1350 && frame < 1590) {
    const p = (frame - 1350) / 240;
    if (p < 0.45) {
      ballPos = [7.8, 0.18, -12.6];
    } else {
      ballPos = [
        interpolate(p, [0.45, 1], [7.8, 0.2]),
        0.25 + Math.sin(((p - 0.45) / 0.55) * Math.PI) * 1.1,
        interpolate(p, [0.45, 1], [-12.6, -13.2]),
      ];
    }
  }

  const yakultSway = Math.sin(frame * 0.28) * 0.22;

  return (
    <>
      <color attach="background" args={[lightsOff ? '#020617' : '#60a5fa']} />
      <ambientLight intensity={lightsOff ? 0.25 : 0.85} />
      <directionalLight position={[6, 12, 8]} intensity={lightsOff ? 0.2 : 1.1} color="#ffffff" />

      <group position={[-camPos[0], -camPos[1], -camPos[2]]} rotation={camRot}>
        <StadiumEnvironment lightsOff={lightsOff} />

        {/* ADEGAN 1: Barisan Pemain MU + 11 Botol Yakult di Depannya */}
        {frame < 240 && (
          <>
            {[-2.4, -1.2, 0, 1.2, 2.4].map((x, idx) => (
              <TarkamPlayer
                key={idx}
                position={[x, 0, -1.2]}
                number={`${6 + idx}`}
                skinTone={idx === 1 ? '#78350f' : '#fed7aa'}
              />
            ))}
            {[-2.4, -1.2, 0, 1.2, 2.4].map((x, idx) => (
              <YakultBottle3D
                key={idx}
                position={[x, 0, 0.2]}
                number={`${6 + idx}`}
                tiltZ={yakultSway * (idx % 2 === 0 ? 1 : -1)}
              />
            ))}
          </>
        )}

        {/* ADEGAN 2: Formasi 4-4-2 Top-Down */}
        {frame >= 240 && frame < 360 && (
          <>
            {[
              [0, -7.2, '1'],
              [-4.5, -4.2, '2'],
              [-1.5, -4.2, '3'],
              [1.5, -4.2, '4'],
              [4.5, -4.2, '5'],
              [-4.5, -1.2, '6'],
              [-1.5, -1.2, '7'],
              [1.5, -1.2, '8'],
              [4.5, -1.2, '9'],
              [-1.6, 1.8, '10'],
              [1.6, 1.8, '11'],
            ].map(([x, z, num], idx) => (
              <YakultBottle3D
                key={idx}
                position={[Number(x), 0, Number(z)]}
                number={String(num)}
                scale={1.15}
                tiltZ={yakultSway}
              />
            ))}
          </>
        )}

        {/* ADEGAN 3: Perbandingan Tinggi MU #9 vs Yakult #9 */}
        {frame >= 360 && frame < 450 && (
          <>
            <TarkamPlayer position={[-0.75, 0, 0]} number="9" />
            <YakultBottle3D position={[0.75, 0, 0]} number="9" tiltZ={yakultSway} />
          </>
        )}

        {/* ADEGAN 4: Kickoff (2 MU vs 2 Yakult) */}
        {frame >= 450 && frame < 630 && (
          <>
            <TarkamPlayer
              position={[-0.85, 0, 0]}
              rotY={Math.PI / 2}
              number="9"
              fallen={frame >= 565}
            />
            <TarkamPlayer position={[-0.85, 0, -0.8]} rotY={Math.PI / 2} number="7" skinTone="#78350f" />
            <YakultBottle3D position={[2.1, 0, 0]} number="9" tiltZ={yakultSway} />
            <YakultBottle3D position={[2.1, 0, -0.9]} number="8" tiltZ={-yakultSway} />
            <SoccerBall3D position={ballPos} rot={frame * 0.35} />
          </>
        )}

        {/* ADEGAN 5: Menit 20' Kiper MU Lempar Bola -> Gol Bunuh Diri */}
        {frame >= 630 && frame < 840 && (
          <>
            <TarkamPlayer
              position={[0, 0, -11.5]}
              rotY={frame >= 755 ? Math.PI : 0}
              number="1"
              role="gk"
            />
            <YakultBottle3D
              position={[0, 0, -9.6]}
              number="9"
              tiltZ={Math.sin(frame * 0.45) * 0.35}
            />
            <SoccerBall3D position={ballPos} rot={frame * 0.3} />
          </>
        )}

        {/* ADEGAN 6: Menit 37'-38' Tendangan Bebas vs 5 Yakult */}
        {frame >= 840 && frame < 1080 && (
          <>
            <TarkamPlayer
              position={[-1.8, 0, 0.5]}
              rotY={Math.PI / 2}
              number="8"
              fallen={frame >= 1015}
            />
            {[-1.1, -0.55, 0, 0.55, 1.1].map((z, idx) => (
              <YakultBottle3D
                key={idx}
                position={[1.15, 0, 0.5 + z]}
                number={`${5 + idx}`}
                tiltZ={Math.sin(frame * 0.55 + idx) * 0.25}
              />
            ))}
            <SoccerBall3D position={ballPos} rot={frame * 0.4} />
          </>
        )}

        {/* ADEGAN 7: Mati Lampu & Selebrasi Bareng Petugas PLN */}
        {frame >= 1080 && frame < 1350 && (
          <>
            {frame < 1185 ? (
              [-1.6, -0.8, 0, 0.8, 1.6].map((x, idx) => (
                <YakultBottle3D
                  key={idx}
                  position={[x, 0, -0.5]}
                  number={`${6 + idx}`}
                  lightsOff
                />
              ))
            ) : (
              <>
                <TarkamPlayer position={[-1.1, 0, 0]} rotY={Math.PI} number="8" celebrate />
                <TarkamPlayer position={[-0.25, 0, -0.2]} rotY={Math.PI} number="1" role="pln" celebrate />
                <TarkamPlayer position={[0.6, 0, 0.1]} rotY={Math.PI} number="10" skinTone="#78350f" celebrate />
                <TarkamPlayer position={[1.3, 0, -0.2]} rotY={Math.PI} number="7" celebrate />
              </>
            )}
          </>
        )}

        {/* ADEGAN 8: Menit 88' Sepak Pojok 11 Yakult */}
        {frame >= 1350 && frame < 1590 && (
          <>
            {[2.2, 3.0, 3.8, 4.6, 5.4, 6.2].map((x, idx) => (
              <YakultBottle3D
                key={idx}
                position={[x, 0, -11.5]}
                number={`${6 + idx}`}
                tiltZ={yakultSway}
              />
            ))}
            <TarkamPlayer position={[0.4, 0, -12.8]} number="1" role="gk" />
            <TarkamPlayer position={[-1.4, 0, -11.2]} number="9" />
            {/* Bendera Pojok Kuning */}
            <mesh position={[8.3, 0.55, -13.0]}>
              <cylinderGeometry args={[0.03, 0.03, 1.1, 6]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
            <mesh position={[8.05, 0.95, -13.0]}>
              <planeGeometry args={[0.45, 0.3]} />
              <meshBasicMaterial color="#facc15" side={2} />
            </mesh>
            <SoccerBall3D position={ballPos} rot={frame * 0.35} />
          </>
        )}

        {/* ADEGAN 9 & 10: Penutup Main Layangan */}
        {frame >= 1590 && (
          <>
            {[-1.5, -0.5, 0.5, 1.5].map((x, idx) => (
              <TarkamPlayer
                key={idx}
                position={[x, 0, -0.6]}
                rotY={Math.PI}
                number={`${7 + idx}`}
                celebrate
              />
            ))}
            {[-1.8, -0.9, 0, 0.9, 1.8].map((x, idx) => (
              <YakultBottle3D key={idx} position={[x, 0, 0.6]} number={`${5 + idx}`} />
            ))}
            <Kite3D position={[-1.4, 4.3, -1.2]} color="#38bdf8" sway={Math.sin(frame * 0.08) * 0.18} />
            <Kite3D position={[0.9, 4.7, -1.5]} color="#fb923c" sway={Math.cos(frame * 0.07) * 0.2} />
            <Kite3D position={[1.9, 3.8, -1.0]} color="#facc15" sway={Math.sin(frame * 0.09) * 0.15} />
          </>
        )}
      </group>
    </>
  );
};

const StatsCardOverlay: React.FC<{ frame: number }> = ({ frame }) => {
  const showRow1 = frame >= 1615;
  const showRow2 = frame >= 1640;
  const showRow3 = frame >= 1665;
  const showRow4 = frame >= 1690;
  const showMotm = frame >= 1715;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: 'rgba(30, 27, 130, 0.94)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 54px',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          color: '#facc15',
          fontSize: 44,
          fontWeight: 900,
          marginBottom: 24,
          textShadow: '0 4px 0 #000',
        }}
      >
        Selesai
      </div>

      <div
        style={{
          width: '100%',
          backgroundColor: 'rgba(255, 255, 255, 0.12)',
          border: '2px solid rgba(255,255,255,0.2)',
          borderRadius: 28,
          padding: '32px 34px',
          color: '#ffffff',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.8fr 1fr 1fr',
            fontSize: 28,
            fontWeight: 800,
            color: '#cbd5e1',
            paddingBottom: 22,
            borderBottom: '2px solid rgba(255,255,255,0.18)',
          }}
        >
          <div>STATISTIK</div>
          <div style={{ textAlign: 'center' }}>YAKULT</div>
          <div style={{ textAlign: 'center' }}>MU</div>
        </div>

        {showRow1 && (
          <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr 1fr', padding: '24px 0', fontSize: 34, fontWeight: 900 }}>
            <div>Penguasaan bola</div>
            <div style={{ textAlign: 'center' }}>0%</div>
            <div style={{ textAlign: 'center', color: '#f87171' }}>100%</div>
          </div>
        )}
        {showRow2 && (
          <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr 1fr', padding: '24px 0', fontSize: 34, fontWeight: 900 }}>
            <div>Tembakan</div>
            <div style={{ textAlign: 'center' }}>0</div>
            <div style={{ textAlign: 'center', color: '#f87171' }}>28</div>
          </div>
        )}
        {showRow3 && (
          <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr 1fr', padding: '24px 0', fontSize: 34, fontWeight: 900 }}>
            <div>Jarak lari</div>
            <div style={{ textAlign: 'center' }}>0 m</div>
            <div style={{ textAlign: 'center', color: '#f87171' }}>112 km</div>
          </div>
        )}
        {showRow4 && (
          <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr 1fr', padding: '24px 0', fontSize: 34, fontWeight: 900 }}>
            <div>Gol</div>
            <div style={{ textAlign: 'center' }}>3</div>
            <div style={{ textAlign: 'center', color: '#f87171' }}>1*</div>
          </div>
        )}
      </div>

      {showRow4 && (
        <div style={{ color: '#e2e8f0', fontSize: 28, fontWeight: 700, marginTop: 28 }}>
          *waktu mati lampu
        </div>
      )}

      {showMotm && (
        <div style={{ textAlign: 'center', marginTop: 42 }}>
          <div
            style={{
              color: '#facc15',
              fontSize: 36,
              fontWeight: 900,
              WebkitTextStroke: '2px #000',
            }}
          >
            PEMAIN TERBAIK
          </div>
          <div
            style={{
              color: '#facc15',
              fontSize: 64,
              fontWeight: 900,
              WebkitTextStroke: '4px #000',
              textShadow: '0 6px 0 #000',
            }}
          >
            YAKULT NO. 9
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

const MainVideo: React.FC = () => {
  const { width, height } = useVideoConfig();
  const frame = useCurrentFrame();

  // Hitung skor & menit scoreboard
  let yakultScore = 0;
  let muScore = 0;
  let minute = "1'";
  if (frame >= 630 && frame < 770) minute = "20'";
  if (frame >= 770 && frame < 840) {
    yakultScore = 1;
    minute = "21'";
  }
  if (frame >= 840 && frame < 1010) {
    yakultScore = 1;
    minute = "37'";
  }
  if (frame >= 1010 && frame < 1080) {
    yakultScore = 2;
    minute = "38'";
  }
  if (frame >= 1080 && frame < 1185) {
    yakultScore = 2;
    minute = "60'";
  }
  if (frame >= 1185 && frame < 1350) {
    yakultScore = 2;
    muScore = 1;
    minute = "61'";
  }
  if (frame >= 1350 && frame < 1495) {
    yakultScore = 2;
    muScore = 1;
    minute = "88'";
  }
  if (frame >= 1495) {
    yakultScore = 3;
    muScore = 1;
    minute = "90'";
  }

  return (
    <AbsoluteFill style={{ backgroundColor: '#60a5fa' }}>
      <Audio src={staticFile('final-mix.mp3')} />
      <ThreeCanvas
        width={width}
        height={height}
        dpr={1}
        gl={{ antialias: false, powerPreference: 'high-performance' }}
        camera={{ fov: 44, position: [0, 0, 0] }}
      >
        <Scene3D frame={frame} />
      </ThreeCanvas>

      {/* Scoreboard Pojok Kiri Atas saat Pertandingan Berlangsung */}
      {frame >= 450 && frame < 1590 && (
        <ScoreboardHUD yakult={yakultScore} mu={muScore} minute={minute} />
      )}

      {/* Judul & Teks Dampak Kuning Garis Hitam */}
      {frame >= 20 && frame < 135 && <ImpactTitle line1="MU VS 11" line2="BOTOL YAKULT" />}
      {frame >= 245 && frame < 340 && <ImpactTitle line1="FORMASI 4-4-2" />}
      {frame >= 375 && frame < 445 && <ImpactTitle line1="KELIHATANNYA." />}
      {frame >= 530 && frame < 590 && <ImpactTitle line1="WUSSS!" top={420} />}
      {frame >= 770 && frame < 835 && <ImpactTitle line1="SATU NOL" line2="UNTUK YAKULT" />}
      {frame >= 845 && frame < 915 && <ImpactTitle line1="TENDANGAN BEBAS" line2="UNTUK MU" />}
      {frame >= 1010 && frame < 1075 && <ImpactTitle line1="DUA NOL!" />}
      {frame >= 1085 && frame < 1180 && <ImpactTitle line1="MATI LAMPU" top={480} />}
      {frame >= 1205 && frame < 1340 && <ImpactTitle line1="SELEBRASI BARENG" line2="PETUGAS PLN" />}
      {frame >= 1355 && frame < 1435 && <ImpactTitle line1="SEPAK POJOK" line2="UNTUK YAKULT" />}
      {frame >= 1495 && frame < 1585 && <ImpactTitle line1="TELAK MENANG" line2="3 - 1" />}
      {frame >= 1775 && frame < 1855 && <ImpactTitle line1="MU MENDING" line2="MAIN LAYANGAN AJA?" />}
      {frame >= 1855 && <ImpactTitle line1="SETUJU?" top={240} />}

      {/* Callout Tinggi Badan (1,8 m vs 0,15 m) Persis Referensi */}
      {frame >= 360 && frame < 450 && (
        <>
          <div
            style={{
              position: 'absolute',
              top: 660,
              left: 110,
              backgroundColor: 'rgba(15, 23, 42, 0.88)',
              color: '#ffffff',
              padding: '8px 20px',
              borderRadius: 14,
              fontSize: 30,
              fontWeight: 900,
              fontFamily: 'sans-serif',
            }}
          >
            1,8 m
          </div>
          <div
            style={{
              position: 'absolute',
              top: 860,
              right: 110,
              backgroundColor: 'rgba(15, 23, 42, 0.88)',
              color: '#ffffff',
              padding: '8px 20px',
              borderRadius: 14,
              fontSize: 30,
              fontWeight: 900,
              fontFamily: 'sans-serif',
            }}
          >
            0,15 m
          </div>
        </>
      )}

      {/* Subtitle Pill Gelap di Bawah */}
      {frame >= 135 && frame < 170 && <BottomPill text="65 MILI LITER" />}
      {frame >= 170 && frame < 205 && <BottomPill text="BISA MENGGELINDING" />}
      {frame >= 205 && frame < 240 && <BottomPill text="TIDAK BISA LARI" />}
      {frame >= 270 && frame < 355 && <BottomPill text="Semua menghadap gawang MU" />}
      {frame >= 565 && frame < 625 && <BottomPill text="Bolanya balik lagi" />}
      {frame >= 690 && frame < 755 && <BottomPill text="Yakult no. 9 gelinding pelan" />}
      {frame >= 755 && frame < 835 && <BottomPill text="Masuk gawang sendiri" />}
      {frame >= 910 && frame < 965 && <BottomPill text="5 Yakult berjejer rapat" />}
      {frame >= 965 && frame < 1015 && <BottomPill text="Berhenti di udara" />}
      {frame >= 1110 && frame < 1180 && <BottomPill text="Semua Yakult kehabisan dingin" />}
      {frame >= 1420 && frame < 1495 && <BottomPill text="11 Yakult menghadap gawang" />}

      {/* Kartu Statistik Selesai (1590 - 1770) */}
      {frame >= 1590 && frame < 1770 && <StatsCardOverlay frame={frame} />}
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <Composition id="MainVideo" component={MainVideo} durationInFrames={1920} fps={30} width={1080} height={1920} />
);
