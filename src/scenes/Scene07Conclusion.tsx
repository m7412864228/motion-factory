import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Cairo';
import {noise2D} from '@remotion/noise';
import {Backdrop} from '../components/Backdrop';
import {Camera} from '../components/Camera';
import {WordReveal} from '../components/WordReveal';
import {COLORS, FONTS, SPRING} from '../theme';

const {fontFamily} = loadFont('normal', {weights: ['400', '700', '900'], subsets: ['arabic', 'latin']});

const FRAMES = 295;

export const Scene07Conclusion: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const slam = spring({frame: frame - 150, fps, config: SPRING.heavy});
  const shake = frame > 150 && frame < 176 ? noise2D('slam', frame * 0.9, 0) * 14 * (1 - (frame - 150) / 26) : 0;

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
      <Camera frames={FRAMES} from={1.06} to={1.0} panY={10}>
        <Backdrop seed="inflation-end" />

        <div style={{position: 'absolute', top: 180, left: 0, right: 0}}>
          <WordReveal text="التضخم مش رقم في نشرة الأخبار" starts={[8, 16, 24, 32, 40, 48]} fontSize={76} weight={700} color={COLORS.muted} />
        </div>

        <div
          style={{
            position: 'absolute',
            top: 420,
            left: 0,
            right: 0,
            transform: `translate(${shake}px, ${-shake * 0.6}px) scale(${interpolate(slam, [0, 1], [1.18, 1])})`,
            opacity: interpolate(slam, [0, 1], [0, 1]),
          }}
        >
          <div dir="rtl" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, fontFamily, fontWeight: 900, fontSize: 92, color: COLORS.text, lineHeight: 1.55}}>
            <div>
              ده فلوسك بتشتري{' '}
              <span style={{color: COLORS.warn, textShadow: `0 0 60px ${COLORS.warn}88`}}>أقل</span>
            </div>
            <div>كل سنة</div>
          </div>
        </div>

        <div style={{position: 'absolute', bottom: 140, left: 0, right: 0, textAlign: 'center', fontFamily, fontWeight: 400, fontSize: FONTS.sizes.body, color: COLORS.muted, opacity: interpolate(frame, [200, 235], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
          واللي فاهمها بيدير قراراته أهدى
        </div>
      </Camera>
    </AbsoluteFill>
  );
};
