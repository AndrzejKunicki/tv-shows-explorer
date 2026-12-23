import { getAdminKey } from './adminKey';
import { ApiError, request } from './request';
import type { AnalyticsSession, AnalyticsSubjects } from './types';

const withAdminKey = () => ({ headers: { 'X-Admin-Key': getAdminKey() ?? '' } });

/** Whether the server refused the admin key. */
export const isForbidden = (error: unknown) => error instanceof ApiError && error.status === 403;

/** The users with analytics and the guests group; needs the admin key. */
export const fetchAnalyticsSubjects = () => request<AnalyticsSubjects>('/api/analytics/subjects', withAdminKey());

/** The visits of a user (by email) or of the guests ("guests"), the newest first; needs the admin key. */
export const fetchAnalyticsHistory = async (subjectId: string): Promise<AnalyticsSession[]> => {
  const path = `/api/analytics/subjects/${encodeURIComponent(subjectId)}/events`;
  const { sessions } = await request<{ sessions: AnalyticsSession[] }>(path, withAdminKey());

  return sessions;
};
