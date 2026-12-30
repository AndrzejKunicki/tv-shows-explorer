import { listSeats } from './listSeats.ts';

const now = Date.UTC(2030, 0, 1, 12, 0);

it('gives the hall of the cinema for the screening', () => {
  const result = listSeats('luna', '2030-01-01T19:30', now);
  const rows = result.ok ? result.rows : [];

  expect(rows).toHaveLength(7);
  expect(rows[0].seats).toHaveLength(9);
});

it('passes on why the screening is unknown', () => {
  expect(listSeats('luna', '2030-01-01T11:00', now)).toEqual({ ok: false, error: 'unknown-showtime' });
});
