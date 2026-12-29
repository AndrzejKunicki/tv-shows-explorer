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

let state = initialState;
const listeners = new Set<() => void>();

/**
 * The feature's own small store, not a part of the app's Redux: only `actions` and `selectors` use it,
 * so who shows a toast does not know where the toasts are kept. A write replaces the state with a new object,
 * so React sees the change.
 */
export const toastsStore = {
  get: () => state,
  set: (fields: Partial<ToastsState>) => {
    state = { ...state, ...fields };
    listeners.forEach((listener) => listener());
  },
  subscribe: (listener: () => void) => {
    listeners.add(listener);

    return () => {
      listeners.delete(listener);
    };
  },
};
