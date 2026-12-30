import { cinemaStorage, SHOWTIME_DAYS, type CinemaEntry } from '#src/storage/cinema.ts';
import { buildSeatRows, buildShowtimes, isSeatTaken } from './cinemaSchedule.ts';

const cinema: CinemaEntry = {
  ...(cinemaStorage.find('luna') as CinemaEntry),
  timeZone: 'UTC',
  rowCount: 3,
  seatsPerRow: 4,
  times: ['15:00', '19:30'],
};

describe('buildShowtimes', () => {
  it('gives the daily times for the next days, without the ones already started', () => {
    const now = Date.UTC(2030, 0, 1, 16, 0);
    const showtimes = buildShowtimes(cinema, now);

    expect(showtimes).toHaveLength(SHOWTIME_DAYS * 2 - 1);
    expect(showtimes[0]).toEqual({
      id: '2030-01-01T19:30',
      date: '2030-01-01',
      time: '19:30',
      startsAt: Date.UTC(2030, 0, 1, 19, 30),
    });
    expect(showtimes.at(-1)?.id).toBe(`2030-01-0${SHOWTIME_DAYS}T19:30`);
  });
});

describe('buildSeatRows', () => {
  it('builds rows A, B, … with numbered seats', () => {
    const rows = buildSeatRows(cinema, '2030-01-01T19:30');

    expect(rows.map((row) => row.row)).toEqual(['A', 'B', 'C']);
    expect(rows[1].seats.map((seat) => seat.id)).toEqual(['B1', 'B2', 'B3', 'B4']);
    expect(rows[1].seats[2]).toMatchObject({ row: 'B', number: 3 });
  });

  it('marks the same seats as taken every time, and about a third of them', () => {
    const big = { ...cinema, rowCount: 20, seatsPerRow: 20 };
    const seats = buildSeatRows(big, '2030-01-01T19:30').flatMap((row) => row.seats);
    const taken = seats.filter((seat) => seat.isTaken);

    expect(taken.length).toBeGreaterThan(80);
    expect(taken.length).toBeLessThan(160);
    expect(taken.every((seat) => isSeatTaken(big.id, '2030-01-01T19:30', seat.id))).toBe(true);
  });
});
