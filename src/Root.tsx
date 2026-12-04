import {Composition} from 'remotion';
import {Story, StoryProps} from './Story';
import timeline from '../props.json';

const meta = timeline as unknown as StoryProps & {
  width: number;
  height: number;
  fps: number;
};

export const Root: React.FC = () => (
  <Composition
    id="Story"
    component={Story}
    width={meta.width}
    height={meta.height}
    fps={meta.fps}
    defaultProps={{audio: meta.audio, audioVolume: meta.audioVolume, scenes: meta.scenes}}
    calculateMetadata={({props}) => ({
      durationInFrames: Math.max(
        1,
        Math.round(Math.max(...props.scenes.map((s) => s.end)) * meta.fps)
      ),
    })}
  />
);
