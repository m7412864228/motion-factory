import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Cairo';
import {COLORS, FONTS, MOTION, SPRING} from '../theme';

const {fontFamily} = loadFont('normal', {weights: ['400', '700', '900'], subsets: ['arabic', 'latin']});

// Arabic headline that reveals word by word. Never per letter: a letter in its own box loses
// its joined form, so the unit here is always a whole word.
export const WordReveal: React.FC<{
  text: string;
  starts: number[];
  fontSize?: number;
  weight?: 400 | 700 | 900;
  color?: string;
  highlight?: string;
  highlightColor?: string;
  maxWidth?: number;
  lineHeight?: number;
}> = ({
  text,
  starts,
  fontSize = FONTS.sizes.headline,
  weight = 900,
  color = COLORS.text,
  highlight,
  highlightColor = COLORS.warn,
  maxWidth = 1500,
  lineHeight = 1.3,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = text.split(' ');

  return (
    <div
      dir="rtl"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: `0 ${fontSize * 0.2}px`,
        maxWidth,
        margin: '0 auto',
        direction: 'rtl',
      }}
    >
      {words.map((word, i) => {
        const start = starts[i] ?? starts[starts.length - 1] + (i - starts.length + 1) * MOTION.stagger;
        const s = spring({frame: frame - start, fps, config: SPRING.snappy});
        const opacity = interpolate(frame, [start, start + 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const isKey = highlight ? word.replace(/[؟?،.]/g, '') === highlight : false;
        return (
          <span
            key={`${word}-${i}`}
            style={{
              fontFamily,
              fontWeight: weight,
              fontSize,
              lineHeight,
              color: isKey ? highlightColor : color,
              opacity,
              display: 'inline-block',
              transform: `scale(${interpolate(s, [0, 1], [MOTION.enterFrom, 1])})`,
              textShadow: isKey ? `0 0 34px ${highlightColor}66` : 'none',
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};
