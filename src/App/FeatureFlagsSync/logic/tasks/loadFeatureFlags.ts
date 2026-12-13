import { fetchFeatureFlags } from '@src/api/featureFlagsApi';
import { featureFlagsStore } from '@src/store/featureFlags/featureFlagsStore';
import type { TaskResult } from '@src/tasks/types';

/** Takes the feature flags from the server; the store changes only when a value did (no re-render every poll). */
export const loadFeatureFlags = async (): Promise<TaskResult> => {
  try {
    const flags = await fetchFeatureFlags();
    const current = featureFlagsStore.get().values;
    const names = new Set([...Object.keys(current), ...Object.keys(flags)]);
    const hasChanged = [...names].some((name) => current[name] !== flags[name]);
    if (hasChanged) {
      featureFlagsStore.set({ values: flags });
    }

    return {};
  } catch (error) {
    // The flags stay as they were; the next poll tries again
    const message = error instanceof Error ? error.message : 'Unknown error';

    return { error: message };
  }
};
