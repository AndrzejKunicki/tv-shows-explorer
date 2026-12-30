import { buildLoginState, readReturnTo } from './returnTo';

describe('buildLoginState', () => {
  it('keeps the path to come back to', () => {
    expect(buildLoginState('/tickets')).toEqual({ returnTo: '/tickets' });
  });
});

describe('readReturnTo', () => {
  it('reads a path of the app', () => {
    expect(readReturnTo(buildLoginState('/buy-ticket/7/cinema'))).toBe('/buy-ticket/7/cinema');
  });

  it('gives null without a path to come back to', () => {
    expect(readReturnTo(null)).toBeNull();
    expect(readReturnTo(undefined)).toBeNull();
    expect(readReturnTo({})).toBeNull();
    expect(readReturnTo({ returnTo: 42 })).toBeNull();
  });

  it('does not lead out of the app', () => {
    expect(readReturnTo({ returnTo: '//evil.example' })).toBeNull();
    expect(readReturnTo({ returnTo: 'https://evil.example' })).toBeNull();
  });
});
