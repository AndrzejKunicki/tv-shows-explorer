import { parseTicketOrder } from './parseTicketOrder.ts';

const order = { showId: 7, cinemaId: 'luna', showtimeId: '2030-01-01T19:30', seatId: 'C4' };

it('reads a complete order and drops anything else', () => {
  expect(parseTicketOrder({ ...order, price: 0 })).toEqual({ ok: true, value: order });
});

it('refuses a wrong show id', () => {
  for (const showId of [0, 1.5, '7', undefined]) {
    expect(parseTicketOrder({ ...order, showId })).toEqual({
      ok: false,
      error: 'The show id must be a whole number from 1',
    });
  }
});

it('refuses a missing, empty or too long choice and a body that is not an object', () => {
  const refused = { ok: false, error: 'Choose the cinema, the showtime and the seat' };

  expect(parseTicketOrder({ ...order, seatId: undefined })).toEqual(refused);
  expect(parseTicketOrder({ ...order, cinemaId: '' })).toEqual(refused);
  expect(parseTicketOrder({ ...order, showtimeId: 'x'.repeat(41) })).toEqual(refused);
  expect(parseTicketOrder(null).ok).toBe(false);
});
