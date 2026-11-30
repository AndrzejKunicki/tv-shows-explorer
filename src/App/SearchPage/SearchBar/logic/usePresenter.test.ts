import type { ChangeEvent, FormEvent, KeyboardEvent } from 'react';
import { act, fireEvent } from '@testing-library/react';
import { showsSet } from '@src/store/shows/showsSlice';
import { createStore } from '@src/store/store';
import { renderHookWithStore } from '@src/store/testStore';
import { clearSearch } from './tasks/clearSearch';
import { findTypedText } from './tasks/findTypedText';
import { typeQuery } from './tasks/typeQuery';
import { FOCUS_KEY, SEARCH_DEBOUNCE_MS, usePresenter } from './usePresenter';

vi.mock('./tasks/clearSearch', () => ({ clearSearch: vi.fn() }));
vi.mock('./tasks/findTypedText', () => ({ findTypedText: vi.fn() }));
vi.mock('./tasks/typeQuery', () => ({ typeQuery: vi.fn() }));

describe('SearchBar usePresenter', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(typeQuery).mockReturnValue({ hasQueryChanged: true });
  });

  it('shows the text from the store', () => {
    const store = createStore();
    store.dispatch(showsSet({ draft: 'lost' }));

    const { result } = renderHookWithStore(usePresenter, store);

    expect(result.current.value).toBe('lost');
  });

  it('clears the search on Escape only', () => {
    const { result } = renderHookWithStore(usePresenter);

    act(() => result.current.handleKeyDown({ key: 'Enter' } as KeyboardEvent<HTMLInputElement>));

    expect(clearSearch).not.toHaveBeenCalled();

    act(() => result.current.handleKeyDown({ key: 'Escape' } as KeyboardEvent<HTMLInputElement>));

    expect(clearSearch).toHaveBeenCalledTimes(1);
  });

  describe('debounce', () => {
    const type = (handleChange: (event: ChangeEvent<HTMLInputElement>) => void, value: string) =>
      act(() => handleChange({ target: { value } } as ChangeEvent<HTMLInputElement>));

    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    it('passes the text to typeQuery and searches once, after it has not changed for the debounce time', () => {
      const { result } = renderHookWithStore(usePresenter);

      type(result.current.handleChange, 'lo');
      vi.advanceTimersByTime(SEARCH_DEBOUNCE_MS - 1);
      type(result.current.handleChange, 'lost');
      vi.advanceTimersByTime(SEARCH_DEBOUNCE_MS - 1);

      expect(typeQuery).toHaveBeenLastCalledWith('lost');
      expect(findTypedText).not.toHaveBeenCalled();

      vi.advanceTimersByTime(1);

      expect(findTypedText).toHaveBeenCalledTimes(1);
    });

    it('does not restart the wait when only a space was typed at the end', () => {
      const { result } = renderHookWithStore(usePresenter);

      type(result.current.handleChange, 'lost');
      vi.advanceTimersByTime(SEARCH_DEBOUNCE_MS - 1);
      vi.mocked(typeQuery).mockReturnValue({ hasQueryChanged: false });
      type(result.current.handleChange, 'lost ');
      vi.advanceTimersByTime(1);

      expect(findTypedText).toHaveBeenCalledTimes(1);
    });

    it('does not search after Escape or unmount', () => {
      const { result, unmount } = renderHookWithStore(usePresenter);

      type(result.current.handleChange, 'lost');
      act(() => result.current.handleKeyDown({ key: 'Escape' } as KeyboardEvent<HTMLInputElement>));
      type(result.current.handleChange, 'lost');
      unmount();
      vi.advanceTimersByTime(SEARCH_DEBOUNCE_MS);

      expect(findTypedText).not.toHaveBeenCalled();
    });
  });

  it('prevents the form from reloading the page', () => {
    const { result } = renderHookWithStore(usePresenter);
    const preventDefault = vi.fn();

    result.current.handleSubmit({ preventDefault } as unknown as FormEvent<HTMLFormElement>);

    expect(preventDefault).toHaveBeenCalledTimes(1);
  });

  it('focuses the field on the focus key, but not while typing elsewhere', () => {
    const { result } = renderHookWithStore(usePresenter);
    const input = document.createElement('input');
    const other = document.createElement('textarea');
    document.body.append(input, other);
    result.current.inputRef.current = input;

    fireEvent.keyDown(other, { key: FOCUS_KEY });

    expect(document.activeElement).not.toBe(input);

    fireEvent.keyDown(document.body, { key: FOCUS_KEY });

    expect(document.activeElement).toBe(input);
    input.remove();
    other.remove();
  });
});
