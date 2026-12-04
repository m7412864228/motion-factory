import {AbsoluteFill, Audio, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Cairo';

const {fontFamily} = loadFont();

export type Scene = {text: string; seconds: number};
export type StoryProps = {scenes: Scene[]; audioUrl?: string};

const SceneView: React.FC<{text: string; frames: number}> = ({text, frames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 200}});
  const fadeOut = interpolate(frame, [frames - 10, frames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bgShift = interpolate(frame, [0, frames], [0, 40]);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${135 + bgShift}deg, #0b0b12, #2a1a3a)`,
        justifyContent: 'center',
        alignItems: 'center',
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          direction: 'rtl',
          fontFamily,
          fontSize: 96,
          fontWeight: 800,
          color: '#f5e6c8',
          textAlign: 'center',
          maxWidth: 1500,
          lineHeight: 1.4,
          transform: `translateY(${(1 - enter) * 60}px) scale(${0.9 + enter * 0.1})`,
          opacity: enter,
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

export const Story: React.FC<StoryProps> = ({scenes, audioUrl}) => {
  const {fps} = useVideoConfig();
  let start = 0;
  return (
    <AbsoluteFill>
      {audioUrl ? <Audio src={audioUrl} /> : null}
      {scenes.map((s, i) => {
        const frames = Math.round(s.seconds * fps);
        const from = start;
        start += frames;
        return (
          <Sequence key={i} from={from} durationInFrames={frames}>
            <SceneView text={s.text} frames={frames} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
