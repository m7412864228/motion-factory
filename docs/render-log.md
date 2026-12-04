# Inflation explainer - render log

Composition: `Inflation`, 1920x1080, 30fps, 2572 frames (85.7s).

## Scene windows (frames)

| Scene | frames | length | audio |
|---|---|---|---|
| 1 Hook | 0-239 | 240 | s1.wav 6.52s |
| 2 What | 226-655 | 430 | s2.wav 13.24s |
| 3 Measured | 642-1151 | 510 | s3.wav 16.12s |
| 4 Causes | 1138-1437 | 300 | s4.wav 8.60s |
| 5 People | 1424-1723 | 300 | s5.wav 8.72s |
| 6 Protect | 1710-2109 | 400 | s6.wav 12.56s |
| 7 Conclusion | 2096-2390 | 295 | s7.wav 8.96s |
| 8 Outro | 2377-2571 | 195 | s8.wav 4.64s |

Scene windows overlap by the 14-frame transition.

## Audio offsets for a manual mux (seconds)

s1 0.000, s2 7.533, s3 21.400, s4 37.933, s5 47.467, s6 57.000, s7 69.867, s8 79.233

## Render speed on this box

One CPU core, roughly 0.35-0.45s per frame at 1080p, so the full video is about 17 minutes of
render. Render in chunks of about 300 frames with `--muted --concurrency=1`, then concat and mux
the eight WAVs at the offsets above. Real narration stays out of the public repo; CI renders the
placeholder audio only.
