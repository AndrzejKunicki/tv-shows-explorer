import type { HistoryStatus } from '@src/routes/AnalyticsPage/AnalyticsReport/SessionTimeline/logic/usePresenter';

/** The line above the timeline: what to do, loading, the error or no events; null when the visits are shown. */
export const getTimelineMessage = (status: HistoryStatus, error: string | null, visitCount: number) => {
  if (status === 'idle') {
    return 'Choose a user, or the guests, to see what they did.';
  }
  if (status === 'loading') {
    return 'Loading the history…';
  }
  if (status === 'failed') {
    return `Could not load the history: ${error}`;
  }

  return visitCount === 0 ? 'No events yet.' : null;
};
