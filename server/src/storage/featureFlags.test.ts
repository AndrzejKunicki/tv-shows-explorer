import { featureFlagStorage } from './featureFlags.ts';

describe('featureFlagStorage', () => {
  beforeEach(() => {
    featureFlagStorage.reset();
  });

  it('knows the card design flag with its values and default', () => {
    expect(featureFlagStorage.find('card-design')).toEqual({ values: ['classic', 'poster'], value: 'classic' });
    expect(featureFlagStorage.find('unknown')).toBeUndefined();
  });

  it('changes a value and goes back to the defaults', () => {
    featureFlagStorage.setValue('card-design', 'poster');

    expect(featureFlagStorage.list()).toEqual([['card-design', { values: ['classic', 'poster'], value: 'poster' }]]);

    featureFlagStorage.reset();

    expect(featureFlagStorage.find('card-design')?.value).toBe('classic');
  });
});
