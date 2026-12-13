import { useSyncExternalStore } from 'react';
import { getVisibilityState, subscribeToVisibility } from '@src/lib/page-visibility/core/pageVisibility';

const isPageVisible = () => getVisibilityState() === 'visible';

/** Whether the page is shown now; the component re-renders when it is shown or hidden. */
export const usePageVisibility = (): boolean => useSyncExternalStore(subscribeToVisibility, isPageVisible);
