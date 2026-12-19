import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Background} from '../components/Background';
import {FONT_SERIF, TOP_15_MODELS} from '../data';
import {EASE_IN_OUT_QUART, EASE_OUT_QUINT, SPRING_CRISP, easeRange} from '../motion';

export const SceneTop15Chart: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Act A (0..72f): ShotCraft 2.5D Real Live Webpage Showcase (cnml-live-2x.png)
  const actAGlide = easeRange(frame, 0, 62, EASE_IN_OUT_QUART);
  const actAFadeOut = easeRange(frame, 60, 74, EASE_IN_OUT_QUART);
  const actAOpacity = 1 - actAFadeOut;
  const actABlur = actAFadeOut > 0 ? actAFadeOut * 3.5 : 0;

  // Act B (64..155f): Global Top 15 Vector Bar Chart
  const actBIn = easeRange(frame, 62, 76, EASE_IN_OUT_QUART);
  const actBBlur = actBIn < 1 ? (1 - actBIn) * 3.5 : 0;
  const spotlightLock = spring({
    frame: Math.max(0, frame - 96),
    fps,
    config: SPRING_CRISP,
  });

  const minY = 1100;
  const maxY = 1475;
  const span = maxY - minY;
  const plotHeight = 430;
  const ticks = [1400, 1300, 1200, 1100];

  return (
    <AbsoluteFill style={{color: '#f3f2ee'}}>
      <Background />

      {/* ACT A: Real 2x Webpage Capture in 2.5D Perspective Glide */}
      {actAOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            padding: '108px 80px 44px',
            justifyContent: 'space-between',
            alignItems: 'center',
            opacity: actAOpacity,
            filter: actABlur > 0 ? `blur(${actABlur.toFixed(1)}px)` : 'none',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: '10px 26px',
              borderRadius: 999,
              background: 'linear-gradient(90deg, rgba(217, 61, 48, 0.24), rgba(230, 184, 92, 0.2))',
              border: '1px solid rgba(230, 184, 92, 0.55)',
              color: '#ffd67a',
              fontSize: 22,
              fontWeight: 700,
              boxShadow: '0 8px 28px rgba(0,0,0,0.4)',
            }}
          >
            <span>实景登榜 · CNML 首页「👑 国模第一 · CN #1」正式上线</span>
          </div>

          <div
            style={{
              perspective: 1800,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 1,
              width: '100%',
            }}
          >
            <div
              style={{
                width: 1260,
                borderRadius: 18,
                overflow: 'hidden',
                border: '1.5px solid rgba(230, 184, 92, 0.45)',
                boxShadow: '0 36px 90px rgba(0, 0, 0, 0.72), 0 0 42px rgba(77, 107, 254, 0.2)',
                transform: `rotateX(${interpolate(actAGlide, [0, 1], [11, 2])}deg) rotateY(${interpolate(actAGlide, [0, 1], [-9, 0])}deg) scale(${interpolate(actAGlide, [0, 1], [0.94, 1.03])}) translateY(${interpolate(actAGlide, [0, 1], [18, -4])}px)`,
                background: '#161513',
              }}
            >
              {/* Browser top chrome */}
              <div
                style={{
                  height: 34,
                  background: '#1f1d1a',
                  borderBottom: '1px solid #312f2a',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 16px',
                }}
              >
                <div style={{display: 'flex', gap: 7}}>
                  <span style={{width: 10, height: 10, borderRadius: '50%', background: '#e05b52'}} />
                  <span style={{width: 10, height: 10, borderRadius: '50%', background: '#e6b85c'}} />
                  <span style={{width: 10, height: 10, borderRadius: '50%', background: '#5ac47f'}} />
                </div>
                <div
                  style={{
                    padding: '2px 28px',
                    borderRadius: 6,
                    background: '#151412',
                    border: '1px solid #2e2c27',
                    fontSize: 12,
                    color: '#aba8a0',
                  }}
                >
                  CNML · 智能体大模型综合排行榜
                </div>
                <div style={{width: 44}} />
              </div>

              {/* Crisp 2880x1800 2x Screenshot downsampled into 1260px */}
              <Img
                src={staticFile('captures/cnml-live-2x.png')}
                style={{
                  width: '100%',
                  display: 'block',
                  objectFit: 'cover',
                }}
              />
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ACT B: Vector Global Top 15 Chart Spotlight */}
      {actBIn > 0.01 && (
        <AbsoluteFill
          style={{
            padding: '108px 72px 50px',
            justifyContent: 'space-between',
            opacity: actBIn,
            filter: actBBlur > 0 ? `blur(${actBBlur.toFixed(1)}px)` : 'none',
          }}
        >
          {/* Heading + Callout */}
          <div style={{display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between'}}>
            <div>
              <div style={{fontSize: 17, fontWeight: 600, color: '#E6B85C', letterSpacing: '0.08em', marginBottom: 8}}>
                GLOBAL TOP 15 · 全球前十五唯一国产模型
              </div>
              <h2 style={{margin: 0, fontFamily: FONT_SERIF, fontSize: 48, fontWeight: 700, color: '#f7f6f2'}}>
                CNML 智能体指数 Top 15 席位实景
              </h2>
            </div>

            <div
              style={{
                opacity: spotlightLock,
                transform: `scale(${interpolate(spotlightLock, [0, 1], [0.95, 1])})`,
                padding: '12px 22px',
                borderRadius: 12,
                background: 'linear-gradient(90deg, rgba(217, 61, 48, 0.24), rgba(230, 184, 92, 0.2))',
                border: '1px solid rgba(230, 184, 92, 0.6)',
                color: '#ffd67a',
                fontSize: 20,
                fontWeight: 700,
              }}
            >
              👑 国模第一 #15 · 1,218 分 · 距 #14 仅差 9 分
            </div>
          </div>

          {/* Chart Card */}
          <div
            style={{
              padding: '48px 36px 26px 86px',
              borderRadius: 20,
              border: '1px solid #312f2a',
              background: 'rgba(33, 32, 29, 0.94)',
              boxShadow: '0 24px 56px rgba(0, 0, 0, 0.5)',
            }}
          >
            <div style={{position: 'relative', height: plotHeight, borderBottom: '1px solid #3c3a35'}}>
              {ticks.map((t) => {
                const bottomPx = ((t - minY) / span) * plotHeight;
                return (
                  <div
                    key={t}
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      bottom: bottomPx,
                      borderTop: '1px solid rgba(255, 255, 255, 0.07)',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        left: -68,
                        top: -11,
                        width: 54,
                        textAlign: 'right',
                        fontSize: 15,
                        color: '#78756d',
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {t.toLocaleString('en-US')}
                    </span>
                  </div>
                );
              })}

              <div
                style={{
                  position: 'relative',
                  zIndex: 2,
                  height: '100%',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(15, minmax(0, 1fr))',
                  gap: 18,
                  padding: '0 10px',
                  alignItems: 'end',
                }}
              >
                {TOP_15_MODELS.map((m, idx) => {
                  const startF = m.isNew ? 82 : 66 + idx * 1.2;
                  const rise = easeRange(frame, startF, startF + 20, EASE_OUT_QUINT);
                  const targetH = ((m.index - minY) / span) * plotHeight;
                  const barH = Math.max(8, targetH * rise);

                  return (
                    <div
                      key={m.rank}
                      style={{
                        position: 'relative',
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-end',
                        alignItems: 'center',
                      }}
                    >
                      {m.isNew && (
                        <div
                          style={{
                            position: 'absolute',
                            bottom: barH + 38,
                            opacity: spotlightLock,
                            transform: `translateY(${interpolate(spotlightLock, [0, 1], [8, 0])}px)`,
                            padding: '5px 11px',
                            borderRadius: 7,
                            background: 'linear-gradient(90deg, #D93D30 0%, #E6B85C 100%)',
                            color: '#141210',
                            fontSize: 14,
                            fontWeight: 800,
                            whiteSpace: 'nowrap',
                            boxShadow: '0 6px 18px rgba(217, 61, 48, 0.45)',
                          }}
                        >
                          👑 国模第一 #15
                        </div>
                      )}

                      <span
                        style={{
                          position: 'absolute',
                          bottom: barH + 8,
                          fontSize: m.isNew ? 18 : 15,
                          fontWeight: 700,
                          color: m.isNew ? '#67d4ff' : '#e8e6df',
                          opacity: rise,
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {m.index.toLocaleString('en-US')}
                      </span>

                      <div
                        style={{
                          width: '100%',
                          maxWidth: 66,
                          height: barH,
                          borderRadius: '6px 6px 0 0',
                          background: m.isNew
                            ? 'linear-gradient(180deg, #67d4ff 0%, #4D6BFE 100%)'
                            : 'linear-gradient(180deg, #3ba6ff 0%, #1d7de6 100%)',
                          opacity: m.isNew ? 1 : 0.72,
                          boxShadow: m.isNew ? '0 0 28px rgba(77, 107, 254, 0.55)' : 'none',
                          border: m.isNew ? '1.5px solid #ffd67a' : 'none',
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom labels */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(15, minmax(0, 1fr))',
                gap: 18,
                padding: '16px 10px 0',
              }}
            >
              {TOP_15_MODELS.map((m) => (
                <div
                  key={m.rank}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    padding: m.isNew ? '6px 4px' : '4px 2px',
                    borderRadius: 10,
                    background: m.isNew ? 'rgba(217, 61, 48, 0.14)' : 'transparent',
                    border: m.isNew ? '1px solid rgba(230, 184, 92, 0.5)' : '1px solid transparent',
                  }}
                >
                  <Img
                    src={staticFile(m.logo)}
                    style={{
                      width: 28,
                      height: 28,
                      padding: 3,
                      borderRadius: 6,
                      background: 'rgba(255, 255, 255, 0.08)',
                      objectFit: 'contain',
                      marginBottom: 8,
                    }}
                  />
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: m.isNew ? 700 : 500,
                      color: m.isNew ? '#ffffff' : '#d0cdc4',
                      lineHeight: 1.25,
                    }}
                  >
                    {m.shortName}
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      color: m.isNew ? '#ffd67a' : '#78756d',
                      fontWeight: m.isNew ? 700 : 400,
                      marginTop: 3,
                    }}
                  >
                    {m.tier}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
