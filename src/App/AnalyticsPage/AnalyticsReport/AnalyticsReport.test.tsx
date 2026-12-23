import { AnalyticsReport } from './AnalyticsReport';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));
vi.mock('./SubjectList/SubjectList', () => ({
  SubjectList: ({ selectedId }: { selectedId: string | null }) => <nav>list {selectedId}</nav>,
}));
vi.mock('./SessionTimeline/SessionTimeline', () => ({
  SessionTimeline: ({ status, isGuests }: { status: string; isGuests: boolean }) => (
    <section>
      timeline {status} {String(isGuests)}
    </section>
  ),
}));

const subjects = { users: [], guests: null };
const presenter = {
  subjects,
  selectedId: 'guests',
  sessions: [],
  historyStatus: 'ready' as const,
  historyError: null,
  isGuests: true,
  isRefreshing: false,
  refreshLabel: 'Refresh',
  refreshError: 'offline',
  handleSelect: vi.fn(),
  handleRefresh: vi.fn(),
};
const props = { subjects, isRefreshing: false, refreshError: null, onRefresh: vi.fn() };

describe('AnalyticsReport', () => {
  it('shows the list, the timeline of the chosen subject and the refresh button', () => {
    vi.mocked(usePresenter).mockReturnValue(presenter);
    render(<AnalyticsReport {...props} />);

    expect(screen.getByRole('navigation').textContent).toBe('list guests');
    expect(screen.getByText('timeline ready true')).toBeTruthy();
    expect(screen.getByRole('alert').textContent).toBe('offline');

    fireEvent.click(screen.getByRole('button', { name: 'Refresh' }));

    expect(presenter.handleRefresh).toHaveBeenCalled();
    expect(usePresenter).toHaveBeenCalledWith(props);
  });
});
