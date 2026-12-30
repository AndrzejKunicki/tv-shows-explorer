import { testCinema, testSeat, testShowtime } from '@src/api/testTickets';
import { initialChoices, ticketChoicesStore } from '@src/flows/BuyTicket/store/store';
import { chooseCinema } from './chooseCinema';

const riverside = { id: 'riverside', name: 'Riverside', address: '5 River Street' };

beforeEach(() => {
  ticketChoicesStore.set({ ...initialChoices, cinema: testCinema, showtime: testShowtime, seat: testSeat });
});

it('chooses another cinema and forgets the showtime and the seat', () => {
  chooseCinema(riverside);

  expect(ticketChoicesStore.get()).toMatchObject({ cinema: riverside, showtime: null, seat: null });
});

it('keeps the later choices for the same cinema', () => {
  chooseCinema(testCinema);

  expect(ticketChoicesStore.get()).toMatchObject({ cinema: testCinema, showtime: testShowtime, seat: testSeat });
});
