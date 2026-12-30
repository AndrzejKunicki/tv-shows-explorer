import { testCinema, testSeat, testShowtime } from '@src/api/testTickets';
import { initialChoices, ticketChoicesStore } from '@src/flows/BuyTicket/store/store';
import { chooseShowtime } from './chooseShowtime';

const later = { id: '2030-01-07T22:30', date: '2030-01-07', time: '22:30', startsAt: 1_894_051_800_000 };

beforeEach(() => {
  ticketChoicesStore.set({ ...initialChoices, cinema: testCinema, showtime: testShowtime, seat: testSeat });
});

it('chooses another showtime and forgets the seat', () => {
  chooseShowtime(later);

  expect(ticketChoicesStore.get()).toMatchObject({ cinema: testCinema, showtime: later, seat: null });
});

it('keeps the seat for the same showtime', () => {
  chooseShowtime(testShowtime);

  expect(ticketChoicesStore.get().seat).toEqual(testSeat);
});
