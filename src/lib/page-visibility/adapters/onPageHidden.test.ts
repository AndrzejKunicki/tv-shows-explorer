import { onPageHidden } from './onPageHidden';

const setVisibility = (state: DocumentVisibilityState) => {
  Object.defineProperty(document, 'visibilityState', { configurable: true, value: state });
  document.dispatchEvent(new Event('visibilitychange'));
};

describe('onPageHidden', () => {
  afterEach(() => {
    setVisibility('visible');
  });

  it('calls back only when the page gets hidden, until unsubscribed', () => {
    const callback = vi.fn();
    const unsubscribe = onPageHidden(callback);

    setVisibility('hidden');
    setVisibility('visible');

    expect(callback).toHaveBeenCalledTimes(1);

    unsubscribe();
    setVisibility('hidden');

    expect(callback).toHaveBeenCalledTimes(1);
  });
});
