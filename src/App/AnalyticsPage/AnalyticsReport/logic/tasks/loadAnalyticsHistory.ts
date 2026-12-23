import { fetchAnalyticsHistory } from '@src/api/analyticsReportApi';
import type { AnalyticsSession } from '@src/api/types';
import type { TaskResult } from '@src/tasks/types';

/** The visits of a user (or of the guests), the newest first. */
export const loadAnalyticsHistory = async (subjectId: string): Promise<TaskResult<AnalyticsSession[]>> => {
  try {
    const sessions = await fetchAnalyticsHistory(subjectId);

    return { data: sessions };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';

    return { error: message };
  }
};
