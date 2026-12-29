export interface ShowImage {
  medium: string;
  original: string;
}

export interface Show {
  id: number;
  name: string;
  genres: string[];
  language: string | null;
  premiered: string | null;
  summary: string | null;
  url: string;
  image: ShowImage | null;
  rating: { average: number | null };
  /** TVMaze popularity, 0–100. */
  weight: number;
}

export interface SearchResult {
  score: number;
  show: Show;
}

/** One episode from the TV schedule; only the show is used. */
export interface ScheduleEpisode {
  id: number;
  show: Show;
}

export type SortBy = 'relevance' | 'rating';

/** A cinema of the mock catalog (`storage/cinema.ts`). */
export interface Cinema {
  id: string;
  name: string;
  address: string;
}

/** One screening: the date and time in the cinema's own time zone, and the moment it starts (ms since epoch). */
export interface Showtime {
  /** `YYYY-MM-DDTHH:mm`, cinema time. */
  id: string;
  date: string;
  time: string;
  startsAt: number;
}

/** A seat in the hall: row letter and number. */
export interface Seat {
  /** `C7`. */
  id: string;
  row: string;
  number: number;
}

/** A seat on the hall plan of one screening: free or taken. */
export interface HallSeat extends Seat {
  isTaken: boolean;
}

export interface SeatRow {
  row: string;
  seats: HallSeat[];
}

/** A bought ticket: what, where, when and which seat. */
export interface Ticket {
  id: string;
  show: Show;
  cinema: Cinema;
  showtime: Showtime;
  seat: Seat;
  purchasedAt: number;
}

/** One page of search results, already filtered by genre and sorted. */
export interface SearchPage {
  query: string;
  items: Show[];
  /** 1-based; kept within 1..pageCount. */
  page: number;
  pageCount: number;
  /** All results of the query, before the genre filter. */
  total: number;
  /** Genres of all results of the query, sorted. */
  genres: string[];
}
