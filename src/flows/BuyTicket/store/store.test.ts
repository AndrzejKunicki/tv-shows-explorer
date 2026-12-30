import { initialChoices, ticketChoicesStore } from './store';

it('starts with no choices and keeps what is written', () => {
  expect(ticketChoicesStore.get()).toEqual(initialChoices);

  const seat = { id: 'C4', row: 'C', number: 4 };
  ticketChoicesStore.set({ seat });

  expect(ticketChoicesStore.get()).toEqual({ ...initialChoices, seat });
  ticketChoicesStore.set(initialChoices);
});
