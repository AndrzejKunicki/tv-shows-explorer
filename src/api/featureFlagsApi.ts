import { request } from './request';

/** The current value of every feature flag, e.g. `{ 'card-design': 'poster' }`. */
export type FeatureFlags = Record<string, string>;

/** The feature flags as the server has them now (the server forbids caching the answer). */
export const fetchFeatureFlags = async (): Promise<FeatureFlags> => {
  const { flags } = await request<{ flags: FeatureFlags }>('/api/feature-flags');

  return flags;
};
