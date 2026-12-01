import { requestLogout } from '@src/api/authApi';
import { endSession } from '@src/tasks/endSession';

/** Logs the user out. The session ends here even when the server cannot be reached (the token is dropped). */
export const logOut = async () => {
  try {
    await requestLogout();
  } catch {
    // The server keeps the dead session until it restarts; nothing the user needs to know
  }

  endSession();
};
