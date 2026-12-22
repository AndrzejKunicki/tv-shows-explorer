/** Waits `ms` milliseconds: `await pause(2000)`. */
export const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
