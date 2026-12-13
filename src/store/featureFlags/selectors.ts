import type { RootState } from '@src/store/store';

/** The value of one feature flag, or undefined until the flags arrive (or for a flag the server does not know). */
export const selectFeatureFlag = (state: RootState, name: string): string | undefined =>
  state.featureFlags.values[name];
