import { Toaster } from '@src/features/toasts';
import styles from './App.module.css';
import { Backdrop } from './Backdrop/Backdrop';
import { FeatureFlagsSync } from './FeatureFlagsSync/FeatureFlagsSync';
import { Routes } from './Routes/Routes';
import { ServerWarmup } from './ServerWarmup/ServerWarmup';
import { usePresenter } from './logic/usePresenter';

/** The app shell: the pages by address (Routes), the toasts over them and the cold start screen over all. */
export const App = () => {
  const { isAppBlocked, warmupState, handleRetry } = usePresenter();

  return (
    <>
      <div className={styles.content} inert={isAppBlocked}>
        <FeatureFlagsSync />
        <Backdrop />
        <main className={styles.app}>
          <Routes />
        </main>
        <Toaster />
      </div>
      <ServerWarmup state={warmupState} onRetry={handleRetry} />
    </>
  );
};
