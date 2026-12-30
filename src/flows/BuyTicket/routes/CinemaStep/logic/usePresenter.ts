import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import type { Cinema } from '@src/api/ticketTypes';
import type { TaskResult } from '@src/tasks/types';
import { trackEvent } from '@src/tasks/trackEvent';
import { useTicketChoices } from '@src/flows/BuyTicket/store/selectors';
import { buildStepPath } from '@src/flows/BuyTicket/utils/ticketSteps';
import { chooseCinema } from './tasks/chooseCinema';
import { loadCinemas } from './tasks/loadCinemas';

/** A cinema as the view shows it. */
export interface CinemaOption {
  id: string;
  name: string;
  address: string;
  /** Chosen earlier: going back to this step shows it. */
  isSelected: boolean;
}

/** What the `CinemaStep` view gets: the cinemas, their loading state and the choice handler. */
export interface CinemaStepPresenter {
  options: CinemaOption[];
  isLoading: boolean;
  error: string | null;
  handleRetry: () => Promise<void>;
  handleChoose: (id: string) => void;
}

export const usePresenter = (): CinemaStepPresenter => {
  const navigate = useNavigate();
  const { show, cinema } = useTicketChoices();
  const [cinemas, setCinemas] = useState<Cinema[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const showResult = (result: TaskResult<Cinema[]>) => {
    setIsLoading(false);
    if (result.error !== undefined) {
      setError(result.error);

      return;
    }

    setCinemas(result.data);
  };

  useEffect(() => {
    loadCinemas().then(showResult);
  }, []);

  const handleChoose = (id: string) => {
    const chosen = cinemas.find((candidate) => candidate.id === id);
    // The flow shows its steps only with the show loaded
    if (!show || !chosen) {
      return;
    }

    chooseCinema(chosen);
    trackEvent('ticket_step_completed', { showId: show.id, step: 'cinema', choice: chosen.id });
    navigate(buildStepPath(show.id, 'time'));
  };

  const handleRetry = async () => {
    setIsLoading(true);
    setError(null);
    showResult(await loadCinemas());
  };

  const options = cinemas.map(({ id, name, address }) => ({ id, name, address, isSelected: id === cinema?.id }));

  return { options, isLoading, error, handleRetry, handleChoose };
};
