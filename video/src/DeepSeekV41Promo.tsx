import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {FONT_SANS} from './data';
import {EASE_IN_OUT_QUART} from './motion';
import {SceneIntro} from './scenes/SceneIntro';
import {SceneRankClimb} from './scenes/SceneRankClimb';
import {SceneTop15Chart} from './scenes/SceneTop15Chart';
import {SceneBenchmarks} from './scenes/SceneBenchmarks';
import {SceneOutro} from './scenes/SceneOutro';

export const DeepSeekV41Promo: React.FC = () => {
  const trans = linearTiming({durationInFrames: 12, easing: EASE_IN_OUT_QUART});

  return (
    <AbsoluteFill style={{color: '#f3f2ee', fontFamily: FONT_SANS, backgroundColor: '#131210'}}>
      <Audio src={staticFile('audio/sfx-track.wav')} volume={0.85} />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={120}>
          <SceneIntro />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={fade()} timing={trans} />

        <TransitionSeries.Sequence durationInFrames={150}>
          <SceneRankClimb />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={trans} />

        <TransitionSeries.Sequence durationInFrames={155}>
          <SceneTop15Chart />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={fade()} timing={trans} />

        <TransitionSeries.Sequence durationInFrames={130}>
          <SceneBenchmarks />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={fade()} timing={trans} />

        <TransitionSeries.Sequence durationInFrames={123}>
          <SceneOutro />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
