import { saveAdminKey } from '@src/api/adminKey';
import type { AnalyticsSubjects } from '@src/api/types';
import type { TaskResult } from '@src/tasks/types';
import { loadAnalyticsSubjects } from './loadAnalyticsSubjects';

/** Opens the analytics with the admin key: the server checks it by giving (or refusing) the subjects. */
export const unlockAnalytics = async (key: string): Promise<TaskResult<AnalyticsSubjects | null>> => {
  const trimmed = key.trim();
  if (!trimmed) {
    return { error: 'Enter the admin key' };
  }

  saveAdminKey(trimmed);
  const result = await loadAnalyticsSubjects();

  return result;
};
