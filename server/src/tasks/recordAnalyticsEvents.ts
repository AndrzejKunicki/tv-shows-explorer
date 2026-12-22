import { ANONYMOUS, analyticsStorage, type AnalyticsEvent } from '#src/storage/analytics.ts';
import { toServerTime } from '#src/tasks/utils/toServerTime.ts';

/** How many latest events are kept per subject, so memory does not grow without end. */
export const ANALYTICS_EVENTS_LIMIT = 500;

export interface AnalyticsBatch {
  visitorId: string;
  /** When the client sent the batch, by its clock: lets the server correct a wrong clock of the client. */
  sentAt: number;
  events: { name: string; at: number; props: AnalyticsEvent['props']; flags: AnalyticsEvent['flags'] }[];
}

/**
 * Saves a batch of the client's events: a logged-in user's under their email, a guest's in the anonymous group.
 * The author is decided by the session on the server, never by the client.
 */
export const recordAnalyticsEvents = (email: string | undefined, batch: AnalyticsBatch, now = Date.now()) => {
  const subject = email ?? ANONYMOUS;
  const received = batch.events.map((event) => ({
    ...event,
    at: toServerTime(event.at, batch.sentAt, now),
    visitorId: batch.visitorId,
  }));
  const events = [...analyticsStorage.list(subject), ...received]
    .sort((a, b) => a.at - b.at)
    .slice(-ANALYTICS_EVENTS_LIMIT);

  analyticsStorage.set(subject, events);
};
