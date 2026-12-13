/** Whether the browser shows the page: `visible`, or `hidden` (another tab, minimized window). */
export const getVisibilityState = (): DocumentVisibilityState => document.visibilityState;

/** Calls `onChange` whenever the page is shown or hidden; returns the unsubscribe function. */
export const subscribeToVisibility = (onChange: () => void) => {
  document.addEventListener('visibilitychange', onChange);

  return () => document.removeEventListener('visibilitychange', onChange);
};
