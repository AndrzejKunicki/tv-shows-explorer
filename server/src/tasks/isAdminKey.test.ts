import { isAdminKey } from './isAdminKey.ts';

describe('isAdminKey', () => {
  it('accepts only the admin password', () => {
    expect(isAdminKey('secret', 'secret')).toBe(true);
    expect(isAdminKey('admin', 'secret')).toBe(false);
    expect(isAdminKey(undefined, 'secret')).toBe(false);
  });

  it('uses "admin" when no key is configured', () => {
    const isConfigured = process.env.ADMIN_KEY !== undefined || process.env.FEATURE_FLAGS_KEY !== undefined;

    expect(isAdminKey('admin')).toBe(!isConfigured);
  });
});
