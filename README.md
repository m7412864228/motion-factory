# motion-factory

Remotion + GitHub Actions video factory for the documentary channels.

Vertical 1080x1920, real photos with a logged licence for every one, static Arabic RTL captions,
narration timed to the audio file. One JSON timeline (`props.json`) drives picture, text and sound.

## The six steps

Every video runs through the same pipeline. The detail, with commands and gates, is in
[docs/PLAYBOOK.md](docs/PLAYBOOK.md).

1. **Cut the script to the audio.** Run `npm run beats -- <audio>` to get the speech chunks, group
   them into sentences, and write the timings into `props.json`.
2. **Pick free footage and log it.** One photo per beat from a CC0/PD/CC-BY/CC-BY-SA source.
   `public/photos/sources.json` holds author, licence and page for each; `npm run sources` renders
   the table into `docs/SOURCES.md`.
3. **Write the scenes in Remotion.** Ken Burns on every photo, crossfades, static Arabic RTL text
   that holds. No per-word animation.
4. **Render.** Locally (`npm run render`) or on GitHub Actions (workflow_dispatch, see below).
5. **Review 6 frames.** `npm run sheet -- out/video.mp4 out/sheets/review.png 6` and check the
   contact sheet against the checklist. Fix, re-render, look again.
6. **Deliver** the mp4, the contact sheet and the sources table together.

## Quick start

```bash
npm install
npx remotion studio                 # live preview
npm run render                      # out/video.mp4 from props.json
npm run sheet -- out/video.mp4 out/sheets/review.png 6
```

`props.json` is the episode: canvas size, fps, audio file, and one entry per scene
(`photo`, `start`, `end`, optional `caption`/`sub`, `ken`). Nothing else needs editing to make a
new episode.

## Audio

Real narration is **not** in this repo: the repo is public, so anything committed is public.
`public/audio/*` is gitignored except `placeholder.mp3`. Local renders use the real track;
`props.ci.json` is the same timeline pointed at the placeholder, and that is what CI renders by
default. To render real narration on Actions, make the repo private first (or pass a signed URL).

## GitHub Actions

Actions → `render` → Run workflow:

- `props`: props JSON (leave empty to use `props.ci.json`)
- `tag`: release tag for the output

The run renders `out/video.mp4`, builds a 6-frame contact sheet, uploads both as artifacts, and
publishes the mp4 as a release asset.

## Layout

```
src/Story.tsx        the renderer: photo scenes, Ken Burns, crossfades, RTL captions, audio
src/Root.tsx         composition + duration from the timeline
props.json           the episode (real audio)
props.ci.json        same timeline, placeholder audio, used by CI
public/photos/       the photos + sources.json (author, licence, page)
scripts/sheet.mjs    contact sheet for the review step
scripts/sources-md.mjs  regenerate docs/SOURCES.md
scripts/audio-beats.mjs speech chunks from an audio file
docs/PLAYBOOK.md     the six steps in detail
docs/SKILL-NOTES.md  what was taken from the three skill repos and why
docs/SOURCES.md      photo attribution table
```
