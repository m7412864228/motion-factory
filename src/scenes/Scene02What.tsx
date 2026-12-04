import React from 'react';
import {AbsoluteFill, interpolate, interpolateColors, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Cairo';
import {evolvePath} from '@remotion/paths';
import {Backdrop} from '../components/Backdrop';
import {Camera} from '../components/Camera';
import {Odometer} from '../components/Odometer';
import {WordReveal} from '../components/WordReveal';
import {COLORS, EASE, FONTS, SPRING, VIDEO} from '../theme';

const {fontFamily} = loadFont('normal', {weights: ['400', '700', '900'], subsets: ['arabic', 'latin']});

const FRAMES = 430;
const RIM_Y = 430;
const A_X = 560;
const B_X = 1360;
const BW = 380;
const BH = 210;

// Illustrative basket. The badge on screen says so; the numbers are not claimed as data.
const ITEMS = [
  {name: 'عيش', price: [20, 25], dx: -118, drop: 26},
  {name: 'لبن', price: [15, 18], dx: 0, drop: 46},
  {name: 'رز', price: [40, 46], dx: 118, drop: 66},
] as const;

const Basket: React.FC<{tint: string; opacity?: number}> = ({tint, opacity = 1}) => (
  <svg width={BW + 20} height={BH + 50} style={{position: 'absolute', left: -(BW + 20) / 2, top: 0, opacity}}>
    <path
      d={`M14 12 L${BW + 6} 12 L${BW - 14} ${BH} Q${BW / 2} ${BH + 26} 34 ${BH} Z`}
      fill="none"
      stroke={tint}
      strokeWidth={9}
      strokeLinejoin="round"
    />
    <path d={`M14 12 L${BW + 6} 12`} stroke={tint} strokeWidth={16} strokeLinecap="round" />
  </svg>
);

const ItemIcon: React.FC<{kind: number; size?: number}> = ({kind, size = 96}) => {
  const color = COLORS.text;
  if (kind === 0)
    return (
      <svg width={size} height={size} viewBox="0 0 100 100">
        <rect x="10" y="36" width="80" height="38" rx="19" fill={color} opacity={0.92} />
        <path d="M26 36 Q50 16 74 36" stroke={color} strokeWidth={7} fill="none" opacity={0.5} />
      </svg>
    );
  if (kind === 1)
    return (
      <svg width={size} height={size} viewBox="0 0 100 100">
        <rect x="32" y="30" width="36" height="54" rx="6" fill={color} opacity={0.92} />
        <path d="M32 30 L50 10 L68 30 Z" fill={color} opacity={0.55} />
      </svg>
    );
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <path d="M26 42 Q26 24 50 24 Q74 24 74 42 L78 82 Q78 90 50 90 Q22 90 22 82 Z" fill={color} opacity={0.92} />
      <path d="M36 42 Q50 32 64 42" stroke={COLORS.bg} strokeWidth={6} fill="none" opacity={0.45} />
    </svg>
  );
};

const PriceTag: React.FC<{from: number; to: number; start: number}> = ({from, to, start}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const flip = spring({frame: frame - start, fps, config: SPRING.snappy});
  const p = interpolate(frame, [start + 8, start + 26], [from, to], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE.out,
  });
  return (
    <div
      style={{
        transform: `rotateX(${interpolate(flip, [0, 1], [88, 0])}deg)`,
        background: COLORS.surface,
        border: `3px solid ${COLORS.gold}`,
        borderRadius: 16,
        padding: '4px 14px',
        fontFamily,
        fontWeight: 700,
        fontSize: 32,
        color: COLORS.gold,
        whiteSpace: 'nowrap',
      }}
    >
      {Math.round(p)}
    </div>
  );
};

const Item: React.FC<{item: (typeof ITEMS)[number]; index: number; tagStart: number}> = ({item, index, tagStart}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - item.drop, fps, config: SPRING.snappy});
  const y = interpolate(s, [0, 1], [-420, 0]);
  const bob = Math.sin(((frame - item.drop) / 26) * Math.PI * 2) * 6;

  return (
    <div style={{position: 'absolute', left: item.dx - 55, top: -180, width: 110, textAlign: 'center'}}>
      <div style={{transform: `translateY(${y + bob}px)`}}>
        <ItemIcon kind={index} />
        <div style={{marginTop: 6}}>
          <PriceTag from={item.price[0]} to={item.price[1]} start={tagStart} />
        </div>
      </div>
    </div>
  );
};

