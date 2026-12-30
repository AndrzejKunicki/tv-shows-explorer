import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import type { SeatRow } from '@src/api/ticketTypes';
import type { TaskResult } from '@src/tasks/types';
import { trackEvent } from '@src/tasks/trackEvent';
import { formatSeat } from '@src/utils/ticket';
import { useTicketChoices } from '@src/flows/BuyTicket/store/selectors';
import { buildStepPath } from '@src/flows/BuyTicket/utils/ticketSteps';
import { loadSeats } from './tasks/loadSeats';

/** What the `SeatStep` view gets: the hall plan, its loading state, the chosen seat and "Continue". */
export interface SeatStepPresenter {
  rows: SeatRow[];
  isLoading: boolean;
  error: string | null;
  /** "Row C, seat 4", or null before a seat is chosen. */
  chosenLabel: string | null;
  canContinue: boolean;
  handleRetry: () => Promise<void>;
  handleContinue: () => void;
}

export const usePresenter = (): SeatStepPresenter => {
  const navigate = useNavigate();
  const { show, cinema, showtime, seat } = useTicketChoices();
  const cinemaId = cinema?.id ?? null;
  const showtimeId = showtime?.id ?? null;
  const [rows, setRows] = useState<SeatRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const showResult = (result: TaskResult<SeatRow[]>) => {
    setIsLoading(false);
    if (result.error !== undefined) {
      setError(result.error);

      return;
    }

    setRows(result.data);
  };

  useEffect(() => {
    // The flow opens this step only with a cinema and a showtime chosen
    if (cinemaId !== null && showtimeId !== null) {
      loadSeats(cinemaId, showtimeId).then(showResult);
    }
  }, [cinemaId, showtimeId]);

  const handleContinue = () => {
    if (!show || !seat) {
      return;
    }

    trackEvent('ticket_step_completed', { showId: show.id, step: 'seat', choice: seat.id });
    navigate(buildStepPath(show.id, 'summary'));
  };

  const handleRetry = async () => {
    if (cinemaId === null || showtimeId === null) {
      return;
    }

    setIsLoading(true);
    setError(null);
    showResult(await loadSeats(cinemaId, showtimeId));
  };

  const chosenLabel = seat ? formatSeat(seat) : null;
  const canContinue = seat !== null;

  return { rows, isLoading, error, chosenLabel, canContinue, handleRetry, handleContinue };
};
