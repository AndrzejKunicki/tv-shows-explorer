import type { AnalyticsSession } from '@src/api/types';
import { formatClock, formatDay } from '@src/utils/date';
import { joinMeta } from '@src/utils/show';
import { describeEvent } from './describeEvent';
import { getEventKind, type EventKind } from './getEventKind';

export interface TimelineEvent {
  key: string;
  time: string;
  text: string;
  kind: EventKind;
}

export interface TimelineVisit {
  key: string;
  /** "23 Dec 2026, 14:02:05 – 14:20:41". */
  title: string;
  /**
   * Which browser ("Guest 3f9a1c" in the guests group, "Browser 3f9a1c" for a user) and the interface variants
   * seen ("card-design: poster"; none before the flags arrived).
   */
  meta: string;
  events: TimelineEvent[];
}

const listVariants = (session: AnalyticsSession) => {
  const pairs = session.events.flatMap((event) => Object.entries(event.flags).map(([name, value]) => `${name}: ${value}`));
  const variants = [...new Set(pairs)].join(', ');

  return variants;
};

/** The visits as the timeline shows them: a heading per visit and its events in words, in time order. */
export const buildTimeline = (sessions: AnalyticsSession[], isGuests: boolean): TimelineVisit[] => {
  const visits = sessions.map((session) => ({
    key: `${session.visitorId}-${session.startedAt}`,
    title: `${formatDay(session.startedAt)}, ${formatClock(session.startedAt)} – ${formatClock(session.endedAt)}`,
    meta: joinMeta([`${isGuests ? 'Guest' : 'Browser'} ${session.visitorId.slice(0, 6)}`, listVariants(session)]),
    events: session.events.map((event, index) => ({
      key: `${event.at}-${index}`,
      time: formatClock(event.at),
      text: describeEvent(event),
      kind: getEventKind(event.name),
    })),
  }));

  return visits;
};
