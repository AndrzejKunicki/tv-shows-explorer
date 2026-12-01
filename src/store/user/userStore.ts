import { createFacade } from '@src/store/createFacade';
import { userSet } from './userSlice';

/** The current user for tasks: `get()` and `set(fields)` (see `createFacade`). */
export const userStore = createFacade((state) => state.user, userSet);
