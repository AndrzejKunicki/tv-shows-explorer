import type { TicketChoiceStep } from '@src/tasks/analyticsEvents';
import type { TicketChoices } from '@src/flows/BuyTicket/store/store';

/** A step of the purchase, also the last part of its address: `/buy-ticket/42/seat`. */
export type TicketStep = TicketChoiceStep | 'summary';

export const TICKET_STEPS: { step: TicketStep; label: string }[] = [
  { step: 'cinema', label: 'Cinema' },
  { step: 'time', label: 'Showtime' },
  { step: 'seat', label: 'Seat' },
  { step: 'summary', label: 'Summary' },
];

/** The address of a step of the purchase of the show. */
export const buildStepPath = (showId: number, step: TicketStep) => `/buy-ticket/${showId}/${step}`;

/** The step for the last part of the address; null for an address that is not a step. */
export const toTicketStep = (value: string | undefined): TicketStep | null => {
  const found = TICKET_STEPS.find((item) => item.step === value);
  const step = found ? found.step : null;

  return step;
};

/**
 * The first earlier step whose choice is missing (after a reload or an address typed by hand), or null when
 * the step can be shown. Choices made for another show do not count.
 */
export const findMissingStep = (step: TicketStep, choices: TicketChoices, showId: number): TicketStep | null => {
  const isThisShow = choices.show?.id === showId;
  const isChosen: Record<TicketStep, boolean> = {
    cinema: isThisShow && choices.cinema !== null,
    time: isThisShow && choices.showtime !== null,
    seat: isThisShow && choices.seat !== null,
    summary: false,
  };
  const earlier = TICKET_STEPS.slice(0, TICKET_STEPS.findIndex((item) => item.step === step));
  const missing = earlier.find((item) => !isChosen[item.step]);
  const missingStep = missing ? missing.step : null;

  return missingStep;
};
