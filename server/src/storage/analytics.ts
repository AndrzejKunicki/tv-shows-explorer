/** Simple values only: what happened is told by the event name, details by a few short values. */
export type AnalyticsProps = Record<string, string | number | boolean | null>;

export interface AnalyticsEvent {
  name: string;
  /** When it happened (ms since epoch, server clock). */
  at: number;
  props: AnalyticsProps;
  /** The browser it came from: tells apart guests, and devices of one user. */
  visitorId: string;
  /** The feature flag values the user saw then, e.g. `{ 'card-design': 'poster' }` (to compare variants). */
  flags: Record<string, string>;
}

/**
 * Whose events these are: a user's email, or `GUESTS` for everything done without a live session
 * (a guest, or a user whose session the server forgot). An email always has "@", so it never clashes.
 */
export const GUESTS = 'guests';

/** Analytics events in server memory, oldest first, per subject. They are lost when the server restarts. */
const analytics: Record<string, AnalyticsEvent[]> = {};

/** Analytics as a small database: named reads and writes, no rules (see the analytics tasks). */
export const analyticsStorage = {
  subjects: (): string[] => Object.keys(analytics),
  list: (subject: string): AnalyticsEvent[] => analytics[subject] ?? [],
  set: (subject: string, events: AnalyticsEvent[]) => {
    analytics[subject] = events;
  },
  remove: (subject: string) => {
    delete analytics[subject];
  },
  clear: () => {
    for (const subject of Object.keys(analytics)) {
      delete analytics[subject];
    }
  },
};
