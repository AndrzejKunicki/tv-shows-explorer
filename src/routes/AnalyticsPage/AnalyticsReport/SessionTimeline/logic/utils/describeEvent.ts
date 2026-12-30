import type { AnalyticsValue, StoredAnalyticsEvent } from '@src/api/types';
import { countOf } from '@src/utils/countOf';
import { describeSearch } from './describeSearch';

type Props = Record<string, AnalyticsValue>;

const PLACES: Record<string, string> = {
  results: 'the search results',
  discover: 'a discovery row',
  favorites: 'the favorites list',
  login: 'a star clicked before logging in',
};

const PAGES: Record<string, string> = { search: 'search', login: 'login', tickets: 'tickets' };

const TICKET_STEPS: Record<string, string> = { cinema: 'the cinema', time: 'the showtime', seat: 'the seat' };

const place = (props: Props) => PLACES[String(props.place)] ?? 'somewhere';

/** Each known event in words; the catalog of events is `AnalyticsEvents` (`src/tasks/analyticsEvents.ts`). */
const describers: Record<string, (props: Props) => string> = {
  page_viewed: (props) => `Opened the ${PAGES[String(props.page)] ?? 'search'} page`,
  server_woke_up: (props) => `Waited ${props.waitedSeconds} s for the sleeping server`,
  server_wake_failed: (props) => `Gave up: the server did not wake up in ${props.waitedSeconds} s`,
  server_wake_retried: () => 'Tried to wake the server again',
  search_results_shown: describeSearch,
  search_failed: (props) => `The search failed: ${props.error}`,
  search_cleared: () => 'Cleared the search (Escape)',
  search_focus_key_used: () => 'Jumped to the search field with "/"',
  favorite_added: (props) => `Added "${props.showName}" to favorites from ${place(props)}`,
  favorite_removed: (props) => `Removed "${props.showName}" from favorites in ${place(props)}`,
  favorite_failed: (props) => `Could not change "${props.showName}" in favorites: ${props.error}`,
  favorite_guest_sent_to_login: (props) => `Tried to add "${props.showName}" to favorites as a guest: sent to log in`,
  favorites_opened: (props) => `Opened the favorites list (${countOf(props.count, 'show', 'shows')})`,
  login_succeeded: () => 'Logged in',
  login_failed: (props) => `Could not log in: ${props.error}`,
  logged_out: () => 'Logged out',
  session_ended: () => 'The session had ended: asked to log in again',
  ticket_flow_started: (props) => `Started buying a ticket for "${props.showName}" from ${place(props)}`,
  ticket_step_completed: (props) => `Chose ${TICKET_STEPS[String(props.step)] ?? props.step}: ${props.choice}`,
  ticket_purchased: (props) =>
    `Bought a ticket for "${props.showName}": ${props.cinemaId}, ${props.showtimeId}, seat ${props.seatId}`,
  ticket_purchase_failed: (props) => `Could not buy a ticket: ${props.error}`,
};

/** An unknown event (e.g. added on the client later): its name and values as they are. */
const describeUnknown = (event: StoredAnalyticsEvent) => {
  const name = event.name.replaceAll('_', ' ');
  const values = Object.entries(event.props).map(([key, value]) => `${key}: ${value}`);
  const text = values.length > 0 ? `${name} (${values.join(', ')})` : name;

  return text;
};

/** What the user did, in words a person reads: "Added "Lost" to favorites from a discovery row". */
export const describeEvent = (event: StoredAnalyticsEvent) => {
  const describe = describers[event.name];
  const text = describe ? describe(event.props) : describeUnknown(event);

  return text;
};
