import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import type { Showtime } from '@src/api/ticketTypes';
import type { TaskResult } from '@src/tasks/types';
import { trackEvent } from '@src/tasks/trackEvent';
import { useTicketChoices } from '@src/flows/BuyTicket/store/selectors';
import { buildStepPath } from '@src/flows/BuyTicket/utils/ticketSteps';
import { chooseShowtime } from './tasks/chooseShowtime';
import { loadShowtimes } from './tasks/loadShowtimes';
import { groupShowtimesByDay } from './utils/groupShowtimesByDay';

/** One day of showtimes as the view shows it: "Mon, 7 Jan" and its times. */
export interface ShowtimeDayOption {
  date: string;
  label: string;
  times: { id: string; time: string; isSelected: boolean }[];
}

/** What the `ShowtimeStep` view gets: the showtimes by day, their loading state and the choice handler. */
export interface ShowtimeStepPresenter {
  cinemaName: string;
  days: ShowtimeDayOption[];
  /** Loaded, but the cinema has no upcoming showtimes. */
  isEmpty: boolean;
  isLoading: boolean;
  error: string | null;
  handleRetry: () => Promise<void>;
  handleChoose: (id: string) => void;
}

export const usePresenter = (): ShowtimeStepPresenter => {
  const navigate = useNavigate();
  const { show, cinema, showtime } = useTicketChoices();
  const [showtimes, setShowtimes] = useState<Showtime[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const cinemaId = cinema?.id ?? null;

  const showResult = (result: TaskResult<Showtime[]>) => {
    setIsLoading(false);
    if (result.error !== undefined) {
      setError(result.error);

      return;
    }

    setShowtimes(result.data);
  };

  useEffect(() => {
    // The flow opens this step only with a cinema chosen
    if (cinemaId !== null) {
      loadShowtimes(cinemaId).then(showResult);
    }
  }, [cinemaId]);

  const handleChoose = (id: string) => {
    const chosen = showtimes.find((candidate) => candidate.id === id);
    if (!show || !chosen) {
      return;
    }

    chooseShowtime(chosen);
    trackEvent('ticket_step_completed', { showId: show.id, step: 'time', choice: chosen.id });
    navigate(buildStepPath(show.id, 'seat'));
  };

  const handleRetry = async () => {
    if (cinemaId === null) {
      return;
    }

    setIsLoading(true);
    setError(null);
    showResult(await loadShowtimes(cinemaId));
  };

  const cinemaName = cinema?.name ?? '';
  const days = groupShowtimesByDay(showtimes).map(({ date, label, showtimes: ofDay }) => {
    const times = ofDay.map(({ id, time }) => ({ id, time, isSelected: id === showtime?.id }));

    return { date, label, times };
  });
  const isEmpty = !isLoading && error === null && days.length === 0;

  return { cinemaName, days, isEmpty, isLoading, error, handleRetry, handleChoose };
};
