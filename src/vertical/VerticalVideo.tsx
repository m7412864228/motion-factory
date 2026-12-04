import React from 'react';
import {AbsoluteFill, Audio, interpolate, interpolateColors, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {loadFont} from '@remotion/google-fonts/Cairo';
import {evolvePath} from '@remotion/paths';
import {noise2D} from '@remotion/noise';
import {Backdrop} from '../components/Backdrop';
import {Odometer} from '../components/Odometer';
import {WordReveal} from '../components/WordReveal';
import {COLORS, EASE, SPRING} from '../theme';
import {GULF_INFLATION, V, VProps} from './theme';

const {fontFamily} = loadFont('normal', {weights: ['400', '700', '900'], subsets: ['arabic', 'latin']});

const fade = (f: number, at: number, d = 16) => interpolate(f, [at, at + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

const Stage: React.FC<{seed: string; children: React.ReactNode}> = ({seed, children}) => (
  <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
    <Backdrop seed={seed} />
    {children}
  </AbsoluteFill>
);

const Title: React.FC<{text: string; starts: number[]; size?: number; top?: number; color?: string}> = ({text, starts, size = V.sizes.headline, top = V.titleTop, color = COLORS.text}) => (
  <div style={{position: 'absolute', top, left: V.margin, width: V.safeWidth}}>
    <WordReveal text={text} starts={starts} fontSize={size} weight={900} color={color} maxWidth={V.safeWidth} />
  </div>
);

const Caption: React.FC<{text: string; at: number; size?: number; top?: number; color?: string; weight?: 400 | 700 | 900}> = ({text, at, size = V.sizes.sub, top = V.captionTop, color = COLORS.text, weight = 700}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', top, left: V.margin, width: V.safeWidth, textAlign: 'center', fontFamily, fontWeight: weight, fontSize: size, color, lineHeight: 1.35, opacity: fade(f, at)}}>
      {text}
    </div>
  );
};

// 1 — hook
const V1: React.FC<{p: VProps}> = ({p}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const drop = spring({frame: f - 6, fps, config: SPRING.snappy});
  const y = interpolate(drop, [0, 1], [-500, 0]);
  return (
    <Stage seed="v-hook">
      <div style={{position: 'absolute', top: 640 + y, left: 540 - 90, width: 180, height: 180, borderRadius: 90, background: `radial-gradient(circle at 34% 30%, #FFE7A6, ${COLORS.gold} 55%, #A87A1E 100%)`, boxShadow: `0 0 90px ${COLORS.gold}55`}} />
      <div style={{position: 'absolute', top: 880, left: V.margin, width: V.safeWidth}}>
        <WordReveal text={p.scene1.line} starts={[10, 18, 26, 34]} fontSize={92} weight={900} color={COLORS.text} maxWidth={V.safeWidth} />
      </div>
      <div style={{position: 'absolute', top: 1160, left: V.margin, width: V.safeWidth}}>
        <WordReveal text={p.scene1.punch} starts={[44, 52, 60]} fontSize={92} weight={900} color={COLORS.warn} maxWidth={V.safeWidth} />
      </div>
      <Caption text={p.scene1.sub} at={95} size={V.sizes.sub} top={1330} color={COLORS.muted} weight={400} />
    </Stage>
  );
};

// 2 — same basket, dearer
const V2: React.FC<{p: VProps}> = ({p}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const bIn = spring({frame: f - 150, fps, config: SPRING.snappy});
  const bw = 620;
  const bh = 250;
  const Basket: React.FC<{tint: string}> = ({tint}) => (
    <svg width={bw} height={bh + 40} style={{position: 'absolute', left: 540 - bw / 2, top: 0}}>
      <path d={`M10 12 L${bw - 10} 12 L${bw - 40} ${bh} Q${bw / 2} ${bh + 30} 40 ${bh} Z`} fill="none" stroke={tint} strokeWidth={9} strokeLinejoin="round" />
      <path d={`M10 12 L${bw - 10} 12`} stroke={tint} strokeWidth={16} strokeLinecap="round" />
    </svg>
  );
  return (
    <Stage seed="v-what">
      <Title text={p.scene2.title} starts={[8, 16, 24, 32]} size={72} />
      <div style={{position: 'absolute', top: 430, left: 0, width: 1080}}>
        <Basket tint={interpolateColors(f, [130, 200], [COLORS.gold, COLORS.warn])} />
        <div style={{position: 'absolute', top: 120, left: 0, width: 1080, display: 'flex', flexDirection: 'row', justifyContent: 'center', gap: 16}}>
          {p.scene2.items.map((it, i) => {
            const s2 = spring({frame: f - (24 + i * 10), fps, config: SPRING.snappy});
            return (
              <div key={it} style={{opacity: fade(f, 24 + i * 10), transform: `translateY(${(1 - s2) * 40}px)`, fontFamily, fontWeight: 900, fontSize: 38, color: COLORS.bg, background: COLORS.gold, borderRadius: 14, padding: '10px 24px', boxShadow: `0 6px 24px ${COLORS.gold}33`}}>{it}</div>
            );
          })}
        </div>
        <div style={{position: 'absolute', top: 300, left: 0, width: 1080, textAlign: 'center'}}>
          <Odometer from={p.scene2.totalA - 14} to={p.scene2.totalA} start={110} duration={26} size={104} color={COLORS.warn} />
          <div style={{fontFamily, fontWeight: 700, fontSize: 40, color: COLORS.muted, marginTop: 6, opacity: fade(f, 120)}}>{p.scene2.labelA}</div>
        </div>
      </div>
      <div style={{position: 'absolute', top: 1030, left: 0, width: 1080, opacity: fade(f, 150, 24), transform: `translateY(${(1 - bIn) * 60}px)`}}>
        <Basket tint={COLORS.warn} />
        <div style={{position: 'absolute', top: 120, left: 0, width: 1080, display: 'flex', flexDirection: 'row', justifyContent: 'center', gap: 16}}>
          {p.scene2.items.map((it) => (
            <div key={`b-${it}`} style={{fontFamily, fontWeight: 900, fontSize: 38, color: COLORS.bg, background: COLORS.warn, borderRadius: 14, padding: '10px 24px'}}>{it}</div>
          ))}
        </div>
        <div style={{position: 'absolute', top: 300, left: 0, width: 1080, textAlign: 'center'}}>
          <Odometer from={p.scene2.totalA} to={p.scene2.totalB} start={170} duration={32} size={104} color={COLORS.warn} />
          <div style={{fontFamily, fontWeight: 700, fontSize: 40, color: COLORS.muted, marginTop: 6}}>{p.scene2.labelB}</div>
        </div>
      </div>
      <div style={{position: 'absolute', top: 86, left: V.margin, padding: '8px 22px', borderRadius: 999, border: `3px solid ${COLORS.muted}`, color: COLORS.muted, fontFamily, fontSize: V.sizes.label, opacity: fade(f, 0)}}>
        {p.scene2.badge}
      </div>
    </Stage>
  );
};

// 3 — the measured chart
const V3: React.FC<{p: VProps}> = ({p}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const L = 150;
  const R = 930;
  const TOP = 560;
  const BASE = 1280;
  const n = p.scene3.points.length;
  const x = (i: number) => L + ((R - L) * i) / (n - 1);
  const y = (v: number) => BASE - (v / p.scene3.max) * (BASE - TOP);
  const d = p.scene3.points.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${y(pt.v)}`).join(' ');
  const draw = evolvePath(interpolate(f, [50, 200], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE.inOut}), d);
  const peak = p.scene3.points.reduce((a, b) => (b.v > a.v ? b : a), p.scene3.points[0]);
  return (
    <Stage seed="v-measured">
      <Title text={p.scene3.title} starts={[6, 14, 22]} size={76} />
      <div style={{position: 'absolute', top: 330, left: V.margin, width: V.safeWidth, textAlign: 'center', fontFamily, fontSize: V.sizes.label, color: COLORS.muted}}>{p.scene3.unit}</div>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {[0, 10, 20, 30, 40].map((g) => (
          <g key={g}>
            <line x1={L} y1={y(g)} x2={R} y2={y(g)} stroke={COLORS.muted} strokeWidth={1.5} opacity={g === 0 ? 0.5 : 0.15} />
            <text x={L - 44} y={y(g) + 9} fill={COLORS.muted} fontFamily={fontFamily} fontSize={24} opacity={0.6}>{g}</text>
          </g>
        ))}
        <path d={d} fill="none" stroke={COLORS.gold} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={draw.strokeDasharray} strokeDashoffset={draw.strokeDashoffset} />
      </svg>
      {p.scene3.points.map((pt, i) => {
        const s = spring({frame: f - (70 + i * 40), fps, config: SPRING.snappy});
        return (
          <div key={pt.year} style={{position: 'absolute', left: x(i) - 90, top: y(pt.v) - 110, width: 180, textAlign: 'center', opacity: fade(f, 70 + i * 40), transform: `scale(${interpolate(s, [0, 1], [0.7, 1])})`}}>
            <div style={{fontFamily, fontWeight: 900, fontSize: 46, color: pt.v === peak.v ? COLORS.warn : COLORS.text}}>{pt.v.toFixed(1)}</div>

          </div>
        );
      })}
      {p.scene3.points.map((pt, i) => (
        <div key={`y-${pt.year}`} style={{position: 'absolute', left: x(i) - 90, top: BASE + 34, width: 180, textAlign: 'center', fontFamily, fontWeight: 700, fontSize: 30, color: COLORS.muted, opacity: fade(f, 70 + i * 40)}}>{pt.year}</div>
      ))}
      <div style={{position: 'absolute', top: 1400, left: V.margin, width: V.safeWidth, textAlign: 'center', fontFamily, fontSize: 26, color: COLORS.muted, opacity: fade(f, 320)}}>{p.scene3.source}</div>
    </Stage>
  );
};


// 3 — what inflation is, in one word
const VDef: React.FC<{p: VProps}> = ({p}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - 10, fps, config: SPRING.heavy});
  return (
    <Stage seed="v-def">
      <div style={{position: 'absolute', top: 620, left: 0, width: 1080, textAlign: 'center', fontFamily, fontWeight: 900, fontSize: 168, color: COLORS.gold, opacity: fade(f, 10, 12), transform: `scale(${interpolate(s, [0, 1], [1.2, 1])})`, textShadow: `0 0 80px ${COLORS.gold}44`}}>
        {p.def.word}
      </div>
      <div style={{position: 'absolute', top: 900, left: V.margin, width: V.safeWidth}}>
        <WordReveal text={p.def.line} starts={[70, 80, 90, 100, 110]} fontSize={V.sizes.headline} weight={900} color={COLORS.text} maxWidth={V.safeWidth} />
      </div>
    </Stage>
  );
};

// 7 — the disclaimer beat
const VDisc: React.FC<{p: VProps}> = ({p}) => {
  const f = useCurrentFrame();
  return (
    <Stage seed="v-disc">
      <div style={{position: 'absolute', top: 620, left: 0, width: 1080, textAlign: 'center'}}>
        <svg width={220} height={240} style={{margin: '0 auto'}}>
          <path d="M 110 10 L 200 44 L 200 116 Q 200 172 110 215 Q 20 172 20 116 L 20 44 Z" fill="none" stroke={COLORS.gold} strokeWidth={7} strokeLinejoin="round" opacity={0.9} />
        </svg>
      </div>
      <div style={{position: 'absolute', top: 960, left: V.margin, width: V.safeWidth, textAlign: 'center', fontFamily, fontWeight: 700, fontSize: 56, color: COLORS.text, lineHeight: 1.5, opacity: fade(f, 20)}}>
        {p.scene6.disclaimer}
      </div>
    </Stage>
  );
};

// 5 — the three causes
const V4: React.FC<{p: VProps}> = ({p}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <Stage seed="v-causes">
      <Title text={p.scene4.title} starts={[4, 12, 20]} size={76} />
      {p.scene4.cards.map((c, i) => {
        const s = spring({frame: f - (20 + i * 60), fps, config: SPRING.snappy});
        return (
          <div
            key={c.title}
            style={{
              position: 'absolute',
              left: V.margin,
              top: 430 + i * 300,
              width: V.safeWidth,
              minHeight: 250,
              background: COLORS.surface,
              borderRadius: 30,
              border: `2px solid ${i === 0 ? COLORS.warn : COLORS.muted}33`,
              padding: '30px 40px',
              boxSizing: 'border-box',
              direction: 'rtl',
              opacity: fade(f, 20 + i * 60),
              transform: `translateY(${(1 - s) * 50}px)`,
            }}
          >
            <div style={{fontFamily, fontWeight: 900, fontSize: 52, color: COLORS.text, lineHeight: 1.25}}>{c.title}</div>
            <div style={{fontFamily, fontWeight: 400, fontSize: 36, color: COLORS.muted, lineHeight: 1.4, marginTop: 12}}>{c.body}</div>
          </div>
        );
      })}
    </Stage>
  );
};

// 5 — purchasing power draining
const V5: React.FC<{p: VProps}> = ({p}) => {
  const f = useCurrentFrame();
  const drain = interpolate(f, [20, 200], [1, p.scene5.to / p.scene5.from], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE.inOut});
  const warm = interpolateColors(interpolate(f, [40, 240], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), [0, 1], ['rgba(255,90,60,0)', 'rgba(255,90,60,0.2)']);
  const wipe = interpolate(f, [150, 205], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE.out});
  const BAR_T = 520;
  const BAR_B = 1180;
  const BAR_H = BAR_B - BAR_T;
  return (
    <Stage seed="v-people">
      <AbsoluteFill style={{backgroundColor: warm}} />
      <Title text={p.scene5.title} starts={[6, 14, 22]} size={76} />
      <div style={{position: 'absolute', top: 340, left: 0, width: 1080, textAlign: 'center', fontFamily, fontWeight: 700, fontSize: V.sizes.label, color: COLORS.muted}}>{p.scene5.label}</div>
      <div style={{position: 'absolute', left: 400, top: BAR_T, width: 280, height: BAR_H, borderRadius: 40, border: `3px solid ${COLORS.muted}44`, overflow: 'hidden', display: 'flex', alignItems: 'flex-end'}}>
        <div style={{width: '100%', height: `${drain * 100}%`, background: `linear-gradient(180deg, ${COLORS.gold}, ${COLORS.warn})`}} />
      </div>
      <div style={{position: 'absolute', top: BAR_B + 24, left: 0, width: 1080, textAlign: 'center', fontFamily, fontWeight: 900, fontSize: 64, color: COLORS.warn}}>{Math.round(drain * 100)}%</div>
      {[0, 1, 2, 3, 4].map((i) => {
        const t = (f - i * 22) * 1.1;
        if (t < 0) return null;
        const yy = BAR_B + 60 + ((t * 8) % 420);
        const op = interpolate(yy - BAR_B, [40, 300, 420], [1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return <div key={i} style={{position: 'absolute', left: 420 + i * 55, top: yy, width: 30, height: 30, borderRadius: 15, border: `4px solid ${COLORS.gold}`, opacity: op * 0.85}} />;
      })}
      <div style={{position: 'absolute', top: 1330, left: 60, width: 960, height: 110, overflow: 'hidden'}}>
        <div style={{transform: `translateX(${(1 - wipe) * 100}%)`, textAlign: 'center', fontFamily, fontWeight: 700, fontSize: 46, color: COLORS.text, lineHeight: '110px', whiteSpace: 'nowrap'}}>{p.scene5.line}</div>
      </div>
    </Stage>
  );
};

// 6 — how people protect money
const V6: React.FC<{p: VProps}> = ({p}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const draw = interpolate(f, [10, 70], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE.out});
  return (
    <Stage seed="v-protect">
      <Title text={p.scene6.title} starts={[6, 14, 22]} size={76} />
      <svg width={440} height={480} style={{position: 'absolute', left: 320, top: 470}}>
        <path d="M 220 20 L 400 86 L 400 232 Q 400 344 220 430 Q 40 344 40 232 L 40 86 Z" fill="none" stroke={COLORS.gold} strokeWidth={10} strokeLinejoin="round" strokeDasharray={1800} strokeDashoffset={1800 * (1 - draw)} />
        <path d="M 150 228 L 202 280 L 300 176" fill="none" stroke={COLORS.gold} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={340} strokeDashoffset={340 * (1 - interpolate(f, [55, 90], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}))} />
      </svg>
      {p.scene6.shieldLabels.map((l, i) => {
        const s = spring({frame: f - (90 + i * 40), fps, config: SPRING.snappy});
        return (
          <div key={l} style={{position: 'absolute', top: 1010, left: 60 + i * 320, width: 300, textAlign: 'center', fontFamily, fontWeight: 700, fontSize: 40, color: COLORS.text, opacity: fade(f, 90 + i * 40), transform: `scale(${interpolate(s, [0, 1], [0.85, 1])})`}}>
            <div style={{width: 16, height: 16, borderRadius: 8, background: COLORS.gold, margin: '0 auto 10px'}} />
            {l}
          </div>
        );
      })}
      <div style={{position: 'absolute', top: 1420, left: V.margin, width: V.safeWidth, textAlign: 'center', fontFamily, fontWeight: 400, fontSize: 34, color: COLORS.muted, opacity: fade(f, 240)}}>{p.scene6.disclaimer}</div>
    </Stage>
  );
};

// 7 — conclusion
const V7: React.FC<{p: VProps}> = ({p}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const slam = spring({frame: f - 140, fps, config: SPRING.heavy});
  const shake = f > 140 && f < 166 ? noise2D('v-slam', f * 0.9, 0) * 12 * (1 - (f - 140) / 26) : 0;
  return (
    <Stage seed="v-end">
      <div style={{position: 'absolute', top: 520, left: V.margin, width: V.safeWidth}}>
        <WordReveal text={p.scene7.setup} starts={[8, 16, 24, 32, 40]} fontSize={62} weight={700} color={COLORS.muted} maxWidth={V.safeWidth} />
      </div>
      <div style={{position: 'absolute', top: 800, left: V.margin, width: V.safeWidth, transform: `translate(${shake}px, ${-shake * 0.6}px) scale(${interpolate(slam, [0, 1], [1.16, 1])})`, opacity: fade(f, 140, 10)}}>
        <div dir="rtl" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, fontFamily, fontWeight: 900, fontSize: 92, color: COLORS.text, lineHeight: 1.4}}>
          <div>
            {p.scene7.punch}{' '}
            <span style={{color: COLORS.warn, textShadow: `0 0 60px ${COLORS.warn}88`}}>{p.scene7.punchWord}</span>
          </div>
          <div>{p.scene7.tail}</div>
        </div>
      </div>
    </Stage>
  );
};

// 8 — outro
const V8: React.FC<{p: VProps}> = ({p}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const mask = interpolate(f, [6, 44], [0, 150], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE.inOut});
  const sweep = interpolate(f, [52, 92], [-40, 140], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE.inOut});
  const pill = spring({frame: f - 96, fps, config: SPRING.snappy});
  const pulse = 1 + Math.sin(Math.max(0, f - 110) / 9) * 0.03;
  return (
    <Stage seed="v-outro">
      <div style={{position: 'absolute', top: 760, left: 0, width: 1080, textAlign: 'center'}}>
        <div style={{position: 'relative', display: 'inline-block', clipPath: `circle(${mask}% at 50% 50%)`}}>
          <span style={{display: 'inline-block', fontFamily, fontWeight: 900, fontSize: 110, color: COLORS.gold}}>{p.scene8.channel}</span>
          <span
            style={{
              position: 'absolute',
              inset: 0,
              display: 'inline-block',
              fontFamily,
              fontWeight: 900,
              fontSize: 110,
              backgroundImage: `linear-gradient(100deg, rgba(255,255,255,0) ${sweep - 18}%, rgba(255,255,255,0.9) ${sweep}%, rgba(255,255,255,0) ${sweep + 18}%)`,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              pointerEvents: 'none',
            }}
          >
            {p.scene8.channel}
          </span>
        </div>
      </div>
      <div style={{position: 'absolute', top: 1000, left: 0, width: 1080, textAlign: 'center'}}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 16, padding: '20px 52px', borderRadius: 999, border: `4px solid ${COLORS.gold}`, background: `${COLORS.gold}14`, fontFamily, fontWeight: 700, fontSize: 44, color: COLORS.gold, opacity: fade(f, 96), transform: `scale(${interpolate(pill, [0, 1], [0.86, 1]) * pulse})`}}>
          {p.scene8.cta}
        </div>
      </div>
    </Stage>
  );
};

const T = 14;

const over = (children: React.ReactNode, style: React.CSSProperties) => {
  const [out, incoming] = React.Children.toArray(children);
  return (
    <AbsoluteFill>
      {out}
      <AbsoluteFill style={style}>{incoming}</AbsoluteFill>
    </AbsoluteFill>
  );
};

const slideBlur = (from: 'bottom' | 'right') => {
  const C: React.FC<{children: React.ReactNode; presentationProgress: number}> = ({children, presentationProgress: p}) =>
    over(children, {transform: from === 'bottom' ? `translateY(${(1 - p) * 100}%)` : `translateX(${(1 - p) * 100}%)`, filter: `blur(${(1 - p) * 18}px)`, opacity: 0.4 + 0.6 * p});
  return C;
};
const circleMask: React.FC<{children: React.ReactNode; presentationProgress: number}> = ({children, presentationProgress: p}) => over(children, {clipPath: `circle(${p * 75}% at 50% 50%)`});
const irisSmall: React.FC<{children: React.ReactNode; presentationProgress: number}> = ({children, presentationProgress: p}) => over(children, {clipPath: `circle(${p * 78}% at 50% 46%)`, opacity: 0.6 + 0.4 * p});
const clockSweep: React.FC<{children: React.ReactNode; presentationProgress: number}> = ({children, presentationProgress: p}) => over(children, {clipPath: `polygon(50% 50%, 50% -20%, ${50 + 140 * p}% -20%, ${50 + 140 * p}% 120%, 50% 120%)`});
const pushUp: React.FC<{children: React.ReactNode; presentationProgress: number}> = ({children, presentationProgress: p}) => over(children, {transform: `translateY(${(1 - p) * 100}%)`, boxShadow: '0 -60px 90px rgba(0,0,0,0.55)'});
const scaleThrough: React.FC<{children: React.ReactNode; presentationProgress: number}> = ({children, presentationProgress: p}) => over(children, {transform: `scale(${1.35 - 0.35 * p})`, opacity: Math.min(1, p * 1.6)});

export const VerticalVideo: React.FC<VProps> = (props) => {
  const p = props ?? GULF_INFLATION;
  const scenes: {Comp: React.FC<{p: VProps}>; frames: number; audio: string; seed: string}[] = [
    {Comp: V1, frames: 216, audio: p.audio.s1, seed: 'a'},
    {Comp: V2, frames: 272, audio: p.audio.s2, seed: 'b'},
    {Comp: VDef, frames: 228, audio: p.audio.s3, seed: 'c'},
    {Comp: V3, frames: 411, audio: p.audio.s4, seed: 'd'},
    {Comp: V4, frames: 249, audio: p.audio.s5, seed: 'e'},
    {Comp: V6, frames: 360, audio: p.audio.s6, seed: 'f'},
    {Comp: VDisc, frames: 126, audio: p.audio.s7, seed: 'g'},
    {Comp: V7, frames: 236, audio: p.audio.s8, seed: 'h'},
    {Comp: V8, frames: 152, audio: p.audio.s9, seed: 'i'},
  ];
  const pres: any[] = [
    {component: slideBlur('bottom'), props: {}},
    {component: circleMask, props: {}},
    {component: clockSweep, props: {}},
    {component: pushUp, props: {}},
    {component: scaleThrough, props: {}},
    {component: slideBlur('right'), props: {}},
    {component: circleMask, props: {}},
    {component: irisSmall, props: {}},
  ];

  const kids: React.ReactNode[] = [];
  scenes.forEach((s, i) => {
    const Comp = s.Comp;
    kids.push(
      <TransitionSeries.Sequence key={`seq-${s.seed}`} durationInFrames={s.frames}>
        <AbsoluteFill>
          <Comp p={p} />
          <Audio src={staticFile(s.audio)} />
        </AbsoluteFill>
      </TransitionSeries.Sequence>
    );
    if (i < scenes.length - 1) {
      kids.push(
        <TransitionSeries.Transition key={`tr-${s.seed}`} presentation={pres[i]} timing={linearTiming({durationInFrames: T})} />
      );
    }
  });

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
      <TransitionSeries>{kids}</TransitionSeries>
    </AbsoluteFill>
  );
};
