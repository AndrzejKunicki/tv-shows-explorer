/**
 * The admin password (changing feature flags, reading analytics): ADMIN_KEY on the server
 * (FEATURE_FLAGS_KEY, its older name, still works), locally "admin".
 */
const ADMIN_KEY = process.env.ADMIN_KEY ?? process.env.FEATURE_FLAGS_KEY ?? 'admin';

/** Whether the key is the admin password. */
export const isAdminKey = (key: string | undefined, adminKey = ADMIN_KEY) => key === adminKey;
