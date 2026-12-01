/** Sessions in server memory: token → email. They are lost when the server restarts. */
const session: Record<string, string> = {};

/** Sessions as a small database: named reads and writes, no rules (see the login tasks). */
export const tokenStorage = {
  find: (token: string): string | undefined => session[token],
  save: (token: string, email: string) => {
    session[token] = email;
  },
  remove: (token: string) => {
    delete session[token];
  },
  clear: () => {
    for (const token of Object.keys(session)) {
      delete session[token];
    }
  },
};
