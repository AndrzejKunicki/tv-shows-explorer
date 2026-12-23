import { clearAdminKey, hasAdminKey } from '@src/api/adminKey';
import { fetchAnalyticsSubjects } from '@src/api/analyticsReportApi';
import { ApiError } from '@src/api/request';
import { loadAnalyticsSubjects, WRONG_ADMIN_KEY } from './loadAnalyticsSubjects';

vi.mock('@src/api/adminKey', () => ({ hasAdminKey: vi.fn(), clearAdminKey: vi.fn() }));
vi.mock('@src/api/analyticsReportApi', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  fetchAnalyticsSubjects: vi.fn(),
}));

describe('loadAnalyticsSubjects', () => {
  beforeEach(() => {
    vi.mocked(hasAdminKey).mockReturnValue(true);
    vi.mocked(clearAdminKey).mockClear();
  });

  it('gives nothing while there is no admin key', async () => {
    vi.mocked(hasAdminKey).mockReturnValue(false);

    expect(await loadAnalyticsSubjects()).toEqual({ data: null });
    expect(fetchAnalyticsSubjects).not.toHaveBeenCalled();
  });

  it('gives the subjects', async () => {
    vi.mocked(fetchAnalyticsSubjects).mockResolvedValue({ users: [], guests: null });

    expect(await loadAnalyticsSubjects()).toEqual({ data: { users: [], guests: null } });
  });

  it('forgets a refused key', async () => {
    vi.mocked(fetchAnalyticsSubjects).mockRejectedValue(new ApiError('Wrong admin key', 403));

    expect(await loadAnalyticsSubjects()).toEqual({ error: WRONG_ADMIN_KEY });
    expect(clearAdminKey).toHaveBeenCalled();
  });

  it('keeps the key on other errors', async () => {
    vi.mocked(fetchAnalyticsSubjects).mockRejectedValue(new Error('offline'));

    expect(await loadAnalyticsSubjects()).toEqual({ error: 'offline' });
    expect(clearAdminKey).not.toHaveBeenCalled();
  });
});
