import { GUESTS, analyticsStorage } from '#src/storage/analytics.ts';

export interface AnalyticsSubject {
  /** The user's email, or "guests". */
  id: string;
  eventCount: number;
  /** How many browsers (guests, or devices of one user). */
  visitorCount: number;
  lastSeenAt: number;
}

const describeSubject = (id: string): AnalyticsSubject => {
  const events = analyticsStorage.list(id);
  const visitorCount = new Set(events.map((event) => event.visitorId)).size;
  const lastSeenAt = events.at(-1)?.at ?? 0;

  return { id, eventCount: events.length, visitorCount, lastSeenAt };
};

/** Users with analytics, the most recently active first, and the guests group (null while it is empty). */
export const listAnalyticsSubjects = () => {
  const users = analyticsStorage
    .subjects()
    .filter((id) => id !== GUESTS)
    .map(describeSubject)
    .sort((a, b) => b.lastSeenAt - a.lastSeenAt);
  const guests = analyticsStorage.list(GUESTS).length > 0 ? describeSubject(GUESTS) : null;

  return { users, guests };
};
