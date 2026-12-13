import type { FeatureFlags } from '@src/api/featureFlagsApi';
import { createDataSlice } from '@src/store/createDataSlice';

/** The feature flags from the server; any flag, the store does not know what they switch. */
export interface FeatureFlagsState {
  /** Empty until the first answer: every component then uses its default variant. */
  values: FeatureFlags;
}

export const initialState: FeatureFlagsState = { values: {} };

export const { reducer: featureFlagsReducer, set: featureFlagsSet } = createDataSlice('featureFlags', initialState);
