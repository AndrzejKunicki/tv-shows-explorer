import { resetToasts, showToast } from './actions';
import { getToasts, useToasts } from './selectors';

describe('toast selectors', () => {
  beforeEach(() => resetToasts());

  it('give the toasts, and useToasts redraws when they change', () => {
    const { result } = renderHook(useToasts);

    expect(result.current).toEqual([]);

    act(() => showToast('Saved', 'success'));

    expect(result.current).toMatchObject([{ message: 'Saved', tone: 'success' }]);
    expect(getToasts()).toBe(result.current);
  });
});
