import { getVisitorId, VISITOR_KEY } from './visitor';

describe('getVisitorId', () => {
  afterEach(() => {
    localStorage.clear();
  });

  it('creates an id once and keeps it between visits', () => {
    const first = getVisitorId();

    expect(first).toMatch(/.{8,}/);
    expect(localStorage.getItem(VISITOR_KEY)).toBe(first);
    expect(getVisitorId()).toBe(first);
  });
});