export const Scene02What: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const slide = spring({frame, fps, config: SPRING.smooth, durationInFrames: 30});
  const aX = interpolate(slide, [0, 1], [2500, A_X]);

  const tintA = interpolateColors(frame, [130, 200], [COLORS.gold, COLORS.warn]);

  const bIn = spring({frame: frame - 250, fps, config: SPRING.snappy});
  const bOpacity = interpolate(frame, [250, 280], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const arrowPath = 'M 800 566 C 900 520, 1040 520, 1130 566';
  const arrow = evolvePath(interpolate(frame, [300, 340], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), arrowPath);

  const pan = interpolate(frame, [300, FRAMES], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE.inOut});

  const label: React.CSSProperties = {
    position: 'absolute',
    top: 840,
    width: 320,
    textAlign: 'center',
    fontFamily,
    fontWeight: 700,
    fontSize: FONTS.sizes.sub,
    color: COLORS.muted,
  };

  const fadeIn = (at: number) => interpolate(frame, [at, at + 22], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
      <Camera frames={FRAMES} from={1.02} to={1.07} panX={-70 * pan} roll={0}>
        <Backdrop seed="inflation-what" />

        <div style={{position: 'absolute', top: 74, left: 0, right: 0}}>
          <WordReveal text="نفس السلة… بس أغلى" starts={[10, 16, 22, 28]} fontSize={FONTS.sizes.sub} weight={700} color={COLORS.muted} />
        </div>

        {/* basket A */}
        <div style={{position: 'absolute', left: aX, top: RIM_Y}}>
          <Basket tint={tintA} />
          {ITEMS.map((item, i) => (
            <Item key={item.name} item={item} index={i} tagStart={140 + i * 8} />
          ))}
        </div>
        <div style={{position: 'absolute', left: aX - 110, top: 690, opacity: fadeIn(200)}}>
          <Odometer from={75} to={89} start={210} duration={32} size={104} color={COLORS.warn} />
        </div>
        <div style={{...label, left: aX - 160, opacity: fadeIn(200)}}>النهاردة</div>

        {/* basket B */}
        <div
          style={{
            position: 'absolute',
            left: B_X,
            top: RIM_Y,
            opacity: bOpacity,
            transform: `translateY(${(1 - bIn) * 70}px)`,
          }}
        >
          <Basket tint={COLORS.warn} />
          {ITEMS.map((item, i) => (
            <Item key={`b-${item.name}`} item={item} index={i} tagStart={250 + i * 8} />
          ))}
        </div>
        <div style={{position: 'absolute', left: B_X - 110, top: 690, opacity: bOpacity}}>
          <Odometer from={89} to={128} start={300} duration={34} size={104} color={COLORS.warn} />
        </div>
        <div style={{...label, left: B_X - 160, opacity: bOpacity}}>بعد سنة</div>

        <svg width={VIDEO.width} height={VIDEO.height} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
          <path
            d={arrowPath}
            stroke={COLORS.gold}
            strokeWidth={7}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={arrow.strokeDasharray}
            strokeDashoffset={arrow.strokeDashoffset}
          />
          <path d="M 1118 546 L 1140 570 L 1110 574" stroke={COLORS.gold} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={frame > 336 ? 1 : 0} />
        </svg>

        <div
          style={{
            position: 'absolute',
            top: 52,
            left: 60,
            padding: '8px 22px',
            borderRadius: 999,
            border: `3px solid ${COLORS.muted}`,
            color: COLORS.muted,
            fontFamily,
            fontWeight: 400,
            fontSize: FONTS.sizes.label,
            opacity: fadeIn(0),
          }}
        >
          مثال توضيحي
        </div>
      </Camera>
    </AbsoluteFill>
  );
};
