import { createDataSlice } from '@src/store/createDataSlice';

export type ToastTone = 'success' | 'error';

export interface Toast {
  id: string;
  message: string;
  tone: ToastTone;
}

/** Short notifications shown in the corner; any component can show one, the Toaster displays them. */
export interface ToastsState {
  items: Toast[];
}

export const initialState: ToastsState = { items: [] };

export const { reducer: toastsReducer, set: toastsSet } = createDataSlice('toasts', initialState);
