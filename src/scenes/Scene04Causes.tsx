import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Cairo';
import {Backdrop} from '../components/Backdrop';
import {Camera} from '../components/Camera';
import {WordReveal} from '../components/WordReveal';
import {COLORS, FONTS, SPRING} from '../theme';

const {fontFamily} = loadFont('normal', {weights: ['400', '700', '900'], subsets: ['arabic', 'latin']});

const FRAMES = 300;

const CARDS = [
  {title: 'غلاء المستوردات', body: 'لما الدولار يغلى، البضاعة اللي جاية من بره تغلى معاه', at: 12},
  {title: 'طلب أكبر من المعروض', body: 'فلوس أكتر بتلف ورا سلع أقل، والأسعار تطلع', at: 72},
  {title: 'توقعات الناس', body: 'لما الكل يتوقع غلا، بيشتري بدري، فيغلى فعلاً', at: 132},
];

const Icon: React.FC<{kind: number; color: string}> = ({kind, color}) => {
  if (kind === 0)
    return (
      <svg width={64} height={64} viewBox="0 0 100 100">
        <path d="M18 46 L50 18 L82 46 L82 84 L18 84 Z" fill="none" stroke={color} strokeWidth={8} strokeLinejoin="round" />
        <path d="M42 84 L42 60 L58 60 L58 84" fill="none" stroke={color} strokeWidth={8} />
      </svg>
    );
  if (kind === 1)
    return (
      <svg width={64} height={64} viewBox="0 0 100 100">
        <path d="M14 70 L36 46 L54 62 L86 28" fill="none" stroke={color} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M70 28 L86 28 L86 44" fill="none" stroke={color} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  return (
    <svg width={64} height={64} viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="30" fill="none" stroke={color} strokeWidth={8} />
      <circle cx="50" cy="50" r="6" fill={color} />
    </svg>
  );
};

export const Scene04Causes: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
      <Camera frames={FRAMES} from={1.04} to={1.09} panY={-14}>
        <Backdrop seed="inflation-causes" />

        <div style={{position: 'absolute', top: 96, left: 0, right: 0}}>
          <WordReveal text="ليه الأسعار بتغلى؟" starts={[4, 10, 16]} fontSize={86} weight={900} color={COLORS.text} />
        </div>

        {CARDS.map((c, i) => {
          const s = spring({frame: frame - c.at, fps, config: SPRING.snappy});
          const x = interpolate(s, [0, 1], [160, 0]);
          const op = interpolate(frame, [c.at, c.at + 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return (
            <div
              key={c.title}
              style={{
                position: 'absolute',
                left: 360,
                top: 300 + i * 210,
                width: 1200,
                height: 172,
                background: COLORS.surface,
                borderRadius: 28,
                border: `2px solid ${i === 0 ? COLORS.warn : COLORS.muted}33`,
                opacity: op,
                transform: `translateX(${x}px)`,
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: 28,
                padding: '0 44px',
                direction: 'rtl',
                boxSizing: 'border-box',
              }}
            >
              <div style={{width: 92, height: 92, borderRadius: 46, border: `3px solid ${COLORS.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
                <Icon kind={i} color={COLORS.gold} />
              </div>
              <div style={{textAlign: 'right'}}>
                <div style={{fontFamily, fontWeight: 900, fontSize: 50, color: COLORS.text, lineHeight: 1.2}}>{c.title}</div>
                <div style={{fontFamily, fontWeight: 400, fontSize: 34, color: COLORS.muted, lineHeight: 1.3, marginTop: 4}}>{c.body}</div>
              </div>
            </div>
          );
        })}
      </Camera>
    </AbsoluteFill>
  );
};
