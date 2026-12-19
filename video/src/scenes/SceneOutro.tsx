import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Background} from '../components/Background';
import {FONT_SERIF} from '../data';
import {EASE_OUT_QUINT, easeRange} from '../motion';

export const SceneOutro: React.FC = () => {
  const frame = useCurrentFrame();

  const headerP = easeRange(frame, 0, 16, EASE_OUT_QUINT);
  const c1 = easeRange(frame, 8, 24, EASE_OUT_QUINT);
  const c2 = easeRange(frame, 14, 30, EASE_OUT_QUINT);
  const c3 = easeRange(frame, 20, 36, EASE_OUT_QUINT);
  const brandP = easeRange(frame, 30, 50, EASE_OUT_QUINT);

  const cards = [
    {
      p: c1,
      accent: '#D93D30',
      eyebrow: '👑 CNML 国模第一',
      value: '#15 全球 Top 15',
      sub: '预估 1,218 分 · 全球前十五唯一国产 · 开源第 1',
    },
    {
      p: c2,
      accent: '#38bdf8',
      eyebrow: '极致性价比定价',
      value: '$0.15 / $0.60',
      sub: '每百万输入 / 输出 Token，与 1017 持平不涨价',
    },
    {
      p: c3,
      accent: '#68df9b',
      eyebrow: '全面开放生态',
      value: 'MIT 开源 · 1M',
      sub: 'deepseek-flash 接口直连 · 原生 GUI 电脑操作',
    },
  ];

  return (
    <AbsoluteFill style={{color: '#f3f2ee'}}>
      <Background showWatermark={false} />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 92px',
        }}
      >
        {/* Header Lockup */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
            marginBottom: 34,
            opacity: headerP,
            transform: `scale(${interpolate(headerP, [0, 1], [0.95, 1])}) translateY(${interpolate(headerP, [0, 1], [12, 0])}px)`,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <Img src={staticFile('logos/deepseek.svg')} style={{width: 46, height: 46}} />
            <span style={{fontFamily: FONT_SERIF, fontSize: 44, fontWeight: 700, color: '#f7f6f2'}}>
              DeepSeek-V4.1-Flash-1214
            </span>
          </div>

          <div
            style={{
              padding: '10px 30px',
              borderRadius: 999,
              background: 'linear-gradient(90deg, rgba(217, 61, 48, 0.9), rgba(212, 137, 36, 0.9))',
              border: '1.5px solid rgba(255, 224, 150, 0.75)',
              color: '#fff9eb',
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: '0.04em',
              boxShadow: '0 10px 30px rgba(217, 61, 48, 0.38)',
            }}
          >
            👑 国模第一 · 开源第一 · 空降全球 Top 15
          </div>
        </div>

        {/* 3 Summary Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: 24,
            width: '100%',
            marginBottom: 50,
          }}
        >
          {cards.map((c) => (
            <div
              key={c.eyebrow}
              style={{
                opacity: c.p,
                transform: `translateY(${interpolate(c.p, [0, 1], [18, 0])}px) scale(${interpolate(c.p, [0, 1], [0.95, 1])})`,
                padding: '30px 26px',
                borderRadius: 18,
                border: '1px solid #32302b',
                borderTop: `3px solid ${c.accent}`,
                background: '#1c1b18',
                boxShadow: '0 16px 40px rgba(0, 0, 0, 0.42)',
              }}
            >
              <div style={{fontSize: 16, fontWeight: 700, color: c.accent === '#D93D30' ? '#ffd67a' : '#8f8c83', marginBottom: 12}}>
                {c.eyebrow}
              </div>
              <div
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 38,
                  fontWeight: 700,
                  color: '#f7f6f2',
                  marginBottom: 10,
                }}
              >
                {c.value}
              </div>
              <div style={{fontSize: 17, color: '#c4c1b8', lineHeight: 1.45}}>{c.sub}</div>
            </div>
          ))}
        </div>

        {/* CNML Brand Lockup — holds steady 2.3s (54..123f) */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
            opacity: brandP,
            transform: `scale(${interpolate(brandP, [0, 1], [0.95, 1])})`,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <Img
              src={staticFile('logos/cnml-logo.svg')}
              style={{
                width: 54,
                height: 54,
                borderRadius: 11,
                boxShadow: '0 8px 24px rgba(217, 61, 48, 0.35)',
              }}
            />
            <span style={{fontFamily: FONT_SERIF, fontSize: 40, fontWeight: 700, letterSpacing: '0.03em', color: '#f7f6f2'}}>
              CNML · 智能体大模型综合排行榜
            </span>
          </div>
          <div style={{fontSize: 18, color: '#8f8c83'}}>
            数据快照 2026-12-14 · 已正式收录总榜 #15（国模第一）
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
