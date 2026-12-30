import { initialChoices, ticketChoicesStore } from '@src/flows/BuyTicket/store/store';
import { chooseSeat } from './chooseSeat';

it('keeps the place of the seat without its state on the plan', () => {
  ticketChoicesStore.set(initialChoices);

  const hallSeat = { id: 'C4', row: 'C', number: 4, isTaken: false };

  chooseSeat(hallSeat);

  expect(ticketChoicesStore.get().seat).toEqual({ id: 'C4', row: 'C', number: 4 });
});
