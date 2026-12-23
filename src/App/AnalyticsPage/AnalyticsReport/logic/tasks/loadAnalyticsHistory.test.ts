import { fetchAnalyticsHistory } from '@src/api/analyticsReportApi';
import { loadAnalyticsHistory } from './loadAnalyticsHistory';

vi.mock('@src/api/analyticsReportApi', () => ({ fetchAnalyticsHistory: vi.fn() }));

describe('loadAnalyticsHistory', () => {
  it('gives the visits of the subject', async () => {
    vi.mocked(fetchAnalyticsHistory).mockResolvedValue([]);

    expect(await loadAnalyticsHistory('ann@x.io')).toEqual({ data: [] });
    expect(fetchAnalyticsHistory).toHaveBeenCalledWith('ann@x.io');
  });

  it('gives the error', async () => {
    vi.mocked(fetchAnalyticsHistory).mockRejectedValue(new Error('No analytics for this user'));

    expect(await loadAnalyticsHistory('bob@x.io')).toEqual({ error: 'No analytics for this user' });
  });
});
