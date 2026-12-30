import { useState } from 'react';
import { useNavigate } from 'react-router';
import type { TicketDetailsProps } from '@src/components/TicketDetails/logic/usePresenter';
import { showToast } from '@src/features/toasts';
import { SESSION_ENDED } from '@src/tasks/endSession';
import { trackEvent } from '@src/tasks/trackEvent';
import { formatSeat, formatShowtimeDay } from '@src/utils/ticket';
import { useTicketChoices } from '@src/flows/BuyTicket/store/selectors';
import { buyTicket } from './tasks/buyTicket';

/** What the `SummaryStep` view gets: the ticket to buy, the purchase state and "Buy". */
export interface SummaryStepPresenter {
  /** Null only for a moment: the flow opens this step with all the choices made. */
  details: TicketDetailsProps | null;
  isPending: boolean;
  error: string | null;
  handleBuy: () => Promise<void>;
}

export const usePresenter = (): SummaryStepPresenter => {
  const navigate = useNavigate();
  const { show, cinema, showtime, seat } = useTicketChoices();
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const details = show && cinema && showtime && seat ? { show, cinema, showtime, seat } : null;

  const handleBuy = async () => {
    if (isPending || !details) {
      return;
    }

    setIsPending(true);
    setError(null);
    const result = await buyTicket();
    setIsPending(false);
    // The session has ended: the flow sends the user to log in and back here
    if (result.error === SESSION_ENDED) {
      showToast('Your session has ended: log in again to buy the ticket', 'error');

      return;
    }
    if (result.error !== undefined) {
      setError(result.error);
      trackEvent('ticket_purchase_failed', { showId: details.show.id, error: result.error });

      return;
    }

    const { show: bought, cinema: where, showtime: when, seat: place } = result.data;
    const day = formatShowtimeDay(when.date);
    showToast(`Ticket bought: "${bought.name}", ${day}, ${when.time}, ${formatSeat(place)}`, 'success');
    trackEvent('ticket_purchased', {
      showId: bought.id,
      showName: bought.name,
      cinemaId: where.id,
      showtimeId: when.id,
      seatId: place.id,
    });
    // The purchase is over: Back from the tickets page does not return to the summary
    navigate('/tickets', { replace: true });
  };

  return { details, isPending, error, handleBuy };
};
