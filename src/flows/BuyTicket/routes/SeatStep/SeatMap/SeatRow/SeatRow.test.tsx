import { makeSeatRow } from '@src/api/testTickets';
import { SeatRow } from './SeatRow';

vi.mock('./Seat/Seat', () => ({ Seat: ({ seat }: { seat: { id: string } }) => <button>{seat.id}</button> }));

it('shows the seats of the row between its letters', () => {
  const { row, seats } = makeSeatRow('B', 3);
  render(<SeatRow row={row} seats={seats} />);

  const group = screen.getByRole('group', { name: 'Row B' });

  expect(group.textContent).toBe('BB1B2B3B');
});
