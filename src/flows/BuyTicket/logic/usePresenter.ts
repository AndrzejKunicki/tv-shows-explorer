import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import type { Show } from '@src/api/types';
import { useFeatureFlag } from '@src/features/feature-flags';
import { BUY_TICKET_FLAG, toBuyTicketMode } from '@src/utils/buyTicket';
import { useTicketChoices } from '@src/flows/BuyTicket/store/selectors';
import { toTicketStep, type TicketStep } from '@src/flows/BuyTicket/utils/ticketSteps';
import { startTicketFlow } from './tasks/startTicketFlow';
import { findRedirect } from './utils/findRedirect';
import { toShowId } from './utils/toShowId';

/** What the `BuyTicket` view gets: where to go instead, the loading state, the show and the current step. */
export interface BuyTicketPresenter {
  /** The address to go to instead: home with tickets off, the first missing step after a reload. */
  redirectTo: string | null;
  isLoading: boolean;
  error: string | null;
  show: Show | null;
  step: TicketStep | null;
}

export const usePresenter = (): BuyTicketPresenter => {
  const params = useParams();
  const showId = toShowId(params.showId);
  const step = toTicketStep(params['*']);
  const mode = toBuyTicketMode(useFeatureFlag(BUY_TICKET_FLAG));
  const choices = useTicketChoices();
  // The outcome of starting the purchase of a show: while it is not for the show of the address, it is loading
  const [started, setStarted] = useState<{ showId: number; error: string | null } | null>(null);

  // Entering the flow starts a new purchase; moving between its steps keeps this component mounted
  useEffect(() => {
    if (showId === null) {
      return;
    }

    startTicketFlow(showId).then((result) => setStarted({ showId, error: result.error ?? null }));
  }, [showId]);

  const redirectTo = findRedirect(showId, step, choices, mode);
  const show = choices.show?.id === showId ? choices.show : null;
  const isStarted = started !== null && started.showId === showId;
  const isLoading = !isStarted || mode === 'waiting';
  const error = isStarted ? started.error : null;

  return { redirectTo, isLoading, error, show, step };
};
