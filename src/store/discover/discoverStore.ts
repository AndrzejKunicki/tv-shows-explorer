import { createFacade } from '@src/store/createFacade';
import { discoverSet } from './discoverSlice';

/** Start page feeds for tasks: `get()` and `set(fields)` (see `createFacade`). */
export const discoverStore = createFacade((state) => state.discover, discoverSet);
