import { createFacade } from '@src/store/createFacade';
import { toastsSet } from './toastsSlice';

/** Toasts for tasks: `get()` and `set(fields)` (see `createFacade`). */
export const toastsStore = createFacade((state) => state.toasts, toastsSet);
