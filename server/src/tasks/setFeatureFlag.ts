import { featureFlagStorage } from '#src/storage/featureFlags.ts';
import { isAdminKey } from '#src/tasks/isAdminKey.ts';

export type SetFeatureFlagResult =
  | { ok: true; name: string; value: string }
  | { ok: false; error: 'forbidden' }
  | { ok: false; error: 'unknown-flag' }
  | { ok: false; error: 'invalid-value'; values: readonly string[] };

/**
 * Changes a feature flag for everyone. Only the admin may do it (the key is the admin password), only a known
 * flag and only to one of its values. The clients notice the change by polling.
 */
export const setFeatureFlag = (name: string, value: string, key: string, adminKey?: string): SetFeatureFlagResult => {
  const isAdmin = adminKey === undefined ? isAdminKey(key) : isAdminKey(key, adminKey);
  if (!isAdmin) {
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
