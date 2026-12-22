import type { ChangeEvent } from 'react';
import { showsSet } from '@src/store/shows/showsSlice';
import { renderHookWithStore } from '@src/store/testStore';
import { trackSearchResult } from '@src/tasks/trackSearchResult';
import { changeSort } from './tasks/changeSort';
import { SORT_OPTIONS, usePresenter } from './usePresenter';

vi.mock('./tasks/changeSort', () => ({ changeSort: vi.fn() }));
vi.mock('@src/tasks/trackSearchResult', () => ({ trackSearchResult: vi.fn() }));

const changeEvent = (value: string) => ({ target: { value } }) as ChangeEvent<HTMLSelectElement>;

describe('SortSelect usePresenter', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('starts with the best match order and offers all options', () => {
    const { result } = renderHookWithStore(usePresenter);

    expect(result.current.value).toBe('relevance');
    expect(result.current.options).toBe(SORT_OPTIONS);
  });

  it('shows the sort order from the store', () => {
    const { result, store } = renderHookWithStore(usePresenter);

    act(() => {
      store.dispatch(showsSet({ sortBy: 'rating' }));
    });

    expect(result.current.value).toBe('rating');
  });

  it('changes the sort order through the task and records what it showed', async () => {
    vi.mocked(changeSort).mockResolvedValue({ data: null });
    const { result } = renderHookWithStore(usePresenter);

    await act(() => result.current.handleChange(changeEvent('rating')));

    expect(changeSort).toHaveBeenCalledWith('rating');
    expect(trackSearchResult).toHaveBeenCalledWith('sort', { data: null });
  });

  it('ignores unknown values', async () => {
    vi.mocked(changeSort).mockClear();
    const { result } = renderHookWithStore(usePresenter);

    await act(() => result.current.handleChange(changeEvent('name')));

    expect(changeSort).not.toHaveBeenCalled();
  });
});
