import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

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

const toastsSlice = createSlice({
  name: 'toasts',
  initialState,
  reducers: {
    // The only write: assigns the given fields as they are
    toastsSet: (state, action: PayloadAction<Partial<ToastsState>>) => {
      Object.assign(state, action.payload);
    },
  },
});

export const { toastsSet } = toastsSlice.actions;
export const toastsReducer = toastsSlice.reducer;
