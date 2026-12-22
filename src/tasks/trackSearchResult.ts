import type { SearchTrigger } from './analyticsEvents';
import type { SearchSummary } from './loadResults';
import { trackEvent } from './trackEvent';
import type { TaskResult } from './types';

/**
 * Records how a search ended: the results shown (how many: zero is a gap in the catalog) or the error.
 * Nothing when no new results came (aborted by a newer search, cleared, or already shown).
 */
export const trackSearchResult = (trigger: SearchTrigger, result: TaskResult<SearchSummary | null>) => {
  if (result.error !== undefined) {
    trackEvent('search_failed', { trigger, error: result.error });

    return;
  }
  if (result.data) {
    trackEvent('search_results_shown', { trigger, ...result.data });
  }
};
