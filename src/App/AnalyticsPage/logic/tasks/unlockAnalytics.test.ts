import { saveAdminKey } from '@src/api/adminKey';
import { loadAnalyticsSubjects } from './loadAnalyticsSubjects';
import { unlockAnalytics } from './unlockAnalytics';

vi.mock('@src/api/adminKey', () => ({ saveAdminKey: vi.fn() }));
vi.mock('./loadAnalyticsSubjects', () => ({ loadAnalyticsSubjects: vi.fn() }));

describe('unlockAnalytics', () => {
  it('saves the key and loads the subjects with it', async () => {
    vi.mocked(loadAnalyticsSubjects).mockResolvedValue({ data: { users: [], guests: null } });

    const result = await unlockAnalytics(' secret ');

    expect(saveAdminKey).toHaveBeenCalledWith('secret');
    expect(result).toEqual({ data: { users: [], guests: null } });
  });

  it('asks for a key when the field is empty', async () => {
    vi.mocked(saveAdminKey).mockClear();

    expect(await unlockAnalytics('  ')).toEqual({ error: 'Enter the admin key' });
    expect(saveAdminKey).not.toHaveBeenCalled();
  });
});
