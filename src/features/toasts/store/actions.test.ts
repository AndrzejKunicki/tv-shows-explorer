import { hideToast, resetToasts, showToast } from './actions';
import { toastsStore } from './store';

const items = () => toastsStore.get().items;

describe('toast actions', () => {
  beforeEach(() => resetToasts());

  it('adds a toast after the ones already shown, each with its own id', () => {
    showToast('First', 'success');
    showToast('Could not update favorites', 'error');

    expect(items()).toMatchObject([
      { message: 'First', tone: 'success' },
      { message: 'Could not update favorites', tone: 'error' },
    ]);
    expect(items()[0].id).not.toBe(items()[1].id);
  });

  it('hides only the toast with the id, and all of them at once', () => {
    showToast('First', 'success');
    showToast('Second', 'error');

    hideToast(items()[0].id);

    expect(items()).toMatchObject([{ message: 'Second' }]);

    resetToasts();

    expect(items()).toEqual([]);
  });
});
