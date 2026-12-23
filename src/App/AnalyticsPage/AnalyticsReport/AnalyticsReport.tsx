import styles from './AnalyticsReport.module.css';
import { SessionTimeline } from './SessionTimeline/SessionTimeline';
import { SubjectList } from './SubjectList/SubjectList';
import { usePresenter, type AnalyticsReportProps } from './logic/usePresenter';

/** The report: the users and the guests on the left, the chosen one's visits on the right. */
export const AnalyticsReport = (props: AnalyticsReportProps) => {
  const {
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
  } = usePresenter(props);

  return (
    <div className={styles.report}>
      <div className={styles.toolbar}>
        <button type="button" className={styles.refresh} aria-disabled={isRefreshing} onClick={handleRefresh}>
          {refreshLabel}
        </button>
        {refreshError && (
          <p className={styles.error} role="alert">
            {refreshError}
          </p>
        )}
      </div>
      <div className={styles.columns}>
        <SubjectList subjects={subjects} selectedId={selectedId} onSelect={handleSelect} />
        <SessionTimeline sessions={sessions} status={historyStatus} error={historyError} isGuests={isGuests} />
      </div>
    </div>
  );
};
