import { showsSet } from '@src/store/shows/showsSlice';
import { makeResults } from '@src/store/shows/testShows';
import { createStore } from '@src/store/store';
import { renderHookWithStore } from '@src/store/testStore';
import { trackSearchResult } from '@src/tasks/trackSearchResult';
import { goToNextPage } from './tasks/goToNextPage';
import { goToPreviousPage } from './tasks/goToPreviousPage';
import { usePresenter } from './usePresenter';

vi.mock('./tasks/goToNextPage', () => ({ goToNextPage: vi.fn() }));
vi.mock('./tasks/goToPreviousPage', () => ({ goToPreviousPage: vi.fn() }));
vi.mock('@src/tasks/trackSearchResult', () => ({ trackSearchResult: vi.fn() }));

const renderOnPage = (page: number, pageCount: number) => {
  const store = createStore();
  store.dispatch(showsSet(makeResults({ page, pageCount })));

  return renderHookWithStore(usePresenter, store);
};

describe('Pagination usePresenter', () => {
  it('is hidden when everything fits on one page', () => {
    const { result } = renderOnPage(1, 1);

    expect(result.current.isVisible).toBe(false);
  });

  it('describes the first of several pages', () => {
    const { result } = renderOnPage(1, 3);

    expect(result.current).toMatchObject({ isVisible: true, label: 'Page 1 of 3', canGoPrev: false, canGoNext: true });
  });

  it('describes the last page', () => {
    const { result } = renderOnPage(2, 2);

    expect(result.current).toMatchObject({ label: 'Page 2 of 2', canGoPrev: true, canGoNext: false });
  });

  it('calls the tasks for the next and previous page and records what they showed', async () => {
    vi.mocked(goToNextPage).mockResolvedValue({ data: null });
    vi.mocked(goToPreviousPage).mockResolvedValue({ error: 'offline' });
    const { result } = renderOnPage(2, 3);

    await act(() => result.current.handleNext());
    await act(() => result.current.handlePrev());

    expect(goToNextPage).toHaveBeenCalledTimes(1);
    expect(goToPreviousPage).toHaveBeenCalledTimes(1);
    expect(trackSearchResult).toHaveBeenCalledWith('next_page', { data: null });
    expect(trackSearchResult).toHaveBeenCalledWith('previous_page', { error: 'offline' });
  });
});
