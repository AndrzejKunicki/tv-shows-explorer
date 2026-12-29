import { makeShow } from '#src/api/testShows.ts';
import type { Ticket } from '#src/api/types.ts';
import { ticketStorage } from '#src/storage/ticket.ts';
import { listUpcomingTickets } from './listUpcomingTickets.ts';

const LATE_ID = '0add7887-55ab-4db0-a45e-2e9a1dbd60d9';
const PAST_ID = 'ee9934e7-7391-4a49-86b4-513ec81b75d6';
const SOON_ID = '491c9db8-311f-491c-8486-fa8f4b929b6c';
const BOB_ID = '858b9254-3d19-45bd-b90a-beb78d11980f';

const ticket = (id: string, startsAt: number): Ticket => ({
  id,
  show: makeShow(1, []),
  cinema: { id: 'luna', name: 'Luna', address: '28 Main Street' },
  showtime: { id: '2030-01-01T19:30', date: '2030-01-01', time: '19:30', startsAt },
  seat: { id: 'A1', row: 'A', number: 1 },
  purchasedAt: 0,
});

beforeEach(() => ticketStorage.clear());

it("gives only the user's screenings still to come, the soonest first", () => {
  ticketStorage.save('ann@x.io', ticket(LATE_ID, 3000));
  ticketStorage.save('ann@x.io', ticket(PAST_ID, 500));
  ticketStorage.save('ann@x.io', ticket(SOON_ID, 2000));
  ticketStorage.save('bob@x.io', ticket(BOB_ID, 2500));

  expect(listUpcomingTickets('ann@x.io', 1000).map((upcoming) => upcoming.id)).toEqual([SOON_ID, LATE_ID]);
});
