import { loadAnalyticsSubjects, WRONG_ADMIN_KEY } from './tasks/loadAnalyticsSubjects';
import { unlockAnalytics } from './tasks/unlockAnalytics';
import { usePresenter } from './usePresenter';

vi.mock('./tasks/loadAnalyticsSubjects', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  loadAnalyticsSubjects: vi.fn(),
}));
vi.mock('./tasks/unlockAnalytics', () => ({ unlockAnalytics: vi.fn() }));
const loadMock = vi.mocked(loadAnalyticsSubjects);

const subjects = { users: [], guests: null };
const newer = { users: [{ id: 'ann@x.io', eventCount: 1, visitorCount: 1, lastSeenAt: 0 }], guests: null };

const renderPage = async () => {
  const rendered = renderHook(usePresenter);
  await act(async () => {});

  return rendered;
};

describe('AnalyticsPage usePresenter', () => {
  beforeEach(() => loadMock.mockReset());

  it('asks for the key when none is given, and opens the report with a good one', async () => {
    loadMock.mockResolvedValue({ data: null });
    vi.mocked(unlockAnalytics).mockResolvedValueOnce({ error: WRONG_ADMIN_KEY }).mockResolvedValueOnce({ data: subjects });
    const { result } = await renderPage();

    expect(result.current).toMatchObject({ isChecking: false, isLocked: true, keyError: null, subjects: null });

    await act(() => result.current.handleUnlock('guess'));

    expect(result.current).toMatchObject({ isLocked: true, keyError: WRONG_ADMIN_KEY });

    await act(() => result.current.handleUnlock('secret'));

    expect(result.current).toMatchObject({ isLocked: false, keyError: null, subjects });
  });

  it('opens the report at once with the key given before', async () => {
    loadMock.mockResolvedValue({ data: subjects });
    const { result } = await renderPage();

    expect(result.current).toMatchObject({ isLocked: false, subjects });
  });

  it('refreshes the list, keeps the old one on an error and closes on a refused key', async () => {
    loadMock.mockResolvedValueOnce({ data: subjects }).mockResolvedValueOnce({ data: newer });
    const { result } = await renderPage();

    await act(() => result.current.handleRefresh());

    expect(result.current).toMatchObject({ subjects: newer, refreshError: null, isRefreshing: false });

    loadMock.mockResolvedValueOnce({ error: 'offline' });
    await act(() => result.current.handleRefresh());

    expect(result.current).toMatchObject({ subjects: newer, refreshError: 'offline' });

    loadMock.mockResolvedValueOnce({ error: WRONG_ADMIN_KEY });
    await act(() => result.current.handleRefresh());

    expect(result.current).toMatchObject({ isLocked: true, keyError: WRONG_ADMIN_KEY, subjects: null });
  });
});
