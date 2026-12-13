import { checkServerHealth } from '@src/api/healthApi';
import type { TaskResult } from '@src/tasks/types';

/** One health request waits at most this long; a sleeping server is then asked again. */
export const HEALTH_TIMEOUT_MS = 10_000;
/** The pause before asking again after a failed request. */
export const RETRY_DELAY_MS = 2000;
/** After this long the server is considered not to wake up at all. */
export const WAKE_DEADLINE_MS = 90_000;

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Waits until the server answers. The free hosting puts it to sleep after a break, and the first answer then
 * takes up to about a minute. Asks again and again until the server is up or the deadline has passed.
 */
export const wakeUpServer = async (now: () => number = Date.now): Promise<TaskResult> => {
  const deadline = now() + WAKE_DEADLINE_MS;

  while (now() < deadline) {
    try {
      await checkServerHealth(HEALTH_TIMEOUT_MS);

      return {};
    } catch {
      // Not up yet (still waking, or the request timed out): ask again in a moment
      await pause(RETRY_DELAY_MS);
    }
  }

  return { error: 'The server did not wake up' };
};
