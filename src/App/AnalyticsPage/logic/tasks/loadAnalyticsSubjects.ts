import { clearAdminKey, hasAdminKey } from '@src/api/adminKey';
import { fetchAnalyticsSubjects, isForbidden } from '@src/api/analyticsReportApi';
import type { AnalyticsSubjects } from '@src/api/types';
import type { TaskResult } from '@src/tasks/types';

export const WRONG_ADMIN_KEY = 'Wrong admin key';

/**
 * The users with analytics and the guests group. `data` is null while no admin key is given (the page asks for it);
 * a refused key is forgotten, so the page asks again.
 */
export const loadAnalyticsSubjects = async (): Promise<TaskResult<AnalyticsSubjects | null>> => {
  if (!hasAdminKey()) {
    return { data: null };
  }

  try {
    const subjects = await fetchAnalyticsSubjects();

    return { data: subjects };
  } catch (error) {
    if (isForbidden(error)) {
      clearAdminKey();

      return { error: WRONG_ADMIN_KEY };
    }

    const message = error instanceof Error ? error.message : 'Unknown error';

    return { error: message };
  }
};
