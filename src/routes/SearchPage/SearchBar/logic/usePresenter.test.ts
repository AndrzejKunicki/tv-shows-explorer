import type { ChangeEvent, FormEvent, KeyboardEvent } from 'react';
import { showsSet } from '@src/store/shows/showsSlice';
import { createStore } from '@src/store/store';
import { renderHookWithStore } from '@src/store/testStore';
import { clearSearch } from './tasks/clearSearch';
import { findTypedText } from './tasks/findTypedText';
import { typeQuery } from './tasks/typeQuery';
import { SEARCH_DEBOUNCE_MS, usePresenter } from './usePresenter';
import { trackEvent } from '@src/tasks/trackEvent';
import { trackSearchResult } from '@src/tasks/trackSearchResult';

vi.mock('./tasks/clearSearch', () => ({ clearSearch: vi.fn() }));
vi.mock('./tasks/findTypedText', () => ({ findTypedText: vi.fn() }));
vi.mock('./tasks/typeQuery', () => ({ typeQuery: vi.fn() }));
vi.mock('@src/tasks/trackSearchResult', () => ({ trackSearchResult: vi.fn() }));
vi.mock('@src/tasks/trackEvent', () => ({ trackEvent: vi.fn() }));

describe('SearchBar usePresenter', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(typeQuery).mockReturnValue({ data: true });
    vi.mocked(findTypedText).mockResolvedValue({ data: null });
  });

  it('shows the text from the store', () => {
    const store = createStore();
    store.dispatch(showsSet({ draft: 'lost' }));

    const { result } = renderHookWithStore(usePresenter, store);

    expect(result.current.value).toBe('lost');
  });

  it('clears the search on Escape only, and records it', () => {
    const { result } = renderHookWithStore(usePresenter);

    act(() => result.current.handleKeyDown({ key: 'Enter' } as KeyboardEvent<HTMLInputElement>));

    expect(clearSearch).not.toHaveBeenCalled();

    act(() => result.current.handleKeyDown({ key: 'Escape' } as KeyboardEvent<HTMLInputElement>));

    expect(clearSearch).toHaveBeenCalledTimes(1);
    expect(trackEvent).toHaveBeenCalledWith('search_cleared', {});
  });

  describe('debounce', () => {
    const type = (handleChange: (event: ChangeEvent<HTMLInputElement>) => void, value: string) =>
      act(() => handleChange({ target: { value } } as ChangeEvent<HTMLInputElement>));

    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    it('passes the text to typeQuery and searches once, after it has not changed for the debounce time', async () => {
      const { result } = renderHookWithStore(usePresenter);

      type(result.current.handleChange, 'lo');
      vi.advanceTimersByTime(SEARCH_DEBOUNCE_MS - 1);
      type(result.current.handleChange, 'lost');
      vi.advanceTimersByTime(SEARCH_DEBOUNCE_MS - 1);

      expect(typeQuery).toHaveBeenLastCalledWith('lost');
      expect(findTypedText).not.toHaveBeenCalled();

      await act(() => vi.advanceTimersByTimeAsync(1));

      expect(findTypedText).toHaveBeenCalledTimes(1);
      expect(trackSearchResult).toHaveBeenCalledWith('typing', { data: null });
    });

    it('does not restart the wait when only a space was typed at the end', () => {
      const { result } = renderHookWithStore(usePresenter);

      type(result.current.handleChange, 'lost');
      vi.advanceTimersByTime(SEARCH_DEBOUNCE_MS - 1);
      vi.mocked(typeQuery).mockReturnValue({ data: false });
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
});
