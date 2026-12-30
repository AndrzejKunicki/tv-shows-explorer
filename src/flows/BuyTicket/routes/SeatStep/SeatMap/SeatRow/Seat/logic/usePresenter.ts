import type { HallSeat } from '@src/api/ticketTypes';
import { useTicketChoices } from '@src/flows/BuyTicket/store/selectors';
import { formatSeat } from '@src/utils/ticket';
import { chooseSeat } from './tasks/chooseSeat';

export interface SeatProps {
  seat: HallSeat;
}

/** What the `Seat` view gets: the number, the state and the click handler. */
export interface SeatPresenter {
  number: number;
  isTaken: boolean;
  isSelected: boolean;
  label: string;
  handleClick: () => void;
}

export const usePresenter = ({ seat }: SeatProps): SeatPresenter => {
  const { seat: chosen } = useTicketChoices();
  const { number, isTaken } = seat;
  const isSelected = chosen?.id === seat.id;
  const label = isTaken ? `${formatSeat(seat)}, taken` : formatSeat(seat);

  const handleClick = () => {
    // A taken seat stays focusable (the label tells it is taken) but cannot be chosen
    if (isTaken) {
      return;
    }

    chooseSeat(seat);
  };

  return { number, isTaken, isSelected, label, handleClick };
};
