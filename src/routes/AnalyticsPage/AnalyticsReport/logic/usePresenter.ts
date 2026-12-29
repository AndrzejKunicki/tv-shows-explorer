import { useRef, useState } from 'react';
import type { HistoryStatus } from '@src/routes/AnalyticsPage/AnalyticsReport/SessionTimeline/logic/usePresenter';
import type { AnalyticsSession, AnalyticsSubjects } from '@src/api/types';
import { loadAnalyticsHistory } from './tasks/loadAnalyticsHistory';

export interface AnalyticsReportProps {
  subjects: AnalyticsSubjects;
  isRefreshing: boolean;
  refreshError: string | null;
  onRefresh: () => Promise<void>;
}

/** What the `AnalyticsReport` view gets: the list, the chosen subject's visits and the refresh button. */
export interface AnalyticsReportPresenter {
  subjects: AnalyticsSubjects;
  selectedId: string | null;
  sessions: AnalyticsSession[] | null;
  historyStatus: HistoryStatus;
  historyError: string | null;
  isGuests: boolean;
  isRefreshing: boolean;
  refreshLabel: string;
  refreshError: string | null;
  handleSelect: (id: string) => void;
  handleRefresh: () => void;
}

export const usePresenter = (props: AnalyticsReportProps): AnalyticsReportPresenter => {
  const { subjects, isRefreshing, refreshError, onRefresh } = props;
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [sessions, setSessions] = useState<AnalyticsSession[] | null>(null);
  const [historyStatus, setHistoryStatus] = useState<HistoryStatus>('idle');
  const [historyError, setHistoryError] = useState<string | null>(null);
  // Clicking fast through the list: only the last chosen subject may fill the timeline
  const lastRequest = useRef(0);

  const showHistory = async (id: string) => {
    lastRequest.current += 1;
    const request = lastRequest.current;
    setHistoryStatus('loading');
    const result = await loadAnalyticsHistory(id);
    if (request !== lastRequest.current) {
      return;
    }
    if (result.error !== undefined) {
      setSessions(null);
      setHistoryError(result.error);
      setHistoryStatus('failed');

      return;
    }

    setSessions(result.data);
    setHistoryError(null);
    setHistoryStatus('ready');
  };

  const handleSelect = (id: string) => {
    setSelectedId(id);
    showHistory(id);
  };
  // New events come all the time: refresh the list and the open history
  const handleRefresh = async () => {
    if (isRefreshing) {
      return;
    }

    await onRefresh();
    if (selectedId) {
      await showHistory(selectedId);
    }
  };
  const isGuests = selectedId !== null && selectedId === subjects.guests?.id;
  const refreshLabel = isRefreshing ? 'Refreshing…' : 'Refresh';

  return {
    subjects,
    selectedId,
    sessions,
    historyStatus,
    historyError,
    isGuests,
    isRefreshing,
    refreshLabel,
    refreshError,
    handleSelect,
    handleRefresh,
  };
};
