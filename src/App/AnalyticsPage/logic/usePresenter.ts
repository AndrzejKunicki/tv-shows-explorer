import { useEffect, useState } from 'react';
import type { AnalyticsSubjects } from '@src/api/types';
import type { TaskResult } from '@src/tasks/types';
import { loadAnalyticsSubjects, WRONG_ADMIN_KEY } from './tasks/loadAnalyticsSubjects';
import { unlockAnalytics } from './tasks/unlockAnalytics';

type Status = 'checking' | 'locked' | 'unlocking' | 'ready';

/** What the `AnalyticsPage` view gets: the key form or the report with its subjects. */
export interface AnalyticsPagePresenter {
  isChecking: boolean;
  isLocked: boolean;
  isUnlocking: boolean;
  keyError: string | null;
  /** Null until the admin key opens the analytics. */
  subjects: AnalyticsSubjects | null;
  isRefreshing: boolean;
  refreshError: string | null;
  handleUnlock: (key: string) => Promise<void>;
  handleRefresh: () => Promise<void>;
}

export const usePresenter = (): AnalyticsPagePresenter => {
  const [status, setStatus] = useState<Status>('checking');
  const [subjects, setSubjects] = useState<AnalyticsSubjects | null>(null);
  const [keyError, setKeyError] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshError, setRefreshError] = useState<string | null>(null);

  // No key (or a refused one): the form; otherwise the report
  const showResult = (result: TaskResult<AnalyticsSubjects | null>) => {
    if (result.error !== undefined || !result.data) {
      setSubjects(null);
      setKeyError(result.error ?? null);
      setStatus('locked');

      return;
    }

    setSubjects(result.data);
    setKeyError(null);
    setStatus('ready');
  };

  // The key is kept while the app is open: coming back to the page opens the report at once
  useEffect(() => {
    let isCurrent = true;
    loadAnalyticsSubjects().then((result) => {
      if (isCurrent) {
        showResult(result);
      }
    });

    return () => {
      isCurrent = false;
    };
  }, []);

  const handleUnlock = async (key: string) => {
    setStatus('unlocking');
    showResult(await unlockAnalytics(key));
  };
  const handleRefresh = async () => {
    setIsRefreshing(true);
    const result = await loadAnalyticsSubjects();
    setIsRefreshing(false);
    // Only a refused key closes the report; other errors keep the old list and say why it is old
    if (result.error === WRONG_ADMIN_KEY || (result.error === undefined && !result.data)) {
      showResult(result);

      return;
    }

    setRefreshError(result.error ?? null);
    if (result.data) {
      setSubjects(result.data);
    }
  };
  const isChecking = status === 'checking';
  const isLocked = status === 'locked' || status === 'unlocking';
  const isUnlocking = status === 'unlocking';

  return { isChecking, isLocked, isUnlocking, keyError, subjects, isRefreshing, refreshError, handleUnlock, handleRefresh };
};
