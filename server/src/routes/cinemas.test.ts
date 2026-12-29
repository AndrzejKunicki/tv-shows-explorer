import { listCinemas } from '#src/tasks/listCinemas.ts';
import { listSeats } from '#src/tasks/listSeats.ts';
import { listShowtimes } from '#src/tasks/listShowtimes.ts';
import { request } from '#src/testServer.ts';

vi.mock('#src/tasks/listCinemas.ts', () => ({ listCinemas: vi.fn() }));
vi.mock('#src/tasks/listShowtimes.ts', () => ({ listShowtimes: vi.fn() }));
vi.mock('#src/tasks/listSeats.ts', () => ({ listSeats: vi.fn() }));

const cinema = { id: 'luna', name: 'Luna', address: '28 Main Street' };
const showtime = { id: '2030-01-01T19:30', date: '2030-01-01', time: '19:30', startsAt: 1 };
const rows = [{ row: 'A', seats: [{ id: 'A1', row: 'A', number: 1, isTaken: false }] }];

beforeEach(() => vi.clearAllMocks());

it('GET /api/cinemas returns the cinemas without a session', async () => {
  vi.mocked(listCinemas).mockReturnValue([cinema]);

  const response = await request('/api/cinemas');

  expect(response.status).toBe(200);
  expect(response.body).toEqual([cinema]);
});

it('GET /api/cinemas/:id/showtimes returns the showtimes of the cinema', async () => {
  vi.mocked(listShowtimes).mockReturnValue({ ok: true, showtimes: [showtime] });

  const response = await request('/api/cinemas/luna/showtimes');

  expect(response.body).toEqual([showtime]);
  expect(listShowtimes).toHaveBeenCalledWith('luna');
});

it('GET …/seats returns the hall for the screening', async () => {
  vi.mocked(listSeats).mockReturnValue({ ok: true, rows });

  const response = await request('/api/cinemas/luna/showtimes/2030-01-01T19:30/seats');

  expect(response.body).toEqual(rows);
  expect(listSeats).toHaveBeenCalledWith('luna', '2030-01-01T19:30');
});

it('answers 404 for an unknown cinema or showtime', async () => {
  vi.mocked(listShowtimes).mockReturnValue({ ok: false, error: 'unknown-cinema' });
  vi.mocked(listSeats).mockReturnValue({ ok: false, error: 'unknown-showtime' });

  const showtimes = await request('/api/cinemas/nowhere/showtimes');
  const seats = await request('/api/cinemas/luna/showtimes/old/seats');

  expect(showtimes).toMatchObject({ status: 404, body: { error: 'The cinema was not found' } });
  expect(seats).toMatchObject({ status: 404, body: { error: 'The showtime was not found or has already started' } });
});
