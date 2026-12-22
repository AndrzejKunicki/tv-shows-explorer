import { getCenter } from './getCenter';

describe('getCenter', () => {
  it('returns the middle point of the box', () => {
    expect(getCenter({ left: 10, top: 20, width: 40, height: 60 } as DOMRect)).toEqual({ x: 30, y: 50 });
  });
});
