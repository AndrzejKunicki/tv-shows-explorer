import { testCinema, testSeat, testShowtime } from '@src/api/testTickets';
import { makeShow } from '@src/store/shows/testShows';
import { usePresenter } from './usePresenter';

it('prepares the texts of the ticket', () => {
  const show = { ...makeShow(7, []), image: { medium: 'm.jpg', original: 'o.jpg' } };
  const { result } = renderHook(() =>
    usePresenter({ show, cinema: testCinema, showtime: testShowtime, seat: testSeat }),
  );

  expect(result.current).toEqual({
    name: 'Show 7',
    imageUrl: 'm.jpg',
    cinemaName: 'Luna',
    address: '28 Main Street',
    day: 'Mon, 7 Jan',
    time: '19:30',
    seatLabel: 'Row C, seat 4',
  });
});
