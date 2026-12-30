import { onPageHidden } from '@src/lib/page-visibility';
import { ANALYTICS_BATCH_SIZE, ANALYTICS_FLUSH_MS, flushAnalytics, queueAnalyticsEvent } from './analyticsApi';
import { request } from './request';
import { clearToken, saveToken } from './token';

const VISITOR_ID = '1ba0e633-6276-4c0b-835a-429eeb375bea';
const TOKEN = 'b851c2a6-3b8c-43f3-8a34-530be53de800';

vi.mock('./request', () => ({ request: vi.fn() }));
vi.mock('./visitor', () => ({ getVisitorId: () => VISITOR_ID }));
vi.mock('@src/lib/page-visibility', () => ({ onPageHidden: vi.fn() }));
const requestMock = vi.mocked(request);

const event = (name: string) => ({ name, at: 1, props: {}, flags: {} });
const sentEvents = (call: number) => {
  const body = requestMock.mock.calls[call][1]?.body as { events: { name: string }[] } | undefined;

  return body?.events ?? [];
};

beforeEach(() => {
  vi.useFakeTimers();
  requestMock.mockReset().mockResolvedValue(undefined);
});

afterEach(async () => {
  await flushAnalytics();
  clearToken();
  vi.useRealTimers();
});

it('sends the queued events in one batch after a pause, in a request that outlives the page', async () => {
  queueAnalyticsEvent(event('page_viewed'));
  queueAnalyticsEvent(event('search_cleared'));

  expect(requestMock).not.toHaveBeenCalled();

  await vi.advanceTimersByTimeAsync(ANALYTICS_FLUSH_MS);

  expect(requestMock).toHaveBeenCalledTimes(1);
  expect(requestMock.mock.calls[0][0]).toBe('/api/analytics/events');
  expect(requestMock.mock.calls[0][1]).toMatchObject({ method: 'POST', token: null, keepalive: true });
  expect(requestMock.mock.calls[0][1]?.body).toMatchObject({ visitorId: VISITOR_ID, sentAt: expect.any(Number) });
  expect(sentEvents(0).map((item) => item.name)).toEqual(['page_viewed', 'search_cleared']);
});

it('sends at once when the page gets hidden', async () => {
  queueAnalyticsEvent(event('page_viewed'));
  const onHidden = vi.mocked(onPageHidden).mock.calls[0][0];

  onHidden();
  await vi.advanceTimersByTimeAsync(0);

  expect(requestMock).toHaveBeenCalledTimes(1);
});

it('sends a full batch at once', async () => {
  for (let index = 0; index < ANALYTICS_BATCH_SIZE; index += 1) {
    queueAnalyticsEvent(event('search_cleared'));
  }

  await vi.advanceTimersByTimeAsync(0);

  expect(sentEvents(0)).toHaveLength(ANALYTICS_BATCH_SIZE);
});

it('sends the events of each session with its own token (a guest, then a user)', async () => {
  queueAnalyticsEvent(event('page_viewed'));
  saveToken(TOKEN);
  queueAnalyticsEvent(event('login_succeeded'));

  await flushAnalytics();

  expect(requestMock.mock.calls.map(([, options]) => options?.token)).toEqual([null, TOKEN]);
});

it('drops a batch that failed: the user never notices analytics', async () => {
  requestMock.mockRejectedValue(new Error('offline'));
  queueAnalyticsEvent(event('page_viewed'));

  await expect(flushAnalytics()).resolves.toBeUndefined();
  await flushAnalytics();

  expect(requestMock).toHaveBeenCalledTimes(1);
});
