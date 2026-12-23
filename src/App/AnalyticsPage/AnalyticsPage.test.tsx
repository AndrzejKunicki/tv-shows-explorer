import { MemoryRouter } from 'react-router';
import { AnalyticsPage } from './AnalyticsPage';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));
vi.mock('./AdminKeyForm/AdminKeyForm', () => ({
  AdminKeyForm: ({ error }: { error: string | null }) => <form aria-label="key">key form {error}</form>,
}));
vi.mock('./AnalyticsReport/AnalyticsReport', () => ({ AnalyticsReport: () => <div>report</div> }));

const presenter = {
  isChecking: false,
  isLocked: false,
  isUnlocking: false,
  keyError: null,
  subjects: null,
  isRefreshing: false,
  refreshError: null,
  handleUnlock: vi.fn(),
  handleRefresh: vi.fn(),
};
const renderPage = () =>
  render(
    <MemoryRouter>
      <AnalyticsPage />
    </MemoryRouter>,
  );

describe('AnalyticsPage', () => {
  it('asks for the admin key while the analytics are locked', () => {
    vi.mocked(usePresenter).mockReturnValue({ ...presenter, isLocked: true, keyError: 'Wrong admin key' });
    renderPage();

    expect(screen.getByRole('heading', { name: 'Analytics' })).toBeTruthy();
    expect(screen.getByRole('form', { name: 'key' }).textContent).toBe('key form Wrong admin key');
    expect(screen.queryByText('report')).toBeNull();
    expect(screen.getByRole('link', { name: '← Back to search' }).getAttribute('href')).toBe('/');
  });

  it('shows the report once the key opened it', () => {
    vi.mocked(usePresenter).mockReturnValue({ ...presenter, subjects: { users: [], guests: null } });
    renderPage();

    expect(screen.getByText('report')).toBeTruthy();
    expect(screen.queryByRole('form')).toBeNull();
  });

  it('says it is loading while it checks a key given before', () => {
    vi.mocked(usePresenter).mockReturnValue({ ...presenter, isChecking: true });
    renderPage();

    expect(screen.getByText('Loading…')).toBeTruthy();
  });
});
