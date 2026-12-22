import { SESSION_ENDED } from '@src/tasks/endSession';
import type { TaskResult } from '@src/tasks/types';

/** The toggle result as a toast text: `data` tells whether the show is a favorite now. */
export const buildToastMessage = (name: string, result: TaskResult<boolean>) => {
  if (result.error === SESSION_ENDED) {
    return 'Your session has ended. Log in again';
  }
  if (result.error !== undefined) {
    return `Could not update favorites: ${result.error}`;
  }

  return result.data ? `"${name}" added to favorites` : `"${name}" removed from favorites`;
};
