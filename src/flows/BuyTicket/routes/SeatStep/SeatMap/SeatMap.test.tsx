import { makeSeatRow } from '@src/api/testTickets';
import { SeatMap } from './SeatMap';

vi.mock('./SeatRow/SeatRow', () => ({ SeatRow: ({ row }: { row: string }) => <div>row {row}</div> }));

it('shows the screen, the rows in order and the legend', () => {
  const { container } = render(<SeatMap rows={[makeSeatRow('A', 2), makeSeatRow('B', 2)]} />);

  expect(container.textContent).toContain('Screenrow Arow B');
  expect(screen.getByRole('list', { name: 'Legend' }).textContent).toBe('FreeTakenYour seat');
});
