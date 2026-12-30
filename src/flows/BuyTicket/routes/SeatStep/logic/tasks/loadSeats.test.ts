import { fetchSeats } from '@src/api/ticketsApi';
import { makeSeatRow } from '@src/api/testTickets';
import { loadSeats } from './loadSeats';

vi.mock('@src/api/ticketsApi', () => ({ fetchSeats: vi.fn() }));

it('returns the hall plan of the screening', async () => {
  vi.mocked(fetchSeats).mockResolvedValue([makeSeatRow('A', 3)]);

  expect(await loadSeats('luna', '2030-01-07T19:30')).toEqual({ data: [makeSeatRow('A', 3)] });
  expect(fetchSeats).toHaveBeenCalledWith('luna', '2030-01-07T19:30');
});

it('returns the error of the request', async () => {
  vi.mocked(fetchSeats).mockRejectedValue(new Error('Server down'));

  expect(await loadSeats('luna', '2030-01-07T19:30')).toEqual({ error: 'Server down' });
});
