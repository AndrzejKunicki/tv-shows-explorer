import type { AnalyticsSession } from '@src/api/types';
import { buildTimeline, type TimelineVisit } from './utils/buildTimeline';
import { getTimelineMessage } from './utils/getTimelineMessage';

export type HistoryStatus = 'idle' | 'loading' | 'ready' | 'failed';

export interface SessionTimelineProps {
  /** The visits of the chosen subject, the newest first; null until one is loaded. */
  sessions: AnalyticsSession[] | null;
  status: HistoryStatus;
  error: string | null;
  /** Whether these are the visits of the guests group (the browsers are named guests). */
  isGuests: boolean;
}

/** What the `SessionTimeline` view gets: the message and the visits in words. */
export interface SessionTimelinePresenter {
  message: string | null;
  isError: boolean;
  visits: TimelineVisit[];
}

export const usePresenter = ({ sessions, status, error, isGuests }: SessionTimelineProps): SessionTimelinePresenter => {
  // The old visits stay out of sight while another subject loads or failed
  const visits = status === 'ready' && sessions ? buildTimeline(sessions, isGuests) : [];
  const message = getTimelineMessage(status, error, visits.length);
  const isError = status === 'failed';

  return { message, isError, visits };
};
