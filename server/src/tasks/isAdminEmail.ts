/**
 * The admins' emails: ADMIN_EMAILS on the server (comma separated), locally admin@example.com.
 * Logging in needs no password, so being an admin only shows the way to the analytics:
 * reading them still needs the admin key.
 */
const ADMIN_EMAILS = (process.env.ADMIN_EMAILS ?? 'admin@example.com')
  .split(',')
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

/** Whether the (already lower-cased) email is an admin's. */
export const isAdminEmail = (email: string, adminEmails = ADMIN_EMAILS) => adminEmails.includes(email);
