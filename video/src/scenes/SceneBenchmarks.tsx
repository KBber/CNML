import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Background} from '../components/Background';
import {BENCHMARKS, FONT_SERIF} from '../data';
import {EASE_OUT_QUINT, easeRange} from '../motion';

export const SceneBenchmarks: React.FC = () => {
  const frame = useCurrentFrame();

  const headerP = easeRange(frame, 0, 18, EASE_OUT_QUINT);
  const footerP = easeRange(frame, 58, 76, EASE_OUT_QUINT);

  return (
    <AbsoluteFill style={{color: '#f3f2ee'}}>
      <Background />
      <AbsoluteFill style={{padding: '112px 96px 56px', justifyContent: 'space-between'}}>
        {/* Heading + Legend */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            opacity: headerP,
            transform: `translateY(${interpolate(headerP, [0, 1], [14, 0])}px)`,
          }}
        >
          <div>
            <div style={{fontSize: 17, fontWeight: 600, color: '#E6B85C', letterSpacing: '0.08em', marginBottom: 8}}>
              BENCHMARK SWEEP · 5 项权威基准全线完胜
            </div>
            <h2 style={{margin: 0, fontFamily: FONT_SERIF, fontSize: 48, fontWeight: 700, color: '#f7f6f2'}}>
              凭硬实力全面反超，正式加冕<span style={{color: '#ffd67a'}}>国模第一</span>
            </h2>
          </div>

          <div style={{display: 'flex', gap: 22, fontSize: 15, color: '#aba8a0'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
              <span style={{width: 12, height: 12, borderRadius: 3, background: '#57544d', display: 'inline-block'}} />
              <span>前代 1017</span>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
              <span style={{width: 3, height: 14, background: '#E6B85C', display: 'inline-block'}} />
              <span style={{color: '#f6cf55'}}>原国模第一 MiniMax-M4</span>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
              <span style={{width: 14, height: 12, borderRadius: 3, background: 'linear-gradient(90deg, #4D6BFE, #38bdf8)', display: 'inline-block'}} />
              <span style={{color: '#f3f2ee', fontWeight: 600}}>新版 1214</span>
            </div>
          </div>
        </div>

        {/* 5 Benchmark Rows */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            padding: '24px 32px',
            borderRadius: 20,
            border: '1px solid #312f2a',
            background: '#1c1b18',
          }}
        >
          {BENCHMARKS.map((b, i) => {
            // Staggered at frames 10, 17, 24, 31, 38 -> global 399, 406, 413, 420, 427
            const p = easeRange(frame, 10 + i * 7, 36 + i * 7, EASE_OUT_QUINT);
            const prevPct = Math.min(100, (b.prev / b.maxScale) * 100 * p);
            const minimaxPct = Math.min(100, (b.minimax / b.maxScale) * 100);
            const currPct = Math.min(100, (b.curr / b.maxScale) * 100 * p);
            const currDisp = (b.curr * p).toFixed(1);

            return (
              <div
                key={b.name}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '340px 1fr 270px',
                  gap: 24,
                  alignItems: 'center',
                  padding: '9px 0',
                  borderBottom: i < BENCHMARKS.length - 1 ? '1px solid #292723' : 'none',
                  opacity: interpolate(p, [0, 0.25], [0, 1], {extrapolateRight: 'clamp'}),
                }}
              >
                <div>
                  <div style={{fontSize: 21, fontWeight: 700, color: '#f3f2ee'}}>{b.name}</div>
                  <div style={{fontSize: 14, color: '#8a867e', marginTop: 2}}>{b.subtitle}</div>
                </div>

                {/* Bars with MiniMax-M4 Benchmark Marker */}
                <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                    <div
                      style={{
                        position: 'relative',
                        flex: 1,
                        height: 10,
                        borderRadius: 999,
                        background: '#2a2824',
                      }}
                    >
                      <div
                        style={{
                          height: '100%',
                          width: `${prevPct}%`,
                          borderRadius: 999,
                          background: '#646159',
                        }}
                      />
                    </div>
                    <span style={{width: 52, fontSize: 15, color: '#8a867e', fontVariantNumeric: 'tabular-nums'}}>
                      {b.prev.toFixed(1)}
                    </span>
                  </div>

                  <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                    <div
                      style={{
                        position: 'relative',
                        flex: 1,
                        height: 18,
                        borderRadius: 999,
                        background: '#2a2824',
                      }}
                    >
                      <div
                        style={{
                          height: '100%',
                          width: `${currPct}%`,
                          borderRadius: 999,
                          background: 'linear-gradient(90deg, #4D6BFE 0%, #38bdf8 100%)',
                          boxShadow: '0 0 18px rgba(77, 107, 254, 0.45)',
                        }}
                      />
                      {/* MiniMax-M4 reference tick */}
                      <div
                        style={{
                          position: 'absolute',
                          left: `${minimaxPct}%`,
                          top: -4,
                          bottom: -4,
                          width: 3,
                          borderRadius: 2,
                          background: '#E6B85C',
                          boxShadow: '0 0 10px rgba(230, 184, 92, 0.7)',
                          opacity: p,
                        }}
                      />
                    </div>
                    <span
                      style={{
                        width: 52,
                        fontSize: 20,
                        fontWeight: 700,
                        color: '#67d4ff',
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {currDisp}
                    </span>
                  </div>
                </div>

                {/* Dual comparison pills: vs prev + vs MiniMax-M4 */}
                <div style={{display: 'flex', justifyContent: 'flex-end', gap: 10}}>
                  <span
                    style={{
                      padding: '5px 11px',
                      borderRadius: 8,
                      background: 'rgba(104, 223, 155, 0.14)',
                      border: '1px solid rgba(104, 223, 155, 0.35)',
                      color: '#68df9b',
                      fontSize: 15,
                      fontWeight: 700,
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {b.delta}
                  </span>
                  <span
                    style={{
                      padding: '5px 11px',
                      borderRadius: 8,
                      background: 'rgba(230, 184, 92, 0.14)',
                      border: '1px solid rgba(230, 184, 92, 0.45)',
                      color: '#ffd67a',
                      fontSize: 15,
                      fontWeight: 700,
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    超 M4 {b.vsMinimax}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary footer */}
        <div
          style={{
            opacity: footerP,
            transform: `translateY(${interpolate(footerP, [0, 1], [10, 0])}px)`,
            textAlign: 'center',
            padding: '15px 24px',
            borderRadius: 12,
            background: 'linear-gradient(90deg, rgba(217, 61, 48, 0.2), rgba(77, 107, 254, 0.16))',
            border: '1px solid rgba(230, 184, 92, 0.5)',
            fontSize: 22,
            fontWeight: 700,
            color: '#ffe5a3',
          }}
        >
          5 项基准 5:0 完胜原国模第一 MiniMax-M4（#20）· 纯 Agent 综合反超 GPT-6.2 Sol（#23）
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
