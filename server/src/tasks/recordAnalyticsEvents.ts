import { GUESTS, analyticsStorage, type AnalyticsEvent } from '#src/storage/analytics.ts';
import { toServerTime } from '#src/tasks/utils/toServerTime.ts';

/** How many latest events are kept per subject, so memory does not grow without end. */
export const ANALYTICS_EVENTS_LIMIT = 500;
/**
 * How many subjects (users and the guests group) are kept. Logging in needs only an email, so a script could
 * make new users without end; past the limit the least recently active subject is forgotten.
 */
export const ANALYTICS_SUBJECTS_LIMIT = 1000;

export interface AnalyticsBatch {
  visitorId: string;
  /** When the client sent the batch, by its clock: lets the server correct a wrong clock of the client. */
  sentAt: number;
  events: { name: string; at: number; props: AnalyticsEvent['props']; flags: AnalyticsEvent['flags'] }[];
}

/**
 * Saves a batch of the client's events: a logged-in user's under their email, a guest's in the guests group.
 * The author is decided by the session on the server, never by the client.
 */
/** Forgets the least recently active subject other than `keep` (the one that has just been active). */
const forgetLeastActive = (keep: string) => {
  const lastActive = (subject: string) => analyticsStorage.list(subject).at(-1)?.at ?? 0;
  const others = analyticsStorage.subjects().filter((subject) => subject !== keep);
  const leastActive = others.reduce((oldest, subject) => (lastActive(subject) < lastActive(oldest) ? subject : oldest));

  analyticsStorage.remove(leastActive);
};

export const recordAnalyticsEvents = (email: string | undefined, batch: AnalyticsBatch, now = Date.now()) => {
  // An empty batch must not create a subject (and push another one out)
  if (batch.events.length === 0) {
    return;
  }

  const subject = email ?? GUESTS;
  const received = batch.events.map((event) => ({
    ...event,
    at: toServerTime(event.at, batch.sentAt, now),
    visitorId: batch.visitorId,
  }));
  const events = [...analyticsStorage.list(subject), ...received]
    .sort((a, b) => a.at - b.at)
    .slice(-ANALYTICS_EVENTS_LIMIT);

  analyticsStorage.set(subject, events);
  if (analyticsStorage.subjects().length > ANALYTICS_SUBJECTS_LIMIT) {
    forgetLeastActive(subject);
  }
};
