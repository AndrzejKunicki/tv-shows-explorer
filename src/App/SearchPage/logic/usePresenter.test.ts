import type { Show } from '@src/api/types';
import { showsSet } from '@src/store/shows/showsSlice';
import { makeResults, makeShow } from '@src/store/shows/testShows';
import { createStore } from '@src/store/store';
import { renderHookWithStore } from '@src/store/testStore';
import { usePresenter } from './usePresenter';
import { trackEvent } from '@src/tasks/trackEvent';

vi.mock('@src/tasks/trackEvent', () => ({ trackEvent: vi.fn() }));

const withResults = (items: Show[]) => {
  const store = createStore();
  store.dispatch(showsSet(makeResults({ query: 'lost', items })));

  return renderHookWithStore(usePresenter, store).result.current;
};

describe('SearchPage usePresenter', () => {
  it('shows only the discovery rows on the start page', () => {
    const { result } = renderHookWithStore(usePresenter);

    expect(result.current).toEqual({ message: null, isError: false, hasResults: false, showDiscover: true });
  });

  it('shows a loading message during a search', () => {
    const store = createStore();
    store.dispatch(showsSet({ query: 'lost', status: 'loading' }));

    const { result } = renderHookWithStore(usePresenter, store);

    expect(result.current).toEqual({ message: 'Searching…', isError: false, hasResults: false, showDiscover: false });
  });

  it('shows the error when the search failed', () => {
    const store = createStore();
    store.dispatch(showsSet({ query: 'lost', status: 'loading' }));
    store.dispatch(showsSet({ status: 'failed', error: 'Network down' }));

    const { result } = renderHookWithStore(usePresenter, store);

    expect(result.current).toMatchObject({ message: 'Something went wrong: Network down', isError: true });
  });

  it('shows the results', () => {
    const result = withResults([makeShow(1, [])]);

    expect(result).toEqual({ message: null, isError: false, hasResults: true, showDiscover: false });
  });

  it('suggests discovery rows when nothing was found', () => {
    const result = withResults([]);

    expect(result).toEqual({
      message: 'No shows found for "lost". Try another title, or pick something below.',
      isError: false,
      hasResults: false,
      showDiscover: true,
    });
  });

  it('records the page view once', () => {
    const { rerender } = renderHookWithStore(usePresenter);
    rerender();

    expect(trackEvent).toHaveBeenCalledTimes(1);
    expect(trackEvent).toHaveBeenCalledWith('page_viewed', { page: 'search' });
  });
});
