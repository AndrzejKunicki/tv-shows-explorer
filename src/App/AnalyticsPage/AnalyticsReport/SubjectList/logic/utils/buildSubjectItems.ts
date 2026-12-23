import type { AnalyticsSubject, AnalyticsSubjects } from '@src/api/types';
import { formatClock, formatDay } from '@src/utils/date';

export interface SubjectItem {
  id: string;
  title: string;
  /** "12 events · 2 devices · last active 23 Dec 2026, 14:02:05". */
  meta: string;
  isGuests: boolean;
}

const count = (value: number, one: string, many: string) => `${value} ${value === 1 ? one : many}`;

const describe = (subject: AnalyticsSubject, browsers: [string, string]) => {
  const lastActive = `last active ${formatDay(subject.lastSeenAt)}, ${formatClock(subject.lastSeenAt)}`;
  const meta = [count(subject.eventCount, 'event', 'events'), count(subject.visitorCount, ...browsers), lastActive];

  return meta.join(' · ');
};

/** The list of the analytics page: the guests group first, then the users, the most recently active first. */
export const buildSubjectItems = ({ users, guests }: AnalyticsSubjects): SubjectItem[] => {
  const guestItems = guests
    ? [{ id: guests.id, title: 'Guests (not logged in)', meta: describe(guests, ['guest', 'guests']), isGuests: true }]
    : [];
  const userItems = users.map((user) => ({
    id: user.id,
    title: user.id,
    meta: describe(user, ['device', 'devices']),
    isGuests: false,
  }));

  return [...guestItems, ...userItems];
};
