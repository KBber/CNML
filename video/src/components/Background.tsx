import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {FONT_SANS, FONT_SERIF} from '../data';

export const Background: React.FC<{showWatermark?: boolean}> = ({showWatermark = true}) => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 630], [0, 70]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#131210',
        fontFamily: FONT_SANS,
        color: '#f3f2ee',
        overflow: 'hidden',
      }}
    >
      {/* Subtle radial ambient glow */}
      <div
        style={{
          position: 'absolute',
          inset: -200,
          background: `
            radial-gradient(circle at ${22 + drift * 0.08}% 24%, rgba(77, 107, 254, 0.16), transparent 45%),
            radial-gradient(circle at ${78 - drift * 0.06}% 76%, rgba(217, 61, 48, 0.12), transparent 46%),
            radial-gradient(circle at 52% 48%, rgba(34, 148, 255, 0.07), transparent 55%)
          `,
        }}
      />

      {/* Fine tech dot grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          opacity: 0.55,
        }}
      />

      {/* Top CNML signature gradient hairline */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: 'linear-gradient(90deg, #D93D30 0%, #E6B85C 42%, #4D6BFE 100%)',
        }}
      />

      {/* Persistent CNML watermark header */}
      {showWatermark && (
        <div
          style={{
            position: 'absolute',
            top: 34,
            left: 56,
            right: 56,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            zIndex: 20,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <Img
              src={staticFile('logos/cnml-logo.svg')}
              style={{
                width: 38,
                height: 38,
                borderRadius: 8,
                boxShadow: '0 4px 14px rgba(217, 61, 48, 0.35)',
              }}
            />
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <span
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 24,
                  fontWeight: 700,
                  letterSpacing: '0.03em',
                }}
              >
                CNML
              </span>
              <span
                style={{
                  padding: '3px 9px',
                  borderRadius: 6,
                  background: 'rgba(217, 61, 48, 0.18)',
                  color: '#f3887e',
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                中文榜
              </span>
              <span style={{color: '#78756d', fontSize: 16}}>·</span>
              <span style={{color: '#aba8a0', fontSize: 16, fontWeight: 500}}>
                智能体大模型综合指数
              </span>
            </div>
          </div>

          <div
            style={{
              padding: '7px 16px',
              borderRadius: 999,
              border: '1px solid #312f2a',
              background: 'rgba(33, 32, 29, 0.86)',
              color: '#aba8a0',
              fontSize: 15,
              fontWeight: 500,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            2026.12.14 · 国模登顶快报
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
