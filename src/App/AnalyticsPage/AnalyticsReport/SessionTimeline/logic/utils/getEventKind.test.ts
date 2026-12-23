import { getEventKind } from './getEventKind';

describe('getEventKind', () => {
  it.each([
    ['page_viewed', 'page'],
    ['search_results_shown', 'search'],
    ['favorites_opened', 'favorite'],
    ['favorite_added', 'favorite'],
    ['login_failed', 'account'],
    ['logged_out', 'account'],
    ['session_ended', 'account'],
    ['server_woke_up', 'server'],
    ['trailer_played', 'other'],
  ])('%s is about %s', (name, kind) => {
    expect(getEventKind(name)).toBe(kind);
  });
});
