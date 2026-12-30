import { formatSeat, formatShowtimeDay } from './ticket';

describe('formatShowtimeDay', () => {
  it('gives the weekday, day and month of the calendar day', () => {
    expect(formatShowtimeDay('2030-01-07')).toBe('Mon, 7 Jan');
    expect(formatShowtimeDay('2026-12-31')).toBe('Thu, 31 Dec');
  });
});

describe('formatSeat', () => {
  it('names the row and the seat', () => {
    expect(formatSeat({ id: 'C4', row: 'C', number: 4 })).toBe('Row C, seat 4');
  });
});
