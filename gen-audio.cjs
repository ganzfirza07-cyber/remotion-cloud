const fs = require('fs');
fs.mkdirSync('public', { recursive: true });

const sampleRate = 44100;
const duration = 15;
const numSamples = sampleRate * duration;
const buffer = Buffer.alloc(44 + numSamples * 2);

buffer.write('RIFF', 0);
buffer.writeUInt32LE(36 + numSamples * 2, 4);
buffer.write('WAVE', 8);
buffer.write('fmt ', 12);
buffer.writeUInt32LE(16, 16);
buffer.writeUInt16LE(1, 20);
buffer.writeUInt16LE(1, 22);
buffer.writeUInt32LE(sampleRate, 24);
buffer.writeUInt32LE(sampleRate * 2, 28);
buffer.writeUInt16LE(2, 32);
buffer.writeUInt16LE(16, 34);
buffer.write('data', 36);
buffer.writeUInt32LE(numSamples * 2, 40);

const notes = [110, 130.81, 146.83, 164.81, 196, 164.81, 146.83, 130.81];
for (let i = 0; i < numSamples; i++) {
  const t = i / sampleRate;
  const beat = (t * 2) % 1;
  const kick = Math.exp(-beat * 14) * Math.sin(2 * Math.PI * (55 + 70 * Math.exp(-beat * 20)) * t);
  const noteFreq = notes[Math.floor(t * 4) % notes.length];
  const arp = Math.sin(2 * Math.PI * noteFreq * 2 * t) * Math.exp(-((t * 4) % 1) * 6) * 0.35;
  const transDist = Math.min(Math.abs(t - 0.1), Math.abs(t - 5.0), Math.abs(t - 10.0));
  const whoosh = transDist < 0.35 ? (Math.random() * 2 - 1) * (1 - transDist / 0.35) * 0.3 : 0;
  const fade = Math.min(1, t * 4, (duration - t) * 3);
  const sample = Math.max(-1, Math.min(1, (kick * 0.65 + arp + whoosh) * fade));
  buffer.writeInt16LE(Math.floor(sample * 32767), 44 + i * 2);
}

fs.writeFileSync('public/sound.wav', buffer);
console.log('Audio 15s siap: public/sound.wav');
