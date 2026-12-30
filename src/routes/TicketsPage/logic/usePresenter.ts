import { useEffect, useState } from 'react';
import type { Ticket } from '@src/api/ticketTypes';
import type { TicketDetailsProps } from '@src/components/TicketDetails/logic/usePresenter';
import type { TaskResult } from '@src/tasks/types';
import { showToast } from '@src/features/toasts';
import { SESSION_ENDED } from '@src/tasks/endSession';
import { trackEvent } from '@src/tasks/trackEvent';
import { loadTickets } from './tasks/loadTickets';

/** What the `TicketsPage` view gets: the upcoming tickets and their loading state. */
export interface TicketsPagePresenter {
  /** The tickets as the list shows them: the soonest first, as the server sends them. */
  items: { id: string; details: TicketDetailsProps }[];
  isLoading: boolean;
  error: string | null;
  /** Loaded, and there is no upcoming ticket. */
  isEmpty: boolean;
  handleRetry: () => Promise<void>;
}

export const usePresenter = (): TicketsPagePresenter => {
  // Only this page shows the tickets, so they are not in the store: loaded on every visit
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const showResult = (result: TaskResult<Ticket[]>) => {
    setIsLoading(false);
    // The user is a guest now: the page sends them to log in and back here
    if (result.error === SESSION_ENDED) {
      showToast('Your session has ended: log in again to see your tickets', 'error');

      return;
    }
    if (result.error !== undefined) {
      setError(result.error);

      return;
    }

    setTickets(result.data);
  };

  useEffect(() => {
    trackEvent('page_viewed', { page: 'tickets' });
    loadTickets().then(showResult);
  }, []);

  const handleRetry = async () => {
    setIsLoading(true);
    setError(null);
    showResult(await loadTickets());
  };

  const items = tickets.map(({ id, show, cinema, showtime, seat }) => ({ id, details: { show, cinema, showtime, seat } }));
  const isEmpty = !isLoading && error === null && items.length === 0;

  return { items, isLoading, error, isEmpty, handleRetry };
};
