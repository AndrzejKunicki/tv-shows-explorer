import { Navigate, Route, Routes } from 'react-router';
import styles from './App.module.css';
import { Backdrop } from './Backdrop/Backdrop';
import { FeatureFlagsSync } from './FeatureFlagsSync/FeatureFlagsSync';
import { LoginPage } from './LoginPage/LoginPage';
import { SearchPage } from './SearchPage/SearchPage';
import { Toaster } from './Toaster/Toaster';
import { usePresenter } from './logic/usePresenter';

/** The app shell: the pages by address (#/ and #/login) and the toasts over them. */
export const App = () => {
  usePresenter();

  return (
    <>
      <FeatureFlagsSync />
      <Backdrop />
      <main className={styles.app}>
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Toaster />
    </>
  );
};
