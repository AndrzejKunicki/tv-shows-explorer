import { describeEvent } from './describeEvent';

const VISITOR_ID = '95086434-7288-4f1a-afd8-fe3414f8c3c8';

const event = (name: string, props = {}) => ({ name, at: 0, props, flags: {}, visitorId: VISITOR_ID });
const show = { showId: 1, showName: 'Lost' };

it.each([
  [event('page_viewed', { page: 'search' }), 'Opened the search page'],
  [event('page_viewed', { page: 'login' }), 'Opened the login page'],
  [event('page_viewed', { page: 'tickets' }), 'Opened the tickets page'],
  [event('server_woke_up', { waitedSeconds: 41 }), 'Waited 41 s for the sleeping server'],
  [event('server_wake_failed', { waitedSeconds: 90 }), 'Gave up: the server did not wake up in 90 s'],
  [event('server_wake_retried'), 'Tried to wake the server again'],
  [event('search_failed', { error: 'offline' }), 'The search failed: offline'],
  [event('search_cleared'), 'Cleared the search (Escape)'],
  [event('search_focus_key_used'), 'Jumped to the search field with "/"'],
  [event('favorite_added', { ...show, place: 'discover' }), 'Added "Lost" to favorites from a discovery row'],
  [event('favorite_added', { ...show, place: 'login' }), 'Added "Lost" to favorites from a star clicked before logging in'],
  [event('favorite_removed', { ...show, place: 'favorites' }), 'Removed "Lost" from favorites in the favorites list'],
  [event('favorite_failed', { ...show, place: 'results', error: '502' }), 'Could not change "Lost" in favorites: 502'],
  [event('favorite_guest_sent_to_login', show), 'Tried to add "Lost" to favorites as a guest: sent to log in'],
  [event('favorites_opened', { count: 2 }), 'Opened the favorites list (2 shows)'],
  [event('favorites_opened', { count: 1 }), 'Opened the favorites list (1 show)'],
  [event('login_succeeded'), 'Logged in'],
  [event('login_failed', { error: 'Enter a valid email' }), 'Could not log in: Enter a valid email'],
  [event('logged_out'), 'Logged out'],
  [event('session_ended'), 'The session had ended: asked to log in again'],
  [event('ticket_flow_started', { ...show, place: 'results' }), 'Started buying a ticket for "Lost" from the search results'],
  [event('ticket_step_completed', { showId: 1, step: 'time', choice: '2030-01-07T19:30' }), 'Chose the showtime: 2030-01-07T19:30'],
  [
    event('ticket_purchased', { ...show, cinemaId: 'luna', showtimeId: '2030-01-07T19:30', seatId: 'C4' }),
    'Bought a ticket for "Lost": luna, 2030-01-07T19:30, seat C4',
  ],
  [event('ticket_purchase_failed', { showId: 1, error: 'The seat is already taken' }), 'Could not buy a ticket: The seat is already taken'],
])('describes %s', (item, text) => {
  expect(describeEvent(item)).toBe(text);
});

it('describes a search by its trigger', () => {
  const search = event('search_results_shown', { trigger: 'typing', query: 'lost', total: 3 });

  expect(describeEvent(search)).toBe('Searched for "lost": 3 results');
});

it('shows an unknown event as it is', () => {
  expect(describeEvent(event('trailer_played', { showId: 7, muted: true }))).toBe('trailer played (showId: 7, muted: true)');
  expect(describeEvent(event('app_shared'))).toBe('app shared');
});
