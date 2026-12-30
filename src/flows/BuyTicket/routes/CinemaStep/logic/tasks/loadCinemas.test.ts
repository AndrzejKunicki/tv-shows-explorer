import { fetchCinemas } from '@src/api/ticketsApi';
import { testCinema } from '@src/api/testTickets';
import { loadCinemas } from './loadCinemas';

vi.mock('@src/api/ticketsApi', () => ({ fetchCinemas: vi.fn() }));

it('returns the cinemas', async () => {
  vi.mocked(fetchCinemas).mockResolvedValue([testCinema]);

  expect(await loadCinemas()).toEqual({ data: [testCinema] });
});

it('returns the error of the request', async () => {
  vi.mocked(fetchCinemas).mockRejectedValue(new Error('Server down'));

  expect(await loadCinemas()).toEqual({ error: 'Server down' });
});
