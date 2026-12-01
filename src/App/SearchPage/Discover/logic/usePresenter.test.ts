import { waitFor } from '@testing-library/react';
import { discoverSet } from '@src/store/discover/discoverSlice';
import { withPoster } from '@src/store/discover/testState';
import { createStore } from '@src/store/store';
import { renderHookWithStore } from '@src/store/testStore';
import { loadTopRated } from '@src/tasks/loadTopRated';
import { loadAiringToday } from '@src/tasks/loadAiringToday';
import { loadHiddenGems } from './tasks/loadHiddenGems';
import { DISCOVER_ROW_SIZE, usePresenter } from './usePresenter';

vi.mock('@src/tasks/loadTopRated', () => ({ loadTopRated: vi.fn() }));
vi.mock('@src/tasks/loadAiringToday', () => ({ loadAiringToday: vi.fn() }));
vi.mock('./tasks/loadHiddenGems', () => ({ loadHiddenGems: vi.fn() }));

const gems = [1, 2, 3, 4, 5, 6].map((id) => withPoster(100 + id, 8, 50));

describe('Discover usePresenter', () => {
  beforeEach(() => {
    vi.mocked(loadHiddenGems).mockReset().mockResolvedValue({ data: [] });
  });

  it('loads the schedule, the index and the gems on mount', () => {
    renderHookWithStore(usePresenter);

    expect(loadAiringToday).toHaveBeenCalled();
    expect(loadTopRated).toHaveBeenCalled();
    expect(loadHiddenGems).toHaveBeenCalled();
  });

  it('has no rows while nothing is loaded', () => {
    const { result } = renderHookWithStore(usePresenter);

    expect(result.current).toEqual({ rows: [], hasRows: false });
  });

  it('returns only rows that have shows, in a fixed order; the gems come straight from their task', async () => {
    vi.mocked(loadHiddenGems).mockResolvedValue({ data: gems });
    const store = createStore();
    store.dispatch(discoverSet({ topRated: { shows: [withPoster(2, 9)], status: 'succeeded' } }));

    const { result } = renderHookWithStore(usePresenter, store);

    await waitFor(() => expect(result.current.rows.map((row) => row.id)).toEqual(['fan-favorites', 'hidden-gems']));
    expect(result.current.rows[1].shows).toEqual(gems);
    expect(result.current.hasRows).toBe(true);
  });

  it('leaves out the gems row when its task fails', async () => {
    vi.mocked(loadHiddenGems).mockResolvedValue({ error: 'offline' });

    const { result } = renderHookWithStore(usePresenter);

    await waitFor(() => expect(loadHiddenGems).toHaveBeenCalled());
    expect(result.current.rows).toEqual([]);
  });

  it('fills the "Fan favorites" row with the top of the top rated list', () => {
    const store = createStore();
    const topRated = Array.from({ length: DISCOVER_ROW_SIZE * 2 }, (_, index) => withPoster(index + 1, 9));
    store.dispatch(discoverSet({ topRated: { shows: topRated, status: 'succeeded' } }));

    const { result } = renderHookWithStore(usePresenter, store);

    expect(result.current.rows[0].shows).toEqual(topRated.slice(0, DISCOVER_ROW_SIZE));
  });

  it('shows the airing today row with its shows', () => {
    const store = createStore();
    store.dispatch(discoverSet({ airingToday: { shows: [withPoster(1, null)], status: 'succeeded' } }));

    const { result } = renderHookWithStore(usePresenter, store);

    expect(result.current.rows).toEqual([
      { id: 'airing-today', title: 'Airing today', subtitle: 'New episodes on US TV today', shows: [withPoster(1, null)] },
    ]);
  });
});
