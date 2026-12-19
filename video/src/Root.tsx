import React from 'react';
import {Composition} from 'remotion';
import {DeepSeekV41Promo} from './DeepSeekV41Promo';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="DeepSeekV41Promo"
      component={DeepSeekV41Promo}
      durationInFrames={630}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
