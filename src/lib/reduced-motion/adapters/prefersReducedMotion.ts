import { getReducedMotionQuery } from '@src/lib/reduced-motion/core/reducedMotionQuery';

/** Whether animations should be skipped: true only when the user asked the system to reduce motion. */
export const prefersReducedMotion = (): boolean => {
  const matches = getReducedMotionQuery()?.matches ?? false;

  return matches;
};
