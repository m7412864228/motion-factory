import {Composition} from 'remotion';
import {Story, StoryProps} from './Story';
import {InflationVideo} from './InflationVideo';
import {VerticalVideo} from './vertical/VerticalVideo';
import {GULF_INFLATION} from './vertical/theme';
import timeline from '../props.json';

const meta = timeline as unknown as StoryProps & {
  width: number;
  height: number;
  fps: number;
};

export const Root: React.FC = () => (
  <>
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
  <Composition id="Inflation" component={InflationVideo} width={1920} height={1080} fps={30} durationInFrames={2572} />
  <Composition id="Vertical" component={VerticalVideo} width={1080} height={1920} fps={30} durationInFrames={2138} defaultProps={GULF_INFLATION} />
  </>
);
