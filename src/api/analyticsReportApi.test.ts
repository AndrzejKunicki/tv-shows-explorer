import { clearAdminKey, saveAdminKey } from './adminKey';
import { fetchAnalyticsHistory, fetchAnalyticsSubjects, isForbidden } from './analyticsReportApi';
import { ApiError, request } from './request';

vi.mock('./request', async (importOriginal) => ({ ...(await importOriginal<object>()), request: vi.fn() }));
const requestMock = vi.mocked(request);

describe('analytics report api', () => {
  beforeEach(() => {
    requestMock.mockReset();
    saveAdminKey('secret');
  });

  afterEach(() => clearAdminKey());

  it('reads the subjects with the admin key', async () => {
    requestMock.mockResolvedValue({ users: [], guests: null });

    const subjects = await fetchAnalyticsSubjects();

    expect(requestMock).toHaveBeenCalledWith('/api/analytics/subjects', { headers: { 'X-Admin-Key': 'secret' } });
    expect(subjects).toEqual({ users: [], guests: null });
  });

  it('reads the visits of a subject, with the email encoded in the address', async () => {
    requestMock.mockResolvedValue({ sessions: [] });

    const sessions = await fetchAnalyticsHistory('ann+tv@x.io');

    expect(requestMock.mock.calls[0][0]).toBe('/api/analytics/subjects/ann%2Btv%40x.io/events');
    expect(sessions).toEqual([]);
  });

  it('tells a refused admin key from other errors', () => {
    expect(isForbidden(new ApiError('Wrong admin key', 403))).toBe(true);
    expect(isForbidden(new ApiError('Not found', 404))).toBe(false);
    expect(isForbidden(new Error('offline'))).toBe(false);
  });
});
