import { featureFlagStorage } from './featureFlags.ts';

beforeEach(() => {
  featureFlagStorage.reset();
});

it('knows the flags with their values and defaults', () => {
  expect(featureFlagStorage.find('card-design')).toEqual({ values: ['classic', 'poster'], value: 'classic' });
  expect(featureFlagStorage.find('buy-ticket')).toEqual({ values: ['off', 'on'], value: 'off' });
  expect(featureFlagStorage.find('unknown')).toBeUndefined();
});

it('changes a value and goes back to the defaults', () => {
  featureFlagStorage.setValue('card-design', 'poster');

  expect(featureFlagStorage.list()).toContainEqual(['card-design', { values: ['classic', 'poster'], value: 'poster' }]);

  featureFlagStorage.reset();

  expect(featureFlagStorage.find('card-design')?.value).toBe('classic');
});
