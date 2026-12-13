import { getBrowserStorage } from '@src/lib/storage/core/browserStorage';

/*
 * Text kept between visits. Without storage (blocked site data, private mode, a full quota) nothing is kept
 * and nothing fails: reading returns null, writing and removing do nothing. The caller keeps working
 * with what it has in memory.
 */

export const readStoredText = (key: string): string | null => {
  try {
    const text = getBrowserStorage()?.getItem(key) ?? null;

    return text;
  } catch {
    return null;
  }
};

export const writeStoredText = (key: string, text: string) => {
  try {
    getBrowserStorage()?.setItem(key, text);
  } catch {
    // No storage or no room: the value lives only until the page is reloaded
  }
};

export const removeStoredText = (key: string) => {
  try {
    getBrowserStorage()?.removeItem(key);
  } catch {
    // No storage: there is nothing to remove
  }
};
