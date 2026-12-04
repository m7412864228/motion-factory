import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Cairo';

const {fontFamily} = loadFont('normal', {
  weights: ['400', '700', '800'],
  subsets: ['arabic', 'latin'],
});

export type Ken = {from?: number; to?: number; panX?: number; panY?: number};

export type Scene = {
  photo: string;
  start: number;
  end: number;
  caption?: string;
  sub?: string;
  ken?: Ken;
};

export type StoryProps = {
  audio?: string;
  audioVolume?: number;
  scenes: Scene[];
};

const CLAMP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
// Crossfade length in frames. Each scene is held XFADE frames past its own end so the
// next scene fades in on top of it instead of cutting to black.
const XFADE = 10;
const ACCENT = '#d4a24c';

const SceneView: React.FC<{scene: Scene; frames: number}> = ({scene, frames}) => {
  const frame = useCurrentFrame();
  const ken = scene.ken ?? {};
  const zFrom = ken.from ?? 1.06;
  const zTo = ken.to ?? 1.16;

  // Ken Burns. `room` is how far the scaled image can travel before an edge shows:
  // half the overflow on each side. Pan factors stay under 1 so nothing goes black.
  const scale = interpolate(frame, [0, frames], [zFrom, zTo], CLAMP);
  const room = Math.max(0, (scale - 1) * 50);
  const tx = (ken.panX ?? 0) * room;
  const ty = (ken.panY ?? 0) * room;

  const sceneOpacity = interpolate(frame, [0, XFADE, frames - XFADE, frames], [0, 1, 1, 0], CLAMP);
  const textIn = XFADE + 6;
  const textOpacity = interpolate(
    frame,
    [textIn, textIn + 10, Math.max(textIn + 11, frames - 26), frames - 12],
    [0, 1, 1, 0],
    CLAMP
  );

  return (
    <AbsoluteFill style={{opacity: sceneOpacity, backgroundColor: '#000'}}>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <Img
          src={staticFile(scene.photo)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `translate(${tx}%, ${ty}%) scale(${scale})`,
          }}
        />
      </AbsoluteFill>

      {/* legibility scrim: darker at the bottom where the text sits */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(to top, rgba(0,0,0,0.86) 0%, rgba(0,0,0,0.42) 30%, rgba(0,0,0,0) 58%)',
        }}
      />

      {scene.caption ? (
        <div
          style={{
            position: 'absolute',
            left: 84,
            right: 84,
            bottom: 232,
            direction: 'rtl',
            opacity: textOpacity,
          }}
        >
          <div
            style={{
              position: 'absolute',
              right: 0,
              top: 6,
              bottom: 6,
              width: 8,
              borderRadius: 4,
              background: ACCENT,
            }}
          />
          <div style={{paddingRight: 34, textAlign: 'right'}}>
            <div
              style={{
                fontFamily,
                fontSize: 72,
                fontWeight: 800,
                lineHeight: 1.28,
                color: '#f7f2e8',
                textShadow: '0 2px 20px rgba(0,0,0,0.6)',
              }}
            >
              {scene.caption}
            </div>
            {scene.sub ? (
              <div
                style={{
                  fontFamily,
                  fontSize: 40,
                  fontWeight: 400,
                  lineHeight: 1.45,
                  color: '#e3d9c7',
                  marginTop: 14,
                  textShadow: '0 2px 16px rgba(0,0,0,0.65)',
                }}
              >
                {scene.sub}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

export const Story: React.FC<StoryProps> = ({audio, audioVolume, scenes}) => {
  const {fps} = useVideoConfig();
  const last = scenes.length - 1;

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {audio ? <Audio src={staticFile(audio)} volume={audioVolume ?? 1} /> : null}
      {scenes.map((s, i) => {
        const from = Math.round(s.start * fps);
        const own = Math.max(1, Math.round((s.end - s.start) * fps));
        return (
          <Sequence
            key={`${i}-${s.photo}`}
            from={from}
            durationInFrames={i === last ? own : own + XFADE}
            name={`scene ${i + 1}`}
          >
            <SceneView scene={s} frames={i === last ? own : own + XFADE} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
