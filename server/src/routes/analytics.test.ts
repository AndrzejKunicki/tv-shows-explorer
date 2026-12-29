import { getAnalyticsHistory } from '#src/tasks/getAnalyticsHistory.ts';
import { listAnalyticsSubjects } from '#src/tasks/listAnalyticsSubjects.ts';
import { recordAnalyticsEvents } from '#src/tasks/recordAnalyticsEvents.ts';
import { tokenStorage } from '#src/storage/token.ts';
import { request } from '#src/testServer.ts';

const VISITOR_ID = '5ee48b9d-2d57-4e05-9d53-8778d951a213';
const TOKEN = '866f5bf6-55ea-494a-959a-be91190432c1';
const OLD_TOKEN = '2c6b82d8-80bc-454e-aca6-eb75a1e7c325';

vi.mock('#src/tasks/getAnalyticsHistory.ts', () => ({ getAnalyticsHistory: vi.fn() }));
vi.mock('#src/tasks/listAnalyticsSubjects.ts', () => ({ listAnalyticsSubjects: vi.fn() }));
vi.mock('#src/tasks/recordAnalyticsEvents.ts', () => ({ recordAnalyticsEvents: vi.fn() }));

const batch = { visitorId: VISITOR_ID, sentAt: 2, events: [{ name: 'page_viewed', at: 1, props: {}, flags: {} }] };
const post = (body: unknown, headers: Record<string, string> = {}) =>
  request('/api/analytics/events', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
  });
const asAdmin = { headers: { 'X-Admin-Key': 'admin' } };

beforeEach(() => {
  tokenStorage.clear();
  tokenStorage.save(TOKEN, 'ann@x.io');
  vi.clearAllMocks();
});

it('POST /events saves the batch under the session user', async () => {
  const response = await post(batch, { Authorization: `Bearer ${TOKEN}` });

  expect(response.status).toBe(204);
  expect(recordAnalyticsEvents).toHaveBeenCalledWith('ann@x.io', batch);
});

it('POST /events saves a guest batch, even with a forgotten token, without 401', async () => {
  const guest = await post(batch);
  const forgotten = await post(batch, { Authorization: `Bearer ${OLD_TOKEN}` });

  expect([guest.status, forgotten.status]).toEqual([204, 204]);
  expect(vi.mocked(recordAnalyticsEvents).mock.calls.map(([email]) => email)).toEqual([undefined, undefined]);
});

it('POST /events answers 400 for a bad batch', async () => {
  const response = await post({ visitorId: VISITOR_ID });

  expect(response.status).toBe(400);
  expect(recordAnalyticsEvents).not.toHaveBeenCalled();
});

it('GET /subjects lists users for the admin, without a cache', async () => {
  vi.mocked(listAnalyticsSubjects).mockReturnValue({ users: [], guests: null });
  const response = await request('/api/analytics/subjects', asAdmin);

  expect(response.status).toBe(200);
  expect(response.body).toEqual({ users: [], guests: null });
  expect(response.headers.get('cache-control')).toBe('no-store');
});

it('GET /subjects/:id/events gives the sessions of the user, 404 for an unknown one', async () => {
  vi.mocked(getAnalyticsHistory).mockReturnValueOnce([]).mockReturnValueOnce(undefined);
  const known = await request('/api/analytics/subjects/ann%40x.io/events', asAdmin);
  const unknown = await request('/api/analytics/subjects/bob%40x.io/events', asAdmin);

  expect(known.body).toEqual({ sessions: [] });
  expect(getAnalyticsHistory).toHaveBeenCalledWith('ann@x.io');
  expect(unknown.status).toBe(404);
});

it('answers 403 to reading without the admin key', async () => {
  const list = await request('/api/analytics/subjects');
  const history = await request('/api/analytics/subjects/guests/events', { headers: { 'X-Admin-Key': 'x' } });

  expect([list.status, history.status]).toEqual([403, 403]);
  expect(getAnalyticsHistory).not.toHaveBeenCalled();
});
