import { toShowId } from './toShowId';

it('reads a whole number from 1', () => {
  expect(toShowId('42')).toBe(42);
});

it('gives null for anything else', () => {
  expect(toShowId(undefined)).toBeNull();
  expect(toShowId('abc')).toBeNull();
  expect(toShowId('0')).toBeNull();
  expect(toShowId('1.5')).toBeNull();
});
