import { createFacade } from '@src/store/createFacade';
import { featureFlagsSet } from './featureFlagsSlice';

/** The feature flags for tasks: `get()` and `set(fields)` (see `createFacade`). */
export const featureFlagsStore = createFacade((state) => state.featureFlags, featureFlagsSet);
