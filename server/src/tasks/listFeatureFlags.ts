import { featureFlagStorage } from '#src/storage/featureFlags.ts';

/** The current value of every feature flag: `{ 'card-design': 'classic', ... }`. */
export const listFeatureFlags = (): Record<string, string> => {
  const entries = featureFlagStorage.list().map(([name, flag]) => [name, flag.value]);
  const flags = Object.fromEntries(entries);

  return flags;
};
