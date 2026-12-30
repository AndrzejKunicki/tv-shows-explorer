import type { TicketChoices } from '@src/flows/BuyTicket/store/store';
import { buildStepPath, findMissingStep, type TicketStep } from '@src/flows/BuyTicket/utils/ticketSteps';
import type { BuyTicketMode } from '@src/utils/buyTicket';

/**
 * Where the flow sends the user instead of the address they opened, or null to stay: home with tickets off
 * or a wrong show id; the first step for an address that is not a step; the first missing step after a reload.
 */
export const findRedirect = (
  showId: number | null,
  step: TicketStep | null,
  choices: TicketChoices,
  mode: BuyTicketMode,
): string | null => {
  if (mode === 'off' || showId === null) {
    return '/';
  }
  if (step === null) {
    return buildStepPath(showId, 'cinema');
  }

  const missingStep = findMissingStep(step, choices, showId);
  const path = missingStep ? buildStepPath(showId, missingStep) : null;

  return path;
};
