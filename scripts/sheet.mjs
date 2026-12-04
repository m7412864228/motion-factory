#!/usr/bin/env node
// Contact sheet for the review step: N evenly spaced frames, tiled, each labelled with its time.
// usage: node scripts/sheet.mjs <video> <out.png> [count] [cols]
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const [video, out = 'out/sheets/review.png', countArg = '6', colsArg = '2'] = process.argv.slice(2);
if (!video) {
  console.error('usage: node scripts/sheet.mjs <video> <out.png> [count] [cols]');
  process.exit(1);
}
const count = Number(countArg);
const cols = Number(colsArg);
const rows = Math.ceil(count / cols);

const probe = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', video], {encoding: 'utf8'});
const duration = Number(probe.trim());
if (!duration) throw new Error('could not read duration of ' + video);

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sheet-'));
const FONT = ['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/usr/share/fonts/dejavu/DejaVuSans.ttf'].find((f) => fs.existsSync(f));
const times = [];

for (let i = 0; i < count; i++) {
  // middle of each slice: the frame is settled, not mid-transition
  const t = ((i + 0.5) * duration) / count;
  times.push(t);
  const label = `${t.toFixed(2)}s`;
  const filters = ['scale=480:-1'];
  if (FONT) {
    filters.push(
      `drawtext=fontfile=${FONT}:text='${label}':x=12:y=12:fontsize=26:fontcolor=yellow:box=1:boxcolor=black@0.6:boxborderw=6`
    );
  }
  execFileSync('ffmpeg', [
    '-hide_banner', '-loglevel', 'error', '-y',
    '-ss', t.toFixed(3), '-i', video, '-frames:v', '1',
    '-vf', filters.join(','), path.join(tmp, `f${i}.png`),
  ]);
}

fs.mkdirSync(path.dirname(out), {recursive: true});
execFileSync('ffmpeg', [
  '-hide_banner', '-loglevel', 'error', '-y',
  '-framerate', '1', '-i', path.join(tmp, 'f%d.png'),
  '-vf', `tile=${cols}x${rows}:margin=6:padding=6:color=black`,
  '-frames:v', '1', out,
]);
console.log(`sheet: ${out} (${count} frames over ${duration.toFixed(2)}s, every ${(duration / count).toFixed(2)}s)`);
console.log(`timestamps: ${times.map((t) => t.toFixed(2) + 's').join(', ')}`);
