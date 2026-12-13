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
 * takes up to about a minute. Asks again and again until the server is up or the deadline has passed (a request
 * never runs past the deadline). `isCancelled` stops the asking, e.g. when the screen that waits is gone.
 */
export const wakeUpServer = async (
  isCancelled: () => boolean = () => false,
  now: () => number = Date.now,
): Promise<TaskResult> => {
  const deadline = now() + WAKE_DEADLINE_MS;

  while (now() < deadline && !isCancelled()) {
    try {
      const timeoutMs = Math.min(HEALTH_TIMEOUT_MS, deadline - now());
      await checkServerHealth(timeoutMs);

      return {};
    } catch {
      // Not up yet (still waking, or the request timed out): ask again in a moment, if there is time left
      const hasTimeLeft = now() + RETRY_DELAY_MS < deadline;
      if (!hasTimeLeft) {
        break;
      }

      await pause(RETRY_DELAY_MS);
    }
  }

  return { error: 'The server did not wake up' };
};
