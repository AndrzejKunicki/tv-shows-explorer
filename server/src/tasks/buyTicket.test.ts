import { makeShow } from '#src/api/testShows.ts';
import { fetchShow, TvmazeError } from '#src/api/tvmaze.ts';
import { cacheStorage } from '#src/storage/cache.ts';
import { cinemaStorage, type CinemaEntry } from '#src/storage/cinema.ts';
import { ticketStorage } from '#src/storage/ticket.ts';
import { buildSeatRows } from './utils/cinemaSchedule.ts';
import { buyTicket } from './buyTicket.ts';

vi.mock('#src/api/tvmaze.ts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('#src/api/tvmaze.ts')>();

  return { ...actual, fetchShow: vi.fn() };
});
const now = () => Date.UTC(2030, 0, 1, 12, 0);
const SHOWTIME = '2030-01-01T19:30';
const seats = buildSeatRows(cinemaStorage.find('luna') as CinemaEntry, SHOWTIME).flatMap((row) => row.seats);
const free = seats.find((seat) => !seat.isTaken)?.id ?? '';
const taken = seats.find((seat) => seat.isTaken)?.id ?? '';
const params = { showId: 7, cinemaId: 'luna', showtimeId: SHOWTIME, seatId: free };

beforeEach(() => {
  ticketStorage.clear();
  cacheStorage.clear();
  vi.mocked(fetchShow).mockReset().mockResolvedValue(makeShow(7, ['Drama']));
});

it('stores the ticket for the user with the show from TVmaze and returns it', async () => {
  const result = await buyTicket('ann@x.io', params, now);

  expect(fetchShow).toHaveBeenCalledWith(7);
  expect(result).toMatchObject({
    ok: true,
    ticket: {
      show: makeShow(7, ['Drama']),
      cinema: { id: 'luna', name: 'Luna' },
      showtime: { id: SHOWTIME, time: '19:30' },
      seat: { id: free },
      purchasedAt: now(),
    },
  });
  expect(ticketStorage.list('ann@x.io')).toHaveLength(1);
  expect(ticketStorage.list('bob@x.io')).toEqual([]);
});

it('refuses an unknown screening or seat and a taken seat, storing nothing', async () => {
  expect(await buyTicket('ann@x.io', { ...params, cinemaId: 'nowhere' }, now)).toMatchObject({
    error: 'unknown-cinema',
  });
  expect(await buyTicket('ann@x.io', { ...params, showtimeId: '2030-01-01T11:00' }, now)).toMatchObject({
    error: 'unknown-showtime',
  });
  expect(await buyTicket('ann@x.io', { ...params, seatId: 'Z99' }, now)).toMatchObject({ error: 'unknown-seat' });
  expect(await buyTicket('ann@x.io', { ...params, seatId: taken }, now)).toMatchObject({ error: 'seat-taken' });
  expect(ticketStorage.list('ann@x.io')).toEqual([]);
  expect(fetchShow).not.toHaveBeenCalled();
});

it('refuses a show TVmaze does not know, and lets an outage through', async () => {
  vi.mocked(fetchShow).mockRejectedValueOnce(new TvmazeError(404));

  expect(await buyTicket('ann@x.io', params, now)).toEqual({ ok: false, error: 'show-not-found' });

  vi.mocked(fetchShow).mockRejectedValueOnce(new TvmazeError(500));

  await expect(buyTicket('ann@x.io', params, now)).rejects.toThrow('500');
});
