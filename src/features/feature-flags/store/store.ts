import type { FeatureFlags } from '@src/api/featureFlagsApi';
import { createSmallStore } from '@src/store/createSmallStore';

/** The feature flags from the server; any flag, the store does not know what they switch. */
export interface FeatureFlagsState {
  /** Empty until the first answer: every component then uses its default variant. */
  values: FeatureFlags;
}

export const initialState: FeatureFlagsState = { values: {} };

/** The feature's own small store (not a part of Redux): only `actions` and `selectors` use it. */
export const featureFlagsStore = createSmallStore(initialState);
