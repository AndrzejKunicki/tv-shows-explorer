import { requestLogout } from '@src/api/authApi';
import { endSession } from '@src/tasks/endSession';
import { logOut } from './logOut';

vi.mock('@src/api/authApi', () => ({ requestLogout: vi.fn() }));
vi.mock('@src/tasks/endSession', () => ({ endSession: vi.fn() }));

describe('logOut', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('ends the session on the server and here', async () => {
    vi.mocked(requestLogout).mockResolvedValue(undefined);

    await logOut();

    expect(requestLogout).toHaveBeenCalledTimes(1);
    expect(endSession).toHaveBeenCalledTimes(1);
  });

  it('ends the session here even when the server cannot be reached', async () => {
    vi.mocked(requestLogout).mockRejectedValue(new Error('offline'));

    await logOut();

    expect(endSession).toHaveBeenCalledTimes(1);
  });
});
