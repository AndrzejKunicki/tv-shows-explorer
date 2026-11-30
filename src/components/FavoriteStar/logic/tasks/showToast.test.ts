import { toastsStore } from '@src/store/toasts/toastsStore';
import { showToast } from './showToast';

vi.mock('@src/store/toasts/toastsStore', () => ({ toastsStore: { get: vi.fn(), set: vi.fn() } }));
const store = vi.mocked(toastsStore);

describe('showToast', () => {
  it('adds the toast after the ones already shown, with a unique id', () => {
    const shown = { id: 'a', message: 'First', tone: 'success' as const };
    store.get.mockReturnValue({ items: [shown] });

    showToast('Could not update favorites', 'error');

    const { items } = store.set.mock.calls[0][0];
    expect(items).toEqual([shown, { id: expect.any(String), message: 'Could not update favorites', tone: 'error' }]);
    expect(items?.[1].id).not.toBe('a');
  });
});
