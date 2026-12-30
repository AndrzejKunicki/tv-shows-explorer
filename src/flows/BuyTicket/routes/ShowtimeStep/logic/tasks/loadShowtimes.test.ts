import { fetchShowtimes } from '@src/api/ticketsApi';
import { testShowtime } from '@src/api/testTickets';
import { loadShowtimes } from './loadShowtimes';

vi.mock('@src/api/ticketsApi', () => ({ fetchShowtimes: vi.fn() }));

it('returns the showtimes of the cinema', async () => {
  vi.mocked(fetchShowtimes).mockResolvedValue([testShowtime]);

  expect(await loadShowtimes('luna')).toEqual({ data: [testShowtime] });
  expect(fetchShowtimes).toHaveBeenCalledWith('luna');
});

it('returns the error of the request', async () => {
  vi.mocked(fetchShowtimes).mockRejectedValue(new Error('The cinema was not found'));

  expect(await loadShowtimes('nowhere')).toEqual({ error: 'The cinema was not found' });
});
