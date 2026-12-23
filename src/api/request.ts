import { clearToken, getToken } from './token';

/**
 * Our backend (see `server/`). Locally it is empty: the client calls /api/... and Vite proxies it to the
 * local server; the production build gets the server address from `VITE_API_URL`.
 */
const API_URL = import.meta.env.VITE_API_URL ?? '';

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  /** Sent as JSON. */
  body?: unknown;
  signal?: AbortSignal;
  /** The session token to send instead of the saved one (to end an old session after switching users). */
  token?: string | null;
  /** Lets the request finish after the page is closed (analytics sent on leaving). */
  keepalive?: boolean;
  /** More headers, e.g. the admin key for reading analytics. */
  headers?: Record<string, string>;
}

/** A failed answer of our backend: the server's message and the HTTP status. */
export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/** Whether a request was aborted on purpose (a newer request replaced it): this is not a failure. */
export const isAbortError = (error: unknown) => error instanceof DOMException && error.name === 'AbortError';

/** Whether the server has no live session for us (never logged in, logged out, or it restarted). */
export const isUnauthorized = (error: unknown) => error instanceof ApiError && error.status === 401;

/**
 * Calls the backend and returns the JSON body; throws `ApiError` with the server's message on failure.
 * Sends the session token when there is one.
 */
export const request = async <T>(path: string, options: RequestOptions = {}): Promise<T> => {
  const { method = 'GET', body, signal, keepalive } = options;
  const token = options.token === undefined ? getToken() : options.token;
  const headers: Record<string, string> = { ...options.headers };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  const json = body === undefined ? undefined : JSON.stringify(body);
  const init: RequestInit = { method, headers, body: json, signal };
  if (keepalive) {
    init.keepalive = true;
  }
  const response = await fetch(`${API_URL}${path}`, init);

  if (!response.ok) {
    // The server has forgotten this session, so the saved token is of no use. Only when it is still the token
    // of this request: an old answer must not undo a newer login
    if (response.status === 401 && getToken() === token) {
      clearToken();
    }
    const error: { error?: string } = await response.json().catch(() => ({}));
    throw new ApiError(error.error ?? `API error: ${response.status}`, response.status);
  }

  // 204 No Content (e.g. after DELETE) has no body
  const data = response.status === 204 ? undefined : await response.json();

  return data as T;
};
