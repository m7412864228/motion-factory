import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Cairo';
import {Backdrop} from '../components/Backdrop';
import {COLORS, EASE, SPRING} from '../theme';

const {fontFamily} = loadFont('normal', {weights: ['400', '700', '900'], subsets: ['arabic', 'latin']});

const FRAMES = 195;

export const Scene08Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const mask = interpolate(frame, [6, 44], [0, 150], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE.inOut});
  const sweep = interpolate(frame, [52, 92], [-40, 140], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE.inOut});
  const pill = spring({frame: frame - 96, fps, config: SPRING.snappy});
  const pulse = 1 + Math.sin(Math.max(0, frame - 110) / 9) * 0.03;

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
      <Backdrop seed="inflation-outro" />

      <div style={{position: 'absolute', top: 380, left: 0, right: 0, textAlign: 'center'}}>
        <div
          style={{
            display: 'inline-block',
            fontFamily,
            fontWeight: 900,
            fontSize: 130,
            color: COLORS.gold,
            clipPath: `circle(${mask}% at 50% 50%)`,
            letterSpacing: 2,
          }}
        >
          الراوي المجهول
        </div>
        <div
          style={{
            position: 'absolute',
            top: -30,
            bottom: -30,
            left: `${sweep}%`,
            width: 180,
            background: `linear-gradient(100deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.55) 50%, rgba(255,255,255,0) 100%)`,
            mixBlendMode: 'screen',
            pointerEvents: 'none',
          }}
        />
      </div>

      <div style={{position: 'absolute', top: 620, left: 0, right: 0, textAlign: 'center'}}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 18,
            padding: '18px 48px',
            borderRadius: 999,
            border: `4px solid ${COLORS.gold}`,
            background: `${COLORS.gold}14`,
            fontFamily,
            fontWeight: 700,
            fontSize: 46,
            color: COLORS.gold,
            opacity: interpolate(pill, [0, 1], [0, 1]),
            transform: `scale(${interpolate(pill, [0, 1], [0.86, 1]) * pulse})`,
          }}
        >
          اشترك وفعّل الجرس
        </div>
      </div>
    </AbsoluteFill>
  );
};
