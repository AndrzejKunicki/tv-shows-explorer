import { trackEvent } from '@src/tasks/trackEvent';
import { FOCUS_KEY, useFocusKey } from './useFocusKey';

vi.mock('@src/tasks/trackEvent', () => ({ trackEvent: vi.fn() }));

describe('useFocusKey', () => {
  it('focuses the field on the focus key, but not while typing elsewhere', () => {
    const input = document.createElement('input');
    const other = document.createElement('textarea');
    document.body.append(input, other);
    const { unmount } = renderHook(() => useFocusKey({ current: input }));

    fireEvent.keyDown(other, { key: FOCUS_KEY });

    expect(document.activeElement).not.toBe(input);
    expect(trackEvent).not.toHaveBeenCalled();

    fireEvent.keyDown(document.body, { key: FOCUS_KEY });

    expect(document.activeElement).toBe(input);
    expect(trackEvent).toHaveBeenCalledWith('search_focus_key_used', {});
    unmount();
    input.remove();
    other.remove();
  });
});
