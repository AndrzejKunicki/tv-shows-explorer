/**
 * The admin key for reading analytics. Like the session token, it is a detail of talking to the server and lives
 * only here. Kept in memory only, never in the browser storage: it opens the emails and searches of everyone,
 * so it is typed again after a reload.
 */
let adminKey: string | null = null;

export const hasAdminKey = () => adminKey !== null;

export const getAdminKey = () => adminKey;

export const saveAdminKey = (key: string) => {
  adminKey = key;
};

export const clearAdminKey = () => {
  adminKey = null;
};
