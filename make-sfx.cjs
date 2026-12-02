const fs = require('fs');
fs.mkdirSync('public', { recursive: true });

const sr = 44100;
const dur = 64;
const total = sr * dur;
const buf = Buffer.alloc(44 + total * 2);

buf.write('RIFF', 0);
buf.writeUInt32LE(36 + total * 2, 4);
buf.write('WAVE', 8);
buf.write('fmt ', 12);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20);
buf.writeUInt16LE(1, 22);
buf.writeUInt32LE(sr, 24);
buf.writeUInt32LE(sr * 2, 28);
buf.writeUInt16LE(2, 32);
buf.writeUInt16LE(16, 34);
buf.write('data', 36);
buf.writeUInt32LE(total * 2, 40);

const whistles = [13.2, 28.0, 44.0, 51.5];
const kicks = [15.5, 17.2, 21.8, 30.2, 31.8, 46.8];
const goals = [23.8, 33.4, 39.2, 48.5];

for (let i = 0; i < total; i++) {
  const t = i / sr;

  // Ambience stadion ringan
  const crowd = (Math.sin(2 * Math.PI * 110 * t) * 0.015) + ((Math.random() * 2 - 1) * 0.018);

  // Peluit wasit
  let whistle = 0;
  for (const w of whistles) {
    if (t >= w && t <= w + 0.55) {
      const trill = 2850 + Math.sin(2 * Math.PI * 40 * t) * 180;
      whistle += Math.sin(2 * Math.PI * trill * t) * 0.24;
    }
  }

  // Suara tendangan & whoosh balik
  let kickSfx = 0;
  for (const k of kicks) {
    if (t >= k && t <= k + 0.25) {
      const p = (t - k) / 0.25;
      kickSfx += Math.sin(2 * Math.PI * (160 - p * 110) * t) * (1 - p) * 0.42;
    }
  }
  if (t >= 17.2 && t <= 18.0) {
    const p = (t - 17.2) / 0.8;
    kickSfx += (Math.random() * 2 - 1) * Math.sin(p * Math.PI) * 0.28;
  }

  // Efek Gol & Sorak
  let goalSfx = 0;
  for (const g of goals) {
    if (t >= g && t <= g + 1.4) {
      const p = (t - g) / 1.4;
      const cheer = (Math.random() * 2 - 1) * (1 - p * 0.6) * 0.22;
      const chime = Math.sin(2 * Math.PI * 523.25 * t) * Math.exp(-p * 4) * 0.18;
      goalSfx += cheer + chime;
    }
  }

  // Efek mati lampu (detik 35.5 - 36.2)
  let powerDown = 0;
  if (t >= 35.5 && t <= 36.3) {
    const p = (t - 35.5) / 0.8;
    powerDown = Math.sin(2 * Math.PI * (240 - p * 190) * t) * (1 - p) * 0.3;
  }

  const fade = Math.min(1, t * 2, (dur - t) * 2);
  const val = Math.max(-1, Math.min(1, (crowd + whistle + kickSfx + goalSfx + powerDown) * fade));
  buf.writeInt16LE(Math.floor(val * 32767), 44 + i * 2);
}

fs.writeFileSync('public/sfx.wav', buf);
console.log('SFX stadion selesai: public/sfx.wav');
