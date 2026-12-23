import { isAdminEmail } from './isAdminEmail.ts';

describe('isAdminEmail', () => {
  it('knows the admins by email', () => {
    expect(isAdminEmail('boss@x.io', ['boss@x.io', 'ann@x.io'])).toBe(true);
    expect(isAdminEmail('bob@x.io', ['boss@x.io'])).toBe(false);
  });

  it('uses admin@example.com when no admins are configured', () => {
    expect(isAdminEmail('admin@example.com')).toBe(process.env.ADMIN_EMAILS === undefined);
  });
});
