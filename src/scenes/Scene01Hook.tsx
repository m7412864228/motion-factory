import React from 'react';
import {AbsoluteFill, interpolate, interpolateColors, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Cairo';
import {Backdrop} from '../components/Backdrop';
import {COLORS, EASE, FONTS, MOTION, SPRING, VIDEO} from '../theme';

const {fontFamily} = loadFont('normal', {weights: ['400', '700', '900'], subsets: ['arabic', 'latin']});

const HEADLINE = 'الجنيه اللي في جيبك بيشتري أقل كل سنة؟'.split(' ');
const KEY_WORD = 'أقل';

// Scene 1 timeline, in frames, all relative to the scene start.
const VO = {
  // word start times taken from the recorded voiceover (silencedetect + character-weighted split)
  line1: [6, 21, 32, 42, 52, 67, 75, 80],
  line2: 95,
  line3: 118,
} as const;

const T = {
  dropEnd: 26,
  bounceEnd: 46,
  shockwaveEnd: 26 + 20,
  shrinkEnd: 26 + 120,
  wordsStart: 40,
} as const;

const BASELINE = 300; // y of the ground the coin lands on
const COIN = 190; // coin diameter

const Coin: React.FC<{y: number; scale: number; squash: number; color: string; blur: boolean; spin: number; float: number}> = ({
  y,
  scale,
  squash,
  color,
  blur,
  spin,
  float,
}) => (
  <div
    style={{
      position: 'absolute',
      left: VIDEO.width / 2 - COIN / 2,
      top: y - COIN / 2 + float,
      width: COIN,
      height: COIN,
      borderRadius: '50%',
      background: `radial-gradient(circle at 38% 32%, ${color} 0%, ${color} 52%, rgba(0,0,0,0.35) 100%)`,
      boxShadow: blur ? `0 18px 40px rgba(0,0,0,0.45)` : `0 10px 24px rgba(0,0,0,0.4)`,
      transform: `rotate(${spin}deg) scale(${scale}) scaleY(${squash})`,
      filter: blur ? 'blur(0.6px)' : 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <div
      style={{
        width: COIN * 0.62,
        height: COIN * 0.62,
        borderRadius: '50%',
        border: `8px solid rgba(0,0,0,0.28)`,
        boxSizing: 'border-box',
      }}
    />
  </div>
);

const Shockwave: React.FC<{progress: number}> = ({progress}) => {
  if (progress <= 0 || progress >= 1) return null;
  const scale = interpolate(progress, [0, 1], [0, 6], {easing: EASE.out});
  const stroke = interpolate(progress, [0, 1], [10, 0]);
  const opacity = interpolate(progress, [0, 0.15, 1], [0, 0.85, 0]);
  return (
    <div
      style={{
        position: 'absolute',
        left: VIDEO.width / 2 - COIN / 2,
        top: BASELINE - COIN / 2,
        width: COIN,
        height: COIN,
        borderRadius: '50%',
        border: `${stroke}px solid ${COLORS.gold}`,
        opacity,
        transform: `scale(${scale})`,
        boxSizing: 'border-box',
      }}
    />
  );
};

export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // 1. drop with a spring, then a damped bounce
  const drop = spring({frame, fps, config: SPRING.snappy, durationInFrames: T.dropEnd});
  const fallY = interpolate(drop, [0, 1], [-COIN, BASELINE]);
  const bounce = frame > T.dropEnd ? Math.sin(((frame - T.dropEnd) / (T.bounceEnd - T.dropEnd)) * Math.PI) * 46 * (1 - (frame - T.dropEnd) / (T.bounceEnd - T.dropEnd)) : 0;
  const y = fallY - bounce;

  // 2. squash and stretch on impact
  const squash = interpolate(frame, [T.dropEnd - 2, T.dropEnd + 3, T.dropEnd + 8, T.dropEnd + 14], [1, 0.8, 1.05, 1], {
    easing: EASE.overshoot,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 3. shrink and desaturate over four seconds
  const shrink = interpolate(frame, [T.dropEnd, T.shrinkEnd], [1, 0.55], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE.inOut,
  });
  const color = interpolateColors(frame, [T.dropEnd, T.shrinkEnd], [COLORS.gold, COLORS.muted]);

  // 4. shockwave on impact
  const wave = interpolate(frame, [T.dropEnd, T.shockwaveEnd], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // 5. camera: slow push-in with one degree of roll
  const camProgress = interpolate(frame, [0, VIDEO.fps * 8], [0, 1], {extrapolateRight: 'clamp'});
  const camScale = interpolate(camProgress, [0, 1], [1, 1.08]);
  const camRoll = interpolate(camProgress, [0, 1], [0, 1]);

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
      <AbsoluteFill style={{transform: `scale(${camScale}) rotate(${camRoll}deg)`}}>
        <Backdrop seed="inflation-hook" />

        {/* back layer: faint rings drifting slower than everything else */}
        <AbsoluteFill style={{opacity: 0.3}}>
          {[0, 1, 2].map((i) => {
            const drift = frame * 0.12 * (i + 1) * 0.4;
            const size = 520 + i * 260;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: VIDEO.width / 2 - size / 2 + Math.sin((frame + i * 60) / 90) * 24,
                  top: BASELINE - size / 2 - drift,
                  width: size,
                  height: size,
                  borderRadius: '50%',
                  border: `${6}px solid ${COLORS.surface}`,
                }}
              />
            );
          })}
        </AbsoluteFill>

        {/* mid layer: the coin and its shockwave */}
        <AbsoluteFill style={{transform: `translateY(${Math.sin(frame / 30) * 4}px)`}}>
          {frame < T.dropEnd ? (
            <div
              style={{
                position: 'absolute',
                left: VIDEO.width / 2 - 5,
                top: Math.max(0, y - COIN / 2 - 180),
                width: 10,
                height: Math.min(180, Math.max(0, y - COIN / 2)),
                borderRadius: 5,
                background: `linear-gradient(to bottom, rgba(242,193,78,0) 0%, rgba(242,193,78,0.55) 100%)`,
                opacity: 0.9,
              }}
            />
          ) : null}
          <Shockwave progress={wave} />
          <Coin
            y={y}
            scale={shrink}
            squash={squash}
            color={color}
            blur={frame < T.dropEnd}
            spin={frame * 0.35}
            float={Math.sin(frame / 22) * 6}
          />
        </AbsoluteFill>

        {/* baseline */}
        <div
          style={{
            position: 'absolute',
            left: VIDEO.width / 2 - 420,
            top: BASELINE + 6,
            width: 840,
            height: 6,
            borderRadius: 3,
            background: `linear-gradient(90deg, rgba(242,193,78,0) 0%, rgba(242,193,78,0.55) 50%, rgba(242,193,78,0) 100%)`,
          }}
        />

        {/* foreground layer: the headline, word by word */}
        <div
          style={{
            position: 'absolute',
            left: (VIDEO.width - VIDEO.safeWidth) / 2,
            top: 380,
            width: VIDEO.safeWidth,
            direction: 'rtl',
            textAlign: 'center',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0 22px',
          }}
        >
          {HEADLINE.map((word, i) => {
            const start = VO.line1[i] ?? T.wordsStart + i * MOTION.stagger;
            const s = spring({frame: frame - start, fps, config: SPRING.snappy});
            const opacity = interpolate(frame, [start, start + 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
            const scale = interpolate(s, [0, 1], [MOTION.enterFrom, 1]);
            const isKey = word.replace(/[؟?]/g, '') === KEY_WORD;
            return (
              <span
                key={`${word}-${i}`}
                style={{
                  fontFamily,
                  fontWeight: 900,
                  fontSize: FONTS.sizes.headline,
                  lineHeight: 1.35,
                  color: isKey ? COLORS.warn : COLORS.text,
                  opacity,
                  transform: `scale(${scale})`,
                  display: 'inline-block',
                  textShadow: isKey ? `0 0 34px rgba(255,90,60,0.45)` : 'none',
                }}
              >
                {word}
              </span>
            );
          })}
        </div>

        {/* line 2: the spoken "ليه كده؟" lands at 3.16s */}
        <div
          style={{
            position: 'absolute',
            top: 700,
            left: 0,
            right: 0,
            textAlign: 'center',
            direction: 'rtl',
            fontFamily,
            fontWeight: 900,
            fontSize: FONTS.sizes.headline,
            lineHeight: 1.2,
            color: COLORS.warn,
            opacity: interpolate(frame, [VO.line2, VO.line2 + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
            transform: `scale(${interpolate(spring({frame: frame - VO.line2, fps, config: SPRING.snappy}), [0, 1], [0.86, 1])})`,
            textShadow: '0 0 46px rgba(255,90,60,0.5)',
          }}
        >
          ليه كده؟
        </div>

        {/* line 3: the spoken promise, small and muted, carries the scene to its end */}
        <div
          style={{
            position: 'absolute',
            top: 890,
            left: 0,
            right: 0,
            textAlign: 'center',
            direction: 'rtl',
            fontFamily,
            fontWeight: 400,
            fontSize: FONTS.sizes.body,
            color: COLORS.muted,
            opacity: interpolate(frame, [VO.line3, VO.line3 + 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          }}
        >
          تعالى نفهم الموضوع ده في دقيقة ونص
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
