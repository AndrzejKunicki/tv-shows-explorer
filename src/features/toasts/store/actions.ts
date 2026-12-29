import { toastsStore, type ToastTone } from './store';

/** Shows a short notification in the corner, after the ones already shown. */
export const showToast = (message: string, tone: ToastTone) => {
  const toast = { id: crypto.randomUUID(), message, tone };
  const items = [...toastsStore.get().items, toast];
  toastsStore.set({ items });
};

/** Hides the toast: after its time on screen, or when the user closes it. */
export const hideToast = (id: string) => {
  const items = toastsStore.get().items.filter((toast) => toast.id !== id);
  toastsStore.set({ items });
};

/** Hides all toasts at once. */
export const resetToasts = () => {
  toastsStore.set({ items: [] });
};
