import { parseCorsOrigin } from './parseCorsOrigin.ts';

describe('parseCorsOrigin', () => {
  it('allows any origin without a setting', () => {
    expect(parseCorsOrigin(undefined)).toBe(true);
    expect(parseCorsOrigin(' ')).toBe(true);
  });

  it('takes several addresses, and * as one part of a host name', () => {
    const [site, previews] = parseCorsOrigin('https://app.netlify.app, https://*--app.netlify.app') as [string, RegExp];

    expect(site).toBe('https://app.netlify.app');
    expect(previews.test('https://deploy-preview-33--app.netlify.app')).toBe(true);
    expect(previews.test('https://evil.com/--app.netlify.app')).toBe(false);
    expect(previews.test('https://xapp.netlify.app')).toBe(false);
  });
});
