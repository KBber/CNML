import {Easing, interpolate} from 'remotion';

// Emil Kowalski easing tokens (never ease-in for normal UI entrances!)
export const EASE_OUT_QUINT = Easing.bezier(0.23, 1, 0.32, 1);
export const EASE_IN_OUT_QUART = Easing.bezier(0.77, 0, 0.175, 1);
// Reserved exclusively for ShotCraft score-slam gravity drop
export const EASE_SLAM_DROP = Easing.bezier(0.55, 0.085, 0.68, 0.53);

// Critically damped crisp UI spring (no cartoonish overshoot)
export const SPRING_CRISP = {damping: 26, stiffness: 240, mass: 0.9} as const;
// Single calibrated recoil for hero impact lock
export const SPRING_IMPACT = {damping: 16, stiffness: 190, mass: 0.9} as const;

export function easeRange(
  frame: number,
  startFrame: number,
  endFrame: number,
  easing: (t: number) => number = EASE_OUT_QUINT,
): number {
  return interpolate(frame, [startFrame, endFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });
}

export function rangeLinear(frame: number, startFrame: number, endFrame: number): number {
  return interpolate(frame, [startFrame, endFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
}
