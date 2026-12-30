import { Link, Navigate, Route, Routes } from 'react-router';
import styles from './BuyTicket.module.css';
import { ShowHeader } from './ShowHeader/ShowHeader';
import { StepBar } from './StepBar/StepBar';
import { usePresenter } from './logic/usePresenter';
import { CinemaStep } from './routes/CinemaStep/CinemaStep';
import { SeatStep } from './routes/SeatStep/SeatStep';
import { ShowtimeStep } from './routes/ShowtimeStep/ShowtimeStep';
import { SummaryStep } from './routes/SummaryStep/SummaryStep';

/** The ticket purchase: one address per step (`/buy-ticket/42/cinema` → `time` → `seat` → `summary`). */
export const BuyTicket = () => {
  const { redirectTo, isLoading, error, show, step } = usePresenter();

  if (redirectTo) {
    return <Navigate to={redirectTo} replace />;
  }

  return (
    <section className={styles.page}>
      <Link to="/" className={styles.back}>
        ← Back to search
      </Link>
      {isLoading && <p className={styles.message}>Loading…</p>}
      {!isLoading && error && (
        <p className={styles.error} role="alert">
          Could not open the ticket purchase: {error}
        </p>
      )}
      {!isLoading && show && step && (
        <>
          <ShowHeader show={show} />
          <StepBar showId={show.id} current={step} />
          <Routes>
            <Route path="cinema" element={<CinemaStep />} />
            <Route path="time" element={<ShowtimeStep />} />
            <Route path="seat" element={<SeatStep />} />
            <Route path="summary" element={<SummaryStep />} />
          </Routes>
        </>
      )}
    </section>
  );
};
