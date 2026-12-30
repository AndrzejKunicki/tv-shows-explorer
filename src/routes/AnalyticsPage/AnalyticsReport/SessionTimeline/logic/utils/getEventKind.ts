/** What area of the app an event is about: the timeline colors its dot by it. */
export type EventKind = 'page' | 'search' | 'favorite' | 'ticket' | 'account' | 'server' | 'other';

const PREFIXES: [string, EventKind][] = [
  ['page_', 'page'],
  ['search_', 'search'],
  ['favorite', 'favorite'],
  ['ticket_', 'ticket'],
  ['login_', 'account'],
  ['logged_', 'account'],
  ['session_', 'account'],
  ['server_', 'server'],
];

/** The kind of an event by its name: `favorite_added` → `favorite`. */
export const getEventKind = (name: string): EventKind => {
  const match = PREFIXES.find(([prefix]) => name.startsWith(prefix));
  const kind = match ? match[1] : 'other';

  return kind;
};
