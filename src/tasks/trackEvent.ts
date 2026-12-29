import { queueAnalyticsEvent } from '@src/api/analyticsApi';
import { getFeatureFlags } from '@src/features/feature-flags';
import type { AnalyticsEventName, AnalyticsEvents } from './analyticsEvents';

/**
 * Records what the user did: `trackEvent('search_cleared', {})`. Each event carries the feature flag values
 * the user saw, so the variants can be compared. Sending (batches, the session) is up to `src/api/`;
 * analytics never fails for the caller, so nothing is returned.
 */
export const trackEvent = <Name extends AnalyticsEventName>(name: Name, props: AnalyticsEvents[Name]) => {
  const flags = getFeatureFlags();

  queueAnalyticsEvent({ name, at: Date.now(), props, flags });
};
