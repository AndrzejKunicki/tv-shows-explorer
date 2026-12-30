import type { Cinema } from '#src/api/types.ts';

/** A cinema with its hall: the catalog is mock data, the task does not ask for a real booking system. */
export interface CinemaEntry extends Cinema {
  /** The time zone of the showtimes below, so "20:00" means the evening in the cinema, wherever the server is. */
  timeZone: string;
  rowCount: number;
  seatsPerRow: number;
  /** The same times every day. */
  times: readonly string[];
}

const CINEMAS: readonly CinemaEntry[] = [
  {
    id: 'starlight',
    name: 'Starlight',
    address: '1 Market Square',
    timeZone: 'Europe/Warsaw',
    rowCount: 8,
    seatsPerRow: 12,
    times: ['17:30', '20:00', '22:30'],
  },
  {
    id: 'riverside',
    name: 'Riverside',
    address: '5 River Street',
    timeZone: 'Europe/Warsaw',
    rowCount: 6,
    seatsPerRow: 10,
    times: ['16:00', '18:45', '21:15'],
  },
  {
    id: 'luna',
    name: 'Luna',
    address: '28 Main Street',
    timeZone: 'Europe/Warsaw',
    rowCount: 7,
    seatsPerRow: 9,
    times: ['15:00', '19:30'],
  },
];

/** The days ahead that have showtimes, today included. */
export const SHOWTIME_DAYS = 7;

/** The cinema catalog: read only. */
export const cinemaStorage = {
  list: (): readonly CinemaEntry[] => CINEMAS,
  find: (id: string): CinemaEntry | undefined => CINEMAS.find((cinema) => cinema.id === id),
};
