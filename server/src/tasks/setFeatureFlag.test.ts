import { featureFlagStorage } from '#src/storage/featureFlags.ts';
import { setFeatureFlag } from './setFeatureFlag.ts';

describe('setFeatureFlag', () => {
  beforeEach(() => {
    featureFlagStorage.reset();
  });

  it('changes a known flag to one of its values with the admin key', () => {
    expect(setFeatureFlag('card-design', 'poster', 'secret', 'secret')).toEqual({
      ok: true,
      name: 'card-design',
      value: 'poster',
    });
    expect(featureFlagStorage.find('card-design')?.value).toBe('poster');
  });

  it('uses "admin" as the admin key when no key is configured', () => {
    const isConfigured = process.env.ADMIN_KEY !== undefined || process.env.FEATURE_FLAGS_KEY !== undefined;

    expect(setFeatureFlag('card-design', 'poster', 'admin').ok).toBe(!isConfigured);
  });

  it('refuses a wrong key, an unknown flag and a value the flag does not have', () => {
    expect(setFeatureFlag('card-design', 'poster', 'guess', 'secret')).toEqual({ ok: false, error: 'forbidden' });
    expect(setFeatureFlag('dark-mode', 'on', 'secret', 'secret')).toEqual({ ok: false, error: 'unknown-flag' });
    expect(setFeatureFlag('card-design', 'huge', 'secret', 'secret')).toEqual({
      ok: false,
      error: 'invalid-value',
      values: ['classic', 'poster'],
    });
    expect(featureFlagStorage.find('card-design')?.value).toBe('classic');
  });
});
