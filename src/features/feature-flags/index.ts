// The feature flags from outside: the value of a flag and the listener that keeps them up to date.
// Where the flags are kept (store/) and how they are polled is the feature's own business.
export { getFeatureFlags, useFeatureFlag } from './store/selectors';
export { FeatureFlagsSync } from './components/FeatureFlagsSync/FeatureFlagsSync';
