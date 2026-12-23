import { Navigate, Route, Routes } from 'react-router';
import styles from './App.module.css';
import { AnalyticsPage } from './AnalyticsPage/AnalyticsPage';
import { Backdrop } from './Backdrop/Backdrop';
import { FeatureFlagsSync } from './FeatureFlagsSync/FeatureFlagsSync';
import { LoginPage } from './LoginPage/LoginPage';
import { SearchPage } from './SearchPage/SearchPage';
import { ServerWarmup } from './ServerWarmup/ServerWarmup';
import { Toaster } from './Toaster/Toaster';
import { usePresenter } from './logic/usePresenter';

/** The app shell: the pages by address (#/, #/login and #/analytics), the toasts over them and the cold start screen over all. */
export const App = () => {
  const { isAppBlocked, warmupState, handleRetry } = usePresenter();

  return (
    <>
      <div className={styles.content} inert={isAppBlocked}>
        <FeatureFlagsSync />
        <Backdrop />
        <main className={styles.app}>
          <Routes>
            <Route path="/" element={<SearchPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Toaster />
      </div>
      <ServerWarmup state={warmupState} onRetry={handleRetry} />
    </>
  );
};
