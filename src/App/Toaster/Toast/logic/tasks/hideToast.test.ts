import { toastsStore } from '@src/store/toasts/toastsStore';
import { hideToast } from './hideToast';

vi.mock('@src/store/toasts/toastsStore', () => ({ toastsStore: { get: vi.fn(), set: vi.fn() } }));
const store = vi.mocked(toastsStore);

describe('hideToast', () => {
  it('removes only the toast with the id', () => {
    const first = { id: 'a', message: 'First', tone: 'success' as const };
    const second = { id: 'b', message: 'Second', tone: 'error' as const };
    store.get.mockReturnValue({ items: [first, second] });

    hideToast('a');

    expect(store.set).toHaveBeenCalledWith({ items: [second] });
  });
});
