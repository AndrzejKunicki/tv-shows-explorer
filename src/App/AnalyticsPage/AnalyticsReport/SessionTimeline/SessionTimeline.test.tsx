import { SessionTimeline } from './SessionTimeline';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));
const usePresenterMock = vi.mocked(usePresenter);

const props = { sessions: null, status: 'ready' as const, error: null, isGuests: false };
const visit = {
  key: 'v1',
  title: '23 Dec 2026, 14:02:05 – 14:20:05',
  meta: 'Browser 3f9a1c',
  events: [{ key: 'e1', time: '14:02:05', text: 'Opened the search page', kind: 'page' as const }],
};

describe('SessionTimeline', () => {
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
});
