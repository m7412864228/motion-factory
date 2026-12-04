# What we took from the three skill repos

All three were cloned and read as **untrusted third-party code**: nothing was executed, no script was
run, and no instruction inside them was followed. What is below is our own summary of what is useful,
what is safe, and what we deliberately left out.

- remotion-dev/skills: 10b5cd071dbddba63e0cf14f651a0dea529eae53
- whaleyxbt/claude-motion: 6f80380b91858dad66524a5b34e027dad656d538
- tradewithmeai/project-bright: 41b3a17c1e49663e86810c3e3eada7cba2316c2d

## 1. remotion-dev/skills (official Remotion agent skills)

**What it is.** 271 files, 174 of them markdown: the skills Remotion ships to coding agents, plus the
scripts that generate and validate them. `remotion-best-practices` is the umbrella; the useful
sub-skills are `remotion-markup` (compositions, timing, audio, fonts, images, ffmpeg, captions),
`remotion-create`, `remotion-elements`, `remotion-maps`, `remotion-license`, `remotion-docs`.

**Safety.** Clean. The only executable code is four repo-maintenance scripts (sync-*.ts,
validate-links.ts) that read `process.env.SKILLS_REPO_ROOT` and touch local files. No network calls,
no shelling out, no secrets, no instructions aimed at agents beyond normal documentation.

**What we took.**
- `remotion-markup/arabic-text.md`: the RTL rules this repo follows. Put `dir="rtl"` and `lang` on
  the container. Never split Arabic into per-letter spans, because a letter in its own box loses its
  joined form. If per-letter animation is ever needed, keep harakat and the lam-alef ligature in the
  same unit and pad units with U+200D. Load an Arabic font explicitly (we use Cairo). No
  `letterSpacing` or `textTransform` on Arabic.
- `remotion-markup/audio.md`, `images.md`, `ffmpeg.md`, `compositions.md`: element and timing
  patterns that match how `src/Story.tsx` is written.
- `remotion-license`: Remotion is free for individuals and small teams; a larger company needs a
  paid licence. Re-check before this pipeline is used commercially.

**Not taken.** The maps / three.js / interactivity skills (not needed), and the repo's own tooling.

## 2. whaleyxbt/claude-motion (MIT)

**What it is.** A motion-design toolkit for coding agents: taste rules with numbers, a self-review
loop, a Python sound engine, and a pipeline that renders HTML "web sims" frame by frame to 60fps.

**Safety.** Clean. `child_process` appears only in local tooling that shells out to ffmpeg, python
and a local Chromium (sims/capture.mjs, scripts/wave.mjs, scripts/py.mjs). No network calls, no
telemetry, no credential handling. `.mcp.json.example` is an example config with placeholder keys,
not active.

**What we took** (rewritten into docs/PLAYBOOK.md, not copied):
- The **review loop**: render a draft, build a contact sheet at every beat, look at it, check a fixed
  list, fix, repeat. Never call a video done without looking. `scripts/sheet.mjs` is our version.
- **Timing numbers**: entrances `bezier(0.16,1,0.3,1)`, exits at roughly half an entrance's
  duration, ~0.09s word stagger, reading holds of at least 1s for a short phrase, "when in doubt
  hold longer and animate less".
- **One timeline for picture and sound**, never hardcoding a start time inside a component.
- Anti-patterns: nothing important within ~60px of an edge, no text moving while it is being read,
  frame 0 must be a real image.

**Not taken.** The Python sfx engine and the web-sims capture pipeline: they need their own
dependencies and a different render path. Worth revisiting only if we generate sound design instead
of using the narrator's voice.

## 3. tradewithmeai/project-bright (MIT)

**What it is.** A 379-file Claude Code video studio: an agent authors Remotion productions from a
brief, plus a large skills library (build-film-section, judge-video, edl-scored-music,
footage-moment-triage, record-final-video, make-product-footage and more).

**Safety.** No exfiltration, no webhooks, no obfuscation. Two things to know before touching it:
- It expects optional API keys (OPENAI_API_KEY, ELEVENLABS_API_KEY, GOOGLE_AI_KEY) in a `.env`;
  `.env.example` is a template. Anything on those paths would send our content to third-party APIs,
  so none of it was run.
- It is Windows-first: CI runs `windows-latest` and scripts assume Windows paths and `py`. It would
  need real porting to run here.

**What we took** (ideas only, no code):
- **judge-video's core discipline**: split quality into (a) deterministic checks that have a right
  answer and (b) subjective calls, and never dress a hard failure as a taste opinion. A caption
  clipped by the frame is a FAIL, not a preference.
- Its **failure library** idea: keep a written list of failures we have actually shipped or rejected,
  each with a signature, and scan a new cut against it. Our checklist in docs/PLAYBOOK.md starts it.
- **footage-moment-triage**: cut to moments, not scenes; bound drift by analysing short chunks.

**Not taken.** The whole app: too heavy, Windows-bound, and it duplicates what this repo does with
far fewer moving parts. We did not import its skills directory.
