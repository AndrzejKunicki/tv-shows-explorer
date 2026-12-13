import { getBrowserStorage } from './browserStorage';

describe('getBrowserStorage', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns the localStorage of the page', () => {
    expect(getBrowserStorage()).toBe(window.localStorage);
  });

  it('returns null when the browser does not let the page use it', () => {
    vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => {
      throw new DOMException('denied', 'SecurityError');
    });

    expect(getBrowserStorage()).toBeNull();
  });
});
