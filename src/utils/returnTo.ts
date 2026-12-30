/** What a page sends to the login page: where to come back after the login. */
export interface LoginState {
  returnTo: string;
}

/** The login page state that brings the user back to the path after the login. */
export const buildLoginState = (returnTo: string): LoginState => ({ returnTo });

/**
 * Where to go after the login: the path from the login page state, or null. Only a path of this app
 * (`/tickets`, not `//evil.example` or a full address), whatever is in the history state.
 */
export const readReturnTo = (state: unknown): string | null => {
  const value = typeof state === 'object' && state !== null ? (state as Partial<LoginState>).returnTo : undefined;
  const isAppPath = typeof value === 'string' && value.startsWith('/') && !value.startsWith('//');
  const returnTo = isAppPath ? value : null;

  return returnTo;
};
