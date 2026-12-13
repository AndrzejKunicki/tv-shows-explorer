import { getVisibilityState, subscribeToVisibility } from './pageVisibility';

const setVisibility = (state: DocumentVisibilityState) => {
  Object.defineProperty(document, 'visibilityState', { configurable: true, value: state });
  document.dispatchEvent(new Event('visibilitychange'));
};

describe('page visibility core', () => {
  afterEach(() => {
    setVisibility('visible');
  });

  it('reads the visibility and reports its changes until unsubscribed', () => {
    const onChange = vi.fn();
    const unsubscribe = subscribeToVisibility(onChange);

    setVisibility('hidden');

    expect(getVisibilityState()).toBe('hidden');
    expect(onChange).toHaveBeenCalledTimes(1);

    unsubscribe();
    setVisibility('visible');

    expect(onChange).toHaveBeenCalledTimes(1);
  });
});
