import { featureFlagStorage } from '#src/storage/featureFlags.ts';

export type SetFeatureFlagResult =
  | { ok: true; name: string; value: string }
  | { ok: false; error: 'forbidden' }
  | { ok: false; error: 'unknown-flag' }
  | { ok: false; error: 'invalid-value'; values: readonly string[] };

/** The admin password for changing flags; on the server it comes from FEATURE_FLAGS_KEY, locally it is "admin". */
const ADMIN_KEY = process.env.FEATURE_FLAGS_KEY ?? 'admin';

/**
 * Changes a feature flag for everyone. Only the admin may do it (the key is the admin password), only a known
 * flag and only to one of its values. The clients notice the change by polling.
 */
export const setFeatureFlag = (name: string, value: string, key: string, adminKey = ADMIN_KEY): SetFeatureFlagResult => {
  if (key !== adminKey) {
    return { ok: false, error: 'forbidden' };
  }

  const flag = featureFlagStorage.find(name);
  if (!flag) {
    return { ok: false, error: 'unknown-flag' };
  }
  if (!flag.values.includes(value)) {
    return { ok: false, error: 'invalid-value', values: flag.values };
  }

  featureFlagStorage.setValue(name, value);

  return { ok: true, name, value };
};
