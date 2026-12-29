import { useSyncExternalStore } from 'react';
import { toastsStore } from './store';

/** The toasts on screen, for a presenter: the component redraws when they change. */
export const useToasts = () => useSyncExternalStore(toastsStore.subscribe, () => toastsStore.get().items);

/** The toasts on screen right now, for a plain function. */
export const getToasts = () => toastsStore.get().items;
