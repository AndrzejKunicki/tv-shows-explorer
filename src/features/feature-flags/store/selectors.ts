import { useSyncExternalStore } from 'react';
import type { FeatureFlags } from '@src/api/featureFlagsApi';
import { featureFlagsStore } from './store';

/**
 * The value of one feature flag, for a presenter (it redraws when the value changes); undefined until the flags
 * arrive, or for a flag the server does not know.
 */
export const useFeatureFlag = (name: string): string | undefined =>
  useSyncExternalStore(featureFlagsStore.subscribe, () => featureFlagsStore.get().values[name]);

/** All the flag values right now, for a plain function (every analytics event carries them). */
export const getFeatureFlags = (): FeatureFlags => featureFlagsStore.get().values;
