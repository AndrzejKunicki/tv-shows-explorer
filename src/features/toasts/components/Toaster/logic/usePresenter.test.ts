import { resetToasts, showToast } from '@src/features/toasts/store/actions';
import { usePresenter } from './usePresenter';

describe('Toaster usePresenter', () => {
  beforeEach(() => resetToasts());

  it('returns the toasts on screen', () => {
    const { result } = renderHook(usePresenter);

    expect(result.current.toasts).toEqual([]);

    act(() => showToast('Saved', 'success'));

    expect(result.current.toasts).toMatchObject([{ message: 'Saved', tone: 'success' }]);
  });
});
