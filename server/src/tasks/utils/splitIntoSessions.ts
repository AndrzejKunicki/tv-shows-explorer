import type { AnalyticsEvent } from '#src/storage/analytics.ts';

/** A pause longer than this starts a new session (the usual rule of web analytics). */
export const SESSION_GAP_MS = 30 * 60 * 1000;

export interface AnalyticsSession {
  visitorId: string;
  startedAt: number;
  endedAt: number;
  /** Oldest first. */
  events: AnalyticsEvent[];
}

/**
 * Visits of one browser: events of one visitor without a pause longer than `SESSION_GAP_MS`.
 * The events come oldest first; the newest session comes first.
 */
export const splitIntoSessions = (events: AnalyticsEvent[]): AnalyticsSession[] => {
  const sessions: AnalyticsSession[] = [];
  const openSessions = new Map<string, AnalyticsSession>();

  for (const event of events) {
    const open = openSessions.get(event.visitorId);
    if (open && event.at - open.endedAt <= SESSION_GAP_MS) {
      open.events.push(event);
      open.endedAt = event.at;
      continue;
    }

    const session = { visitorId: event.visitorId, startedAt: event.at, endedAt: event.at, events: [event] };
    sessions.push(session);
    openSessions.set(event.visitorId, session);
  }

  const newestFirst = sessions.sort((a, b) => b.startedAt - a.startedAt);

  return newestFirst;
};
