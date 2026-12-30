import { SessionTimeline } from './SessionTimeline';
import { usePresenter } from './logic/usePresenter';

const VISIT_KEY = 'd32a5bae-f5e7-4670-abc2-b87b51541679';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));
const usePresenterMock = vi.mocked(usePresenter);

const props = { sessions: null, status: 'ready' as const, error: null, isGuests: false };
const EVENT_KEY = '48130428-509f-41b6-aa88-f2a3adb09471';
const visit = {
  key: VISIT_KEY,
  title: '23 Dec 2026, 14:02:05 – 14:20:05',
  meta: 'Browser 3f9a1c',
  events: [{ key: EVENT_KEY, time: '14:02:05', text: 'Opened the search page', kind: 'page' as const }],
};

it('shows each visit with its events in order', () => {
  usePresenterMock.mockReturnValue({ message: null, isError: false, visits: [visit] });
  render(<SessionTimeline {...props} />);

  expect(screen.getByRole('heading', { name: visit.title })).toBeTruthy();
  expect(screen.getByText('Browser 3f9a1c')).toBeTruthy();
  expect(screen.getByRole('listitem').textContent).toBe('14:02:05Opened the search page');
  expect(usePresenterMock).toHaveBeenCalledWith(props);
});

it('shows an error as an alert', () => {
  usePresenterMock.mockReturnValue({ message: 'Could not load the history: offline', isError: true, visits: [] });
  render(<SessionTimeline {...props} />);

  expect(screen.getByRole('alert').textContent).toBe('Could not load the history: offline');
});
