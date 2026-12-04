# Playbook: one video, six steps

Rules that came from the channel's own history and are not negotiable:
real photos or real footage, never cartoons; **no animated text** (static Arabic RTL captions that
hold); YouTube: no image on screen longer than 4s; Instagram: about one visual change per second.

## 1. Script, cut to the audio

Write the script first, then record it, then let the audio decide the edit. Never guess scene
lengths from the text.

```bash
npm run beats -- public/audio/episode.wav
```

It prints the speech chunks (start-end in seconds). Group them into sentences, and use each
sentence's real start and end as the `start`/`end` of the scenes that carry it.

Pacing measured on this channel's narrator: **~1.75-2.0 words per second**. A 40s episode is
roughly 70-80 words. Write to that, or the voice will overrun the slot.

## 2. Photos: free, real, logged

- Allowed licences: CC0, Public Domain, CC BY, CC BY-SA. Nothing else.
- One photo per beat. Reuse is fine after a long gap, not back to back.
- **No identifiable people, and no patients.** For medical topics prefer scans, equipment,
  rooms, hands, lab work. A photo of a child, or a portrait, is out even when the licence allows it.
- No illustrations that read as cartoon; anatomical drawings and real scans are fine.
- Every photo gets an entry in `public/photos/sources.json` (title, author, licence, licence URL,
  source page). `npm run sources` writes `docs/SOURCES.md` from it.

## 3. Scenes in Remotion

`props.json` is the whole edit. One entry per scene:

```json
{"photo": "photos/01.jpg", "start": 0, "end": 3.9,
 "caption": "ورم المخ", "sub": "أكتر من مية نوع مختلف",
 "ken": {"from": 1.06, "to": 1.16, "panX": 0.25}}
```

Rules the renderer enforces or expects:

- **Ken Burns** on every scene: `from`/`to` are zoom levels (1.05-1.22), `panX`/`panY` are
  fractions of the available room (-1..1). Staying inside that range keeps edges out of frame.
- **Crossfades** are automatic (10 frames of overlap), so scenes must not be separated by a gap.
- **Text**: Arabic RTL, `dir="rtl"`, Cairo font, right-aligned block in the lower third with a
  gold accent bar, inside the safe area. It fades in, holds, fades out. It never moves while it is
  being read, and there is never more than one caption block on screen.
- Photos are pre-cropped to 1200x2133 (9:16 with zoom headroom), so framing is decided once.
- No `Math.random()`, no CSS transitions, no `Date`: everything is a function of the frame.

## 4. Render

Local:

```bash
npm run render
```

GitHub Actions: Actions -> `render` -> Run workflow with `props` (empty = `props.ci.json`) and
`tag`. The mp4 lands as a release asset; the run also uploads the contact sheet.

Rendering is CPU-bound and slow on one core: about 0.16s per frame at 1080x1920, so a 40s clip is
roughly 3 minutes. On a 1-core box, render in chunks with `--frames=a-b --muted` and concat, or
just let Actions do it on its own runner.

## 5. Review six frames

```bash
npm run sheet -- out/video.mp4 out/sheets/review.png 6
```

Look at the image. Checklist:

- Is any caption clipped, or sitting too close to an edge? (safe area ~84px)
- Does any frame show a photo edge, a black bar, or a badly cropped subject?
- Is a caption still fading while it should already be readable?
- Does every scene belong to what the voice is saying at that second?
- Is frame 0 a real image (it is the thumbnail)?
- Two focal points in one frame? Drop one.

Any hit is a fix and a re-render, not a note. Say what you checked and what you changed.

## 6. Deliver

Send the mp4, the contact sheet, and the sources table. State the licence of every photo used and
anything that was skipped (e.g. a photo rejected for showing a patient).
