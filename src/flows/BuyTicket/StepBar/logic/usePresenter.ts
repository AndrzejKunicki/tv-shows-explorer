import { buildStepPath, TICKET_STEPS, type TicketStep } from '@src/flows/BuyTicket/utils/ticketSteps';

export interface StepBarProps {
  showId: number;
  current: TicketStep;
}

/** One step in the bar: done steps lead back to their choice, later steps are not open yet. */
export interface StepBarItem {
  step: TicketStep;
  label: string;
  state: 'done' | 'current' | 'next';
  /** Only for a done step. */
  path: string | null;
}

/** What the `StepBar` view gets: the steps with their state. */
export interface StepBarPresenter {
  items: StepBarItem[];
}

export const usePresenter = ({ showId, current }: StepBarProps): StepBarPresenter => {
  const currentIndex = TICKET_STEPS.findIndex((item) => item.step === current);
  const items = TICKET_STEPS.map(({ step, label }, index): StepBarItem => {
    const state = index < currentIndex ? 'done' : index === currentIndex ? 'current' : 'next';
    const path = state === 'done' ? buildStepPath(showId, step) : null;

    return { step, label, state, path };
  });

  return { items };
};
