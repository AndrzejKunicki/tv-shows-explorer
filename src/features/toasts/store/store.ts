import { createSmallStore } from '@src/store/createSmallStore';

export type ToastTone = 'success' | 'error';

export interface Toast {
  id: string;
  message: string;
  tone: ToastTone;
}

/** Short notifications shown in the corner; any part of the app can show one, the Toaster displays them. */
export interface ToastsState {
  items: Toast[];
}

export const initialState: ToastsState = { items: [] };

/** The feature's own small store (not a part of Redux): only `actions` and `selectors` use it. */
export const toastsStore = createSmallStore(initialState);
