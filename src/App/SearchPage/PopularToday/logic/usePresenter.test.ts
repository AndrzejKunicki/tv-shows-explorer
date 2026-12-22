import { discoverSet } from '@src/store/discover/discoverSlice';
import { withPoster } from '@src/store/discover/testState';
import { showsSet } from '@src/store/shows/showsSlice';
import { createStore } from '@src/store/store';
import { renderHookWithStore } from '@src/store/testStore';
import { loadAiringToday } from '@src/tasks/loadAiringToday';
import { trackSearchResult } from '@src/tasks/trackSearchResult';
import { pickSuggestion } from './tasks/pickSuggestion';
import { POPULAR_TODAY_COUNT, usePresenter } from './usePresenter';

vi.mock('@src/tasks/loadAiringToday', () => ({ loadAiringToday: vi.fn() }));
vi.mock('./tasks/pickSuggestion', () => ({ pickSuggestion: vi.fn() }));
vi.mock('@src/tasks/trackSearchResult', () => ({ trackSearchResult: vi.fn() }));

const storeWithSchedule = () => {
  const store = createStore();
  store.dispatch(discoverSet({ airingToday: { shows: [withPoster(1, 8, 99), withPoster(2, 7, 80)], status: 'succeeded' } }));

  return store;
};

describe('PopularToday usePresenter', () => {
  it("loads today's schedule on mount", () => {
    renderHookWithStore(usePresenter);

    expect(loadAiringToday).toHaveBeenCalled();
  });

  it('is hidden while there are no names', () => {
    const { result } = renderHookWithStore(usePresenter);

    expect(result.current.isVisible).toBe(false);
  });

  it('offers the most popular names on the start page', () => {
    const { result } = renderHookWithStore(usePresenter, storeWithSchedule());

    expect(result.current.names).toEqual(['Show 1', 'Show 2']);
    expect(result.current.isVisible).toBe(true);
  });

  it('offers at most a few names, the most popular first', () => {
    const store = createStore();
    const shows = Array.from({ length: POPULAR_TODAY_COUNT + 3 }, (_, index) => withPoster(index + 1, 8));
    store.dispatch(discoverSet({ airingToday: { shows: shows, status: 'succeeded' } }));

    const { result } = renderHookWithStore(usePresenter, store);

    expect(result.current.names).toEqual(['Show 1', 'Show 2', 'Show 3', 'Show 4', 'Show 5']);
  });

  it('is hidden once a search has started', () => {
    const store = storeWithSchedule();
    store.dispatch(showsSet({ query: 'lost', status: 'loading' }));

    const { result } = renderHookWithStore(usePresenter, store);

    expect(result.current.isVisible).toBe(false);
  });

  it('picks the selected name as the search and records what it showed', async () => {
    vi.mocked(pickSuggestion).mockResolvedValue({ data: null });
    const { result } = renderHookWithStore(usePresenter, storeWithSchedule());

    await act(() => result.current.handleSelect('Show 2'));

    expect(pickSuggestion).toHaveBeenCalledWith('Show 2');
    expect(trackSearchResult).toHaveBeenCalledWith('suggestion', { data: null });
  });
});
