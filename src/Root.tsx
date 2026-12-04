import {Composition} from 'remotion';
import {Story, StoryProps} from './Story';

const FPS = 30;

const defaultProps: StoryProps = {
  audioUrl: '',
  scenes: [
    {text: 'جيش قمبيز الضائع', seconds: 4},
    {text: 'خمسين ألف جندي دخلوا الصحراء... ولم يعد أحد', seconds: 6},
  ],
};

export const Root: React.FC = () => (
  <Composition
    id="Story"
    component={Story}
    width={1920}
    height={1080}
    fps={FPS}
    defaultProps={defaultProps}
    calculateMetadata={({props}) => ({
      durationInFrames: Math.max(
        1,
        Math.round(props.scenes.reduce((s, x) => s + x.seconds, 0) * FPS)
      ),
    })}
  />
);
