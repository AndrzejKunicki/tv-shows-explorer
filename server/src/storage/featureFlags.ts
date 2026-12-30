/** A feature flag: the values it may take and the current one. */
export interface FeatureFlag {
  values: readonly string[];
  value: string;
}

/**
 * The known feature flags and their default values. A new flag is one more entry here: the routes, the tasks
 * and the client work with any flag. Values are words, not booleans, so a flag can get a third variant later.
 */
const DEFAULT_FLAGS: Record<string, FeatureFlag> = {
  // The design of the show cards in the search results: the classic card or a full poster
  'card-design': { values: ['classic', 'poster'], value: 'classic' },
  // The "Buy Ticket" button on the show cards and the ticket flow: hidden until it is switched on
  'buy-ticket': { values: ['off', 'on'], value: 'off' },
};

/** Feature flags in server memory: back to the defaults when the server restarts. */
const featureFlags: Record<string, FeatureFlag> = { ...DEFAULT_FLAGS };

/** Feature flags as a small database: named reads and writes, no rules (see the feature flag tasks). */
export const featureFlagStorage = {
  list: (): [string, FeatureFlag][] => Object.entries(featureFlags),
  find: (name: string): FeatureFlag | undefined => featureFlags[name],
  setValue: (name: string, value: string) => {
    featureFlags[name] = { ...featureFlags[name], value };
  },
  /** Back to the default flags (for tests). */
  reset: () => {
    for (const name of Object.keys(featureFlags)) {
      delete featureFlags[name];
    }
    Object.assign(featureFlags, DEFAULT_FLAGS);
  },
};
