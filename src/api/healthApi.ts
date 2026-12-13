import { request } from './request';

/**
 * Asks the server whether it is up. A sleeping server (free hosting) answers only once it has woken up,
 * so the request gives up after `timeoutMs` and the caller simply asks again.
 */
export const checkServerHealth = async (timeoutMs: number) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    await request<{ status: string }>('/api/health', { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
};
