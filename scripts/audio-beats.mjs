#!/usr/bin/env node
// Step 1 helper: find where the narration pauses, so scenes can be cut on speech, not on guesswork.
// usage: node scripts/audio-beats.mjs <audio> [noiseDb] [minSilenceSec]
import {execFileSync} from 'node:child_process';

const [file, noise = '-32dB', minSil = '0.28'] = process.argv.slice(2);
if (!file) {
  console.error('usage: node scripts/audio-beats.mjs <audio> [noiseDb] [minSilenceSec]');
  process.exit(1);
}
const duration = Number(
  execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', file], {encoding: 'utf8'}).trim()
);
const log = execFileSync(
  'ffmpeg',
  ['-hide_banner', '-nostats', '-i', file, '-af', `silencedetect=noise=${noise}:d=${minSil}`, '-f', 'null', '-'],
  {encoding: 'utf8', stdio: ['ignore', 'ignore', 'pipe']}
);
const silences = [];
for (const line of log.split('\n')) {
  const s = line.match(/silence_start: ([\d.]+)/);
  const e = line.match(/silence_end: ([\d.]+)/);
  if (s) silences.push({start: Number(s[1]), end: null});
  if (e && silences.length) silences[silences.length - 1].end = Number(e[1]);
}
const speech = [];
let cursor = 0;
for (const s of silences) {
  if (s.start > cursor + 0.15) speech.push([cursor, s.start]);
  cursor = s.end ?? duration;
}
if (duration > cursor + 0.15) speech.push([cursor, duration]);

console.log(`duration ${duration.toFixed(2)}s`);
console.log('speech chunks (start-end, seconds):');
for (const [a, b] of speech) console.log(`  ${a.toFixed(2)} – ${b.toFixed(2)}  (${(b - a).toFixed(2)}s)`);
console.log('\nGroup these into sentences, then write the same start/end into props.json scenes.');
