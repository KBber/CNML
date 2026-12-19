import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Background} from '../components/Background';
import {FONT_SERIF} from '../data';
import {EASE_OUT_QUINT, EASE_SLAM_DROP, SPRING_IMPACT, easeRange, rangeLinear} from '../motion';

const SHARDS = Array.from({length: 12}, (_, i) => {
  const angle = (i / 12) * Math.PI * 2 + (i % 2 === 0 ? 0.14 : -0.1);
  const dist = 240 + (i % 3) * 115;
  const size = 9 + (i % 3) * 4;
  const isGold = i % 3 !== 2;
  return {angle, dist, size, isGold};
});

export const SceneIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Emil-style UI entrance for top emblem & eyebrow (never scale(0))
  const emblemP = easeRange(frame, 0, 16, EASE_OUT_QUINT);
  const eyebrowP = easeRange(frame, 4, 18, EASE_OUT_QUINT);

  // ShotCraft Score-Slam for hero 「国模第一」 crest (drop 18..24f, recoil 24..40f)
  const hoverFade = rangeLinear(frame, 13, 17);
  const dropPhase = easeRange(frame, 18, 24, EASE_SLAM_DROP);
  const recoil = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: SPRING_IMPACT,
  });

  let badgeScale = 1;
  let badgeBlur = 0;
  let badgeOpacity = 0;
  if (frame < 13) {
    badgeOpacity = 0;
    badgeScale = 1.85;
    badgeBlur = 6;
  } else if (frame < 18) {
    badgeOpacity = hoverFade;
    badgeScale = interpolate(hoverFade, [0, 1], [1.85, 1.72]);
    badgeBlur = interpolate(hoverFade, [0, 1], [6, 3.5]);
  } else if (frame < 24) {
    badgeOpacity = 1;
    badgeScale = interpolate(dropPhase, [0, 1], [1.72, 0.965]);
    badgeBlur = interpolate(dropPhase, [0, 1], [3.5, 0]);
  } else {
    badgeOpacity = 1;
    badgeScale = interpolate(recoil, [0, 1], [0.965, 1]);
    badgeBlur = 0;
  }

  // Impact 3-piece kit after frame 24
  const afterImpact = Math.max(0, frame - 24);
  const ringExpand = interpolate(afterImpact, [0, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const ringOpacity = frame >= 24 ? interpolate(afterImpact, [0, 16], [0.85, 0], {extrapolateRight: 'clamp'}) : 0;
  const flashOpacity = frame >= 24 && frame <= 27 ? interpolate(frame, [24, 27], [0.14, 0]) : 0;

  // Vertical damped recoil (max 8px over 6f, crisp zero shake afterwards)
  const shakeY =
    frame >= 24 && frame <= 30
      ? Math.sin(afterImpact * 1.9) * Math.exp(-afterImpact * 0.45) * 8
      : 0;

  // Title, subtitle & bottom chips (settle cleanly by f52, hold f54..119 = 2.17s)
  const titleP = easeRange(frame, 29, 45, EASE_OUT_QUINT);
  const subP = easeRange(frame, 34, 49, EASE_OUT_QUINT);
  const chipsP = easeRange(frame, 38, 53, EASE_OUT_QUINT);

  return (
    <AbsoluteFill style={{color: '#f3f2ee'}}>
      <Background />

      {/* Subtle warm white impact flash */}
      {flashOpacity > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: '#fff6e5',
            opacity: flashOpacity,
            pointerEvents: 'none',
            zIndex: 30,
          }}
        />
      )}

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          paddingTop: 68,
          transform: `translateY(${shakeY}px)`,
        }}
      >
        {/* Top Brand Row: DeepSeek + CNML Release Eyebrow */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            marginBottom: 22,
            opacity: emblemP,
            transform: `scale(${interpolate(emblemP, [0, 1], [0.94, 1])}) translateY(${interpolate(eyebrowP, [0, 1], [10, 0])}px)`,
          }}
        >
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              border: '1px solid rgba(99, 134, 255, 0.55)',
              background: 'linear-gradient(145deg, #1d2236 0%, #151722 100%)',
              boxShadow: '0 8px 24px rgba(77, 107, 254, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Img src={staticFile('logos/deepseek.svg')} style={{width: 34, height: 34, objectFit: 'contain'}} />
          </div>

          <div
            style={{
              padding: '7px 18px',
              borderRadius: 999,
              background: 'rgba(77, 107, 254, 0.14)',
              border: '1px solid rgba(103, 212, 255, 0.38)',
              color: '#8bd8ff',
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: '0.07em',
            }}
          >
            NEW RELEASE · 2026.12.14 · MIT 开源发布
          </div>
        </div>

        {/* ShotCraft Score-Slam Stage: 「国模第一」 Hero Crest */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 26,
          }}
        >
          {/* Expanding Shockwave Ring */}
          {frame >= 24 && ringOpacity > 0 && (
            <div
              style={{
                position: 'absolute',
                width: interpolate(ringExpand, [0, 1], [180, 1280]),
                height: interpolate(ringExpand, [0, 1], [80, 560]),
                borderRadius: 999,
                border: `${interpolate(ringExpand, [0, 1], [5, 1.5])}px solid rgba(230, 184, 92, 0.85)`,
                boxShadow: '0 0 36px rgba(217, 61, 48, 0.5)',
                opacity: ringOpacity,
                pointerEvents: 'none',
              }}
            />
          )}

          {/* Radial Shards */}
          {frame >= 24 &&
            afterImpact < 18 &&
            SHARDS.map((s, idx) => {
              const p = interpolate(afterImpact, [0, 18], [0, 1], {
                extrapolateRight: 'clamp',
                easing: Easing.out(Easing.cubic),
              });
              const op = interpolate(afterImpact, [0, 18], [0.92, 0], {extrapolateRight: 'clamp'});
              const tx = Math.cos(s.angle) * s.dist * p;
              const ty = Math.sin(s.angle) * (s.dist * 0.62) * p;
              return (
                <div
                  key={idx}
                  style={{
                    position: 'absolute',
                    width: s.size,
                    height: s.size,
                    borderRadius: 2,
                    background: s.isGold ? '#E6B85C' : '#67D4FF',
                    boxShadow: s.isGold ? '0 0 12px #D93D30' : '0 0 12px #4D6BFE',
                    opacity: op,
                    transform: `translate(${tx}px, ${ty}px) rotate(${45 + idx * 15 + p * 90}deg) scale(${1 - p * 0.4})`,
                    pointerEvents: 'none',
                  }}
                />
              );
            })}

          {/* Hero Vermilion-Gold Crown Badge */}
          <div
            style={{
              opacity: badgeOpacity,
              transform: `scale(${badgeScale})`,
              filter: badgeBlur > 0 ? `blur(${badgeBlur.toFixed(1)}px)` : 'none',
              padding: '20px 52px',
              borderRadius: 24,
              background: 'linear-gradient(135deg, rgba(217, 61, 48, 0.92) 0%, rgba(185, 53, 38, 0.94) 55%, rgba(212, 137, 36, 0.92) 100%)',
              border: '2px solid rgba(255, 224, 150, 0.78)',
              boxShadow: '0 22px 60px rgba(217, 61, 48, 0.45), 0 0 42px rgba(230, 184, 92, 0.25)',
              display: 'flex',
              alignItems: 'center',
              gap: 20,
            }}
          >
            <span style={{fontSize: 56, lineHeight: 1}}>👑</span>
            <span
              style={{
                fontFamily: FONT_SERIF,
                fontSize: 84,
                fontWeight: 900,
                letterSpacing: '0.06em',
                color: '#fff9eb',
                textShadow: '0 4px 18px rgba(0, 0, 0, 0.35)',
                lineHeight: 1.05,
              }}
            >
              国模第一
            </span>
          </div>
        </div>

        {/* Main Model Name */}
        <h1
          style={{
            margin: 0,
            fontFamily: FONT_SERIF,
            fontSize: 70,
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: '#f7f6f2',
            opacity: titleP,
            transform: `translateY(${interpolate(titleP, [0, 1], [16, 0])}px) scale(${interpolate(titleP, [0, 1], [0.97, 1])})`,
            textShadow: '0 8px 32px rgba(0, 0, 0, 0.55)',
          }}
        >
          DeepSeek-V4.1-Flash-1214
        </h1>

        {/* Subline */}
        <p
          style={{
            margin: '18px 0 32px',
            fontSize: 29,
            fontWeight: 500,
            color: '#d4d1c8',
            opacity: subP,
            transform: `translateY(${interpolate(subP, [0, 1], [14, 0])}px)`,
          }}
        >
          强势加冕 CNML 国产第一 · 全球开源第一 · 空降总榜第 15 位
        </p>

        {/* Feature Chips */}
        <div
          style={{
            display: 'flex',
            gap: 16,
            opacity: chipsP,
            transform: `translateY(${interpolate(chipsP, [0, 1], [12, 0])}px) scale(${interpolate(chipsP, [0, 1], [0.97, 1])})`,
          }}
        >
          {[
            {text: 'CNML 国产模型 #1', accent: 'gold'},
            {text: '全球排名 #15 / 77', accent: 'blue'},
            {text: '全球开源模型 #1', accent: 'green'},
            {text: '1M 上下文 · 加量不加价', accent: 'neutral'},
          ].map((chip) => {
            const bg =
              chip.accent === 'gold'
                ? 'rgba(217, 61, 48, 0.2)'
                : chip.accent === 'blue'
                ? 'rgba(77, 107, 254, 0.18)'
                : chip.accent === 'green'
                ? 'rgba(104, 223, 155, 0.14)'
                : '#1e1d1a';
            const border =
              chip.accent === 'gold'
                ? 'rgba(230, 184, 92, 0.55)'
                : chip.accent === 'blue'
                ? 'rgba(103, 212, 255, 0.5)'
                : chip.accent === 'green'
                ? 'rgba(104, 223, 155, 0.4)'
                : '#32302b';
            const color =
              chip.accent === 'gold'
                ? '#ffd882'
                : chip.accent === 'blue'
                ? '#9bd8ff'
                : chip.accent === 'green'
                ? '#7be9ac'
                : '#e2e0d9';

            return (
              <div
                key={chip.text}
                style={{
                  padding: '10px 22px',
                  borderRadius: 12,
                  border: `1px solid ${border}`,
                  background: bg,
                  color,
                  fontSize: 19,
                  fontWeight: 600,
                }}
              >
                {chip.text}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
