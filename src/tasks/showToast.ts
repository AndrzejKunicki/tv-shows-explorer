import { nanoid } from '@reduxjs/toolkit';
import { toastsStore } from '@src/store/toasts/toastsStore';
import type { ToastTone } from '@src/store/toasts/toastsSlice';

/** Shows a short notification in the corner, after the ones already shown. */
export const showToast = (message: string, tone: ToastTone) => {
  const toast = { id: nanoid(), message, tone };
  const items = [...toastsStore.get().items, toast];
  toastsStore.set({ items });
};
