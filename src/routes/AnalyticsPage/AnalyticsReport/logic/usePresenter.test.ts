import { loadAnalyticsHistory } from './tasks/loadAnalyticsHistory';
import { usePresenter } from './usePresenter';

const VISITOR_ID = '7c09ba36-6e84-421f-b608-cd8749e953fa';
const SECOND_VISITOR_ID = '5b3556b9-ed82-4a4b-986a-d0eba3c9ad7c';

vi.mock('./tasks/loadAnalyticsHistory', () => ({ loadAnalyticsHistory: vi.fn() }));
const loadMock = vi.mocked(loadAnalyticsHistory);

const subject = { eventCount: 1, visitorCount: 1, lastSeenAt: 0 };
const subjects = { users: [{ id: 'ann@x.io', ...subject }], guests: { id: 'guests', ...subject } };
const session = (visitorId: string) => ({ visitorId, startedAt: 0, endedAt: 0, events: [] });
const renderReport = (onRefresh = vi.fn().mockResolvedValue(undefined), isRefreshing = false) =>
  renderHook(() => usePresenter({ subjects, isRefreshing, refreshError: null, onRefresh }));

beforeEach(() => loadMock.mockReset());

it('loads the history of the chosen subject', async () => {
  loadMock.mockResolvedValue({ data: [session(VISITOR_ID)] });
  const { result } = renderReport();

  expect(result.current.historyStatus).toBe('idle');

  await act(async () => result.current.handleSelect('guests'));

  expect(loadMock).toHaveBeenCalledWith('guests');
  expect(result.current).toMatchObject({ selectedId: 'guests', isGuests: true, historyStatus: 'ready' });
  expect(result.current.sessions).toEqual([session(VISITOR_ID)]);
});

it('shows the error of a failed history', async () => {
  loadMock.mockResolvedValue({ error: 'No analytics for this user' });
  const { result } = renderReport();

  await act(async () => result.current.handleSelect('ann@x.io'));

  expect(result.current).toMatchObject({ historyStatus: 'failed', historyError: 'No analytics for this user', isGuests: false });
});

it('keeps only the history of the last chosen subject', async () => {
  let answerFirst = (_value: { data: ReturnType<typeof session>[] }) => {};
  loadMock.mockReturnValueOnce(new Promise((resolve) => (answerFirst = resolve)));
  loadMock.mockResolvedValueOnce({ data: [session(SECOND_VISITOR_ID)] });
  const { result } = renderReport();

  act(() => result.current.handleSelect('guests'));
  await act(async () => result.current.handleSelect('ann@x.io'));
  await act(async () => answerFirst({ data: [session('first')] }));

  expect(result.current.sessions).toEqual([session(SECOND_VISITOR_ID)]);
});

it('refreshes the list and then the open history, but not twice at once', async () => {
  loadMock.mockResolvedValue({ data: [] });
  const onRefresh = vi.fn().mockResolvedValue(undefined);
  const { result } = renderReport(onRefresh);
  await act(async () => result.current.handleSelect('guests'));

  await act(async () => result.current.handleRefresh());

  expect(onRefresh).toHaveBeenCalledTimes(1);
  expect(loadMock).toHaveBeenCalledTimes(2);

  const busy = renderReport(onRefresh, true);
  await act(async () => busy.result.current.handleRefresh());

  expect(onRefresh).toHaveBeenCalledTimes(1);
  expect(busy.result.current.refreshLabel).toBe('Refreshing…');
});
