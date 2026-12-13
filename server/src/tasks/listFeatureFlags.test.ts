import { featureFlagStorage } from '#src/storage/featureFlags.ts';
import { listFeatureFlags } from './listFeatureFlags.ts';

describe('listFeatureFlags', () => {
  it('returns the current value of every flag', () => {
    featureFlagStorage.reset();
    featureFlagStorage.setValue('card-design', 'poster');

    expect(listFeatureFlags()).toEqual({ 'card-design': 'poster' });
  });
});
