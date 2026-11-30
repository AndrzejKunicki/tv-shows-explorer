import type { Show } from '@src/api/types';
import type { FeedName } from '@src/store/discover/discoverSlice';
import { discoverStore } from '@src/store/discover/discoverStore';

export type LoadFeedResult = { error: string | null };

/**
 * Loads a discover feed once per session, and again only after a failure (the next visit of the start page
 * retries it). This also prevents double requests from StrictMode effects.
 * A failed feed keeps the shows it had, so a row that was shown stays.
 */
export const loadFeed = async (feed: FeedName, load: () => Promise<Show[]>): Promise<LoadFeedResult> => {
  const { shows, status } = discoverStore.get()[feed];
  const shouldLoad = status === 'idle' || status === 'failed';
  if (!shouldLoad) {
    return { error: null };
  }

  discoverStore.set({ [feed]: { shows, status: 'loading' } });

  try {
    const loaded = await load();
    discoverStore.set({ [feed]: { shows: loaded, status: 'succeeded' } });

    return { error: null };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    discoverStore.set({ [feed]: { shows, status: 'failed' } });

    return { error: message };
  }
};
