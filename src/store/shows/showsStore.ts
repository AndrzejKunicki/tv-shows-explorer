import { createFacade } from '@src/store/createFacade';
import { showsSet } from './showsSlice';

/** Search data for tasks: `get()` and `set(fields)` (see `createFacade`). */
export const showsStore = createFacade((state) => state.shows, showsSet);
