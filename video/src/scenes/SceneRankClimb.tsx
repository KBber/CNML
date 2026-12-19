import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Background} from '../components/Background';
import {FONT_SERIF, LANDMARKS} from '../data';
import {EASE_IN_OUT_QUART, EASE_OUT_QUINT, SPRING_CRISP, easeRange} from '../motion';

export const SceneRankClimb: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const headerP = easeRange(frame, 0, 18, EASE_OUT_QUINT);
  const leftCardP = easeRange(frame, 4, 20, EASE_OUT_QUINT);
  const rightCardP = easeRange(frame, 8, 24, EASE_OUT_QUINT);

  // Climb runs f16 -> f95 (Global f124 -> f203 where SFX crown chime locks!)
  const climbP = easeRange(frame, 16, 95, EASE_IN_OUT_QUART);

  const currentRank = Math.round(interpolate(climbP, [0, 1], [42, 15]));
  const currentScore = Math.round(interpolate(climbP, [0, 1], [1097, 1218]));
  const barPct = interpolate(climbP, [0, 1], [18, 95]);

  // MiniMax-M4 (#20, 1187) passed around climbP = 0.74 (approx frame 66..68)
  const passedOldCn1 = currentScore >= 1187;
  const crownBannerP = spring({
    frame: Math.max(0, frame - 68),
    fps,
    config: SPRING_CRISP,
  });

  return (
    <AbsoluteFill style={{color: '#f3f2ee'}}>
      <Background />
      <AbsoluteFill
        style={{
          padding: '116px 100px 64px',
          justifyContent: 'space-between',
        }}
      >
        {/* Top Section Heading */}
        <div
          style={{
            opacity: headerP,
            transform: `translateY(${interpolate(headerP, [0, 1], [16, 0])}px)`,
          }}
        >
          <div style={{fontSize: 18, fontWeight: 600, color: '#E6B85C', letterSpacing: '0.08em', marginBottom: 10}}>
            NEW CHINA #1 · 新王加冕
          </div>
          <h2 style={{margin: 0, fontFamily: FONT_SERIF, fontSize: 52, fontWeight: 700, color: '#f7f6f2'}}>
            加冕<span style={{color: '#ffd67a'}}>国模第一</span>：从第 42 名跃居{' '}
            <span style={{color: '#67d4ff'}}>第 15 名</span>，连超 26 席
          </h2>
        </div>

        {/* Central Big Rank + Track */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.28fr',
            gap: 34,
            alignItems: 'stretch',
          }}
        >
          {/* Left: Rank & Score */}
          <div
            style={{
              opacity: leftCardP,
              transform: `scale(${interpolate(leftCardP, [0, 1], [0.96, 1])})`,
              padding: '34px 38px',
              borderRadius: 20,
              border: currentRank === 15 ? '1px solid rgba(230, 184, 92, 0.55)' : '1px solid #34322d',
              background: '#1c1b18',
              boxShadow: '0 18px 46px rgba(0, 0, 0, 0.45)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 26}}>
              <Img src={staticFile('logos/deepseek.svg')} style={{width: 36, height: 36}} />
              <span style={{fontSize: 22, fontWeight: 600, color: '#e5e3dc'}}>
                DeepSeek-V4.1-Flash-1214
              </span>
            </div>

            <div style={{display: 'flex', alignItems: 'baseline', gap: 28}}>
              <div>
                <div style={{fontSize: 16, color: '#8f8c83', marginBottom: 6}}>CNML 实时位次</div>
                <div
                  style={{
                    fontSize: 108,
                    fontWeight: 800,
                    lineHeight: 1,
                    color: currentRank === 15 ? '#ffd67a' : '#f3f2ee',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  #{currentRank}
                </div>
              </div>

              <div style={{width: 1, height: 88, background: '#312f2a'}} />

              <div>
                <div style={{fontSize: 16, color: '#8f8c83', marginBottom: 6}}>预估综合指数</div>
                <div
                  style={{
                    fontSize: 72,
                    fontWeight: 700,
                    lineHeight: 1.05,
                    color: '#f3f2ee',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {currentScore.toLocaleString('en-US')}
                </div>
                <div style={{fontSize: 17, color: '#68df9b', fontWeight: 600, marginTop: 8}}>
                  较前代 1017 暴涨 +{currentScore - 1097} 分
                </div>
              </div>
            </div>
          </div>

          {/* Right: Landmark Surge Track */}
          <div
            style={{
              opacity: rightCardP,
              transform: `scale(${interpolate(rightCardP, [0, 1], [0.96, 1])})`,
              padding: '30px 34px',
              borderRadius: 20,
              border: '1px solid #312f2a',
              background: '#1c1b18',
            }}
          >
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22}}>
              <span style={{fontSize: 18, color: '#aba8a0', fontWeight: 500}}>
                指数爬坡轨迹（1,097 → 1,218）
              </span>
              <span style={{fontSize: 14, color: passedOldCn1 ? '#ffd67a' : '#78756d', fontWeight: 700}}>
                {passedOldCn1 ? '👑 已正式登顶国模第一' : '加速冲刺中...'}
              </span>
            </div>

            <div
              style={{
                position: 'relative',
                height: 18,
                borderRadius: 999,
                background: '#2a2824',
                marginBottom: 28,
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: `${barPct}%`,
                  borderRadius: 999,
                  background: passedOldCn1
                    ? 'linear-gradient(90deg, #4D6BFE 0%, #38bdf8 55%, #E6B85C 100%)'
                    : 'linear-gradient(90deg, #3b82f6 0%, #4D6BFE 100%)',
                  boxShadow: passedOldCn1
                    ? '0 0 24px rgba(230, 184, 92, 0.45)'
                    : '0 0 18px rgba(77, 107, 254, 0.4)',
                }}
              />
            </div>

            {/* Landmark cards */}
            <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
              {LANDMARKS.map((lm, i) => {
                const passed = currentScore >= lm.score;
                const isOldCn1 = lm.label === 'MiniMax-M4';
                const isTarget = i === LANDMARKS.length - 1;
                return (
                  <div
                    key={lm.label}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '10px 16px',
                      borderRadius: 10,
                      border:
                        isTarget && passed
                          ? '1px solid rgba(230, 184, 92, 0.65)'
                          : isOldCn1 && passed
                          ? '1px solid rgba(217, 61, 48, 0.45)'
                          : '1px solid #2b2925',
                      background:
                        isTarget && passed
                          ? 'linear-gradient(90deg, rgba(217, 61, 48, 0.16), rgba(230, 184, 92, 0.14))'
                          : passed
                          ? 'rgba(255, 255, 255, 0.04)'
                          : 'transparent',
                      opacity: passed ? 1 : 0.45,
                    }}
                  >
                    <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                      <span
                        style={{
                          minWidth: 42,
                          fontSize: 15,
                          fontWeight: 700,
                          color: isTarget ? '#ffd67a' : '#aba8a0',
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {lm.rank}
                      </span>
                      <Img
                        src={staticFile(lm.logo)}
                        style={{
                          width: 22,
                          height: 22,
                          padding: 2,
                          borderRadius: 5,
                          background: 'rgba(255,255,255,0.06)',
                          objectFit: 'contain',
                        }}
                      />
                      <span style={{fontSize: 17, fontWeight: isTarget || isOldCn1 ? 700 : 500}}>
                        {lm.label}
                      </span>
                      {isOldCn1 && (
                        <span style={{fontSize: 12, color: '#f3887e', background: 'rgba(217,61,48,0.16)', padding: '2px 7px', borderRadius: 5}}>
                          原国模第一
                        </span>
                      )}
                    </div>
                    <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                      <span style={{fontSize: 17, fontWeight: 700, fontVariantNumeric: 'tabular-nums'}}>
                        {lm.score.toLocaleString('en-US')}
                      </span>
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 700,
                          padding: '3px 9px',
                          borderRadius: 5,
                          background: isTarget
                            ? 'rgba(230, 184, 92, 0.22)'
                            : passed
                            ? 'rgba(104, 223, 155, 0.16)'
                            : 'rgba(255,255,255,0.06)',
                          color: isTarget ? '#ffd67a' : passed ? '#68df9b' : '#78756d',
                        }}
                      >
                        {isTarget ? '👑 新晋国模第一' : passed ? '已超越 ✓' : '待超越'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Crown Banner */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 24,
            opacity: passedOldCn1 ? crownBannerP : 0.15,
            transform: `scale(${interpolate(passedOldCn1 ? crownBannerP : 0, [0, 1], [0.95, 1])})`,
          }}
        >
          <div
            style={{
              padding: '15px 34px',
              borderRadius: 14,
              background: 'linear-gradient(90deg, rgba(217, 61, 48, 0.25), rgba(230, 184, 92, 0.2))',
              border: '1px solid rgba(230, 184, 92, 0.6)',
              color: '#ffd67a',
              fontSize: 25,
              fontWeight: 700,
              boxShadow: '0 8px 24px rgba(217, 61, 48, 0.22)',
            }}
          >
            👑 新晋 CNML 国模第一 · 反超原国模第一 MiniMax-M4 (+31 分)
          </div>
          <div
            style={{
              padding: '15px 32px',
              borderRadius: 14,
              background: 'rgba(104, 223, 155, 0.14)',
              border: '1px solid rgba(104, 223, 155, 0.45)',
              color: '#68df9b',
              fontSize: 25,
              fontWeight: 700,
            }}
          >
            全球开源大模型第 1 · MIT 免费商用
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
