import type { SortBy } from '@src/api/types';

/** What started a search: typing, a suggestion, or a change of the genre, the sort order or the page. */
export type SearchTrigger = 'typing' | 'suggestion' | 'genre' | 'sort' | 'next_page' | 'previous_page';

/**
 * Where a favorite star was clicked: in the search results, in a discovery row or in the favorites list;
 * `login` — the show was added right after the login, its star was clicked by the guest.
 */
export type FavoritePlace = 'results' | 'discover' | 'favorites' | 'login';

type NoProps = Record<string, never>;
type ShowProps = { showId: number; showName: string; place: FavoritePlace };

/**
 * The analytics events of the app and their props: what the product team wants to know about the users.
 * A new event is a new line here (and a call to `trackEvent`); the server accepts any name.
 */
export interface AnalyticsEvents {
  page_viewed: { page: 'search' | 'login' };
  server_woke_up: { waitedSeconds: number };
  server_wake_failed: { waitedSeconds: number };
  server_wake_retried: NoProps;
  search_results_shown: {
    trigger: SearchTrigger;
    query: string;
    genre: string | null;
    sort: SortBy;
    page: number;
    pageCount: number;
    total: number;
  };
  search_failed: { trigger: SearchTrigger; error: string };
  search_cleared: NoProps;
  search_focus_key_used: NoProps;
  favorite_added: ShowProps;
  favorite_removed: ShowProps;
  favorite_failed: ShowProps & { error: string };
  favorite_guest_sent_to_login: ShowProps;
  favorites_opened: { count: number };
  login_succeeded: NoProps;
  login_failed: { error: string };
  logged_out: NoProps;
  session_ended: NoProps;
}

export type AnalyticsEventName = keyof AnalyticsEvents;
