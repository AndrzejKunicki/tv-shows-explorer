/** Events older than this (by the client's word) are kept at this age: a wrong clock must not hide them. */
export const MAX_EVENT_AGE_MS = 24 * 60 * 60 * 1000;

/**
 * When a client event happened by the server clock: the batch was sent `sentAt - at` ms after the event,
 * so it happened that long before the server got the batch. Never in the future, never older than a day.
 */
export const toServerTime = (at: number, sentAt: number, now: number) => {
  const age = Math.min(Math.max(sentAt - at, 0), MAX_EVENT_AGE_MS);

  return now - age;
};
