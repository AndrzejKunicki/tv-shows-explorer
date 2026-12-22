import { analyticsStorage } from '#src/storage/analytics.ts';
import { splitIntoSessions } from '#src/tasks/utils/splitIntoSessions.ts';

/** What the user (or the anonymous group) did, in sessions, the newest first; undefined for an unknown subject. */
export const getAnalyticsHistory = (subject: string) => {
  const events = analyticsStorage.list(subject);
  if (events.length === 0) {
    return undefined;
  }

  const sessions = splitIntoSessions(events);

  return sessions;
};
