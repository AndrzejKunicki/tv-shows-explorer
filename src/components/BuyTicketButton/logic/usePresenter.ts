import type { Show } from '@src/api/types';
import { useFeatureFlag } from '@src/features/feature-flags';
import type { TicketPlace } from '@src/tasks/analyticsEvents';
import { trackEvent } from '@src/tasks/trackEvent';
import { BUY_TICKET_FLAG, toBuyTicketMode } from '@src/utils/buyTicket';

export interface BuyTicketButtonProps {
  show: Show;
  /** Where the button is (for analytics: which part of the app leads to the purchase). */
  place: TicketPlace;
}

/** What the `BuyTicketButton` view gets: whether it is shown, where it leads and the click handler. */
export interface BuyTicketButtonPresenter {
  isVisible: boolean;
  path: string;
  label: string;
  handleClick: () => void;
}

export const usePresenter = ({ show, place }: BuyTicketButtonProps): BuyTicketButtonPresenter => {
  // Shown only with the flag on: until the flags arrive the cards stay as they were
  const isVisible = toBuyTicketMode(useFeatureFlag(BUY_TICKET_FLAG)) === 'on';
  // The flow's entry address: it opens its first step (and sends a guest to log in first)
  const path = `/buy-ticket/${show.id}`;
  const label = `Buy a ticket for ${show.name}`;

  const handleClick = () => {
    trackEvent('ticket_flow_started', { showId: show.id, showName: show.name, place });
  };

  return { isVisible, path, label, handleClick };
};
