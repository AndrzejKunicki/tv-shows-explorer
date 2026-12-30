import { makeShow } from '#src/api/testShows.ts';
import type { Ticket } from '#src/api/types.ts';
import { ticketStorage } from './ticket.ts';

const ticket = (id: string): Ticket => ({
  id,
  show: makeShow(1, []),
  cinema: { id: 'luna', name: 'Luna', address: '28 Main Street' },
  showtime: { id: '2030-01-01T19:30', date: '2030-01-01', time: '19:30', startsAt: 0 },
  seat: { id: 'A1', row: 'A', number: 1 },
  purchasedAt: 0,
});

const FIRST_ID = 'e78be9b9-e52f-4bbb-aed7-d8096bac3d04';
const SECOND_ID = '9eafbc94-f213-48e1-8026-dbfbfd3c0725';
const BOB_ID = '1ce59298-145d-43bb-9d59-e7ca4a4b3408';

beforeEach(() => ticketStorage.clear());

it('keeps the tickets of every user apart, in the order they were bought', () => {
  ticketStorage.save('ann@x.io', ticket(FIRST_ID));
  ticketStorage.save('ann@x.io', ticket(SECOND_ID));
  ticketStorage.save('bob@x.io', ticket(BOB_ID));

  expect(ticketStorage.list('ann@x.io').map((saved) => saved.id)).toEqual([FIRST_ID, SECOND_ID]);
  expect(ticketStorage.list('bob@x.io').map((saved) => saved.id)).toEqual([BOB_ID]);
  expect(ticketStorage.list('eve@x.io')).toEqual([]);
});

it('forgets everything on clear', () => {
  ticketStorage.save('ann@x.io', ticket(FIRST_ID));
  ticketStorage.clear();

  expect(ticketStorage.list('ann@x.io')).toEqual([]);
});
