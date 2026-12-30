import { makeShow } from '@src/store/shows/testShows';
import { ShowHeader } from './ShowHeader';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));

it('shows the name, the poster and the facts', () => {
  vi.mocked(usePresenter).mockReturnValue({ name: 'Lost', imageUrl: 'lost.jpg', meta: '2004 · Drama' });
  const { container } = render(<ShowHeader show={makeShow(7, [])} />);

  expect(screen.getByRole('heading', { level: 1, name: 'Lost' })).toBeTruthy();
  expect(container.querySelector('img')?.getAttribute('src')).toBe('lost.jpg');
  expect(container.textContent).toContain('2004 · Drama');
});

it('leaves out what the show does not have', () => {
  vi.mocked(usePresenter).mockReturnValue({ name: 'Lost', imageUrl: null, meta: '' });
  const { container } = render(<ShowHeader show={makeShow(7, [])} />);

  expect(container.querySelector('img')).toBeNull();
  expect(container.textContent).toBe('Buy a ticketLost');
});
