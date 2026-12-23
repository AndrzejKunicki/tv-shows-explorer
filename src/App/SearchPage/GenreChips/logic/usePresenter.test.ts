import { showsSet } from '@src/store/shows/showsSlice';
import { makeResults } from '@src/store/shows/testShows';
import { createStore } from '@src/store/store';
import { renderHookWithStore } from '@src/store/testStore';
import { trackSearchResult } from '@src/tasks/trackSearchResult';
import { showAllGenres } from './tasks/showAllGenres';
import { toggleGenre } from './tasks/toggleGenre';
import { usePresenter } from './usePresenter';

vi.mock('./tasks/showAllGenres', () => ({ showAllGenres: vi.fn() }));
vi.mock('./tasks/toggleGenre', () => ({ toggleGenre: vi.fn() }));
vi.mock('@src/tasks/trackSearchResult', () => ({ trackSearchResult: vi.fn() }));

const renderWithResults = () => {
  const store = createStore();
  store.dispatch(showsSet(makeResults({ genres: ['Comedy', 'Crime', 'Drama'] })));

  return renderHookWithStore(usePresenter, store);
};

describe('GenreChips usePresenter', () => {
  it('returns the genres sent by the server and no selection', () => {
    const { result } = renderWithResults();

    expect(result.current.genres).toEqual(['Comedy', 'Crime', 'Drama']);
    expect(result.current.selectedGenre).toBeNull();
  });

  it('returns the selected genre', () => {
    const { result, store } = renderWithResults();

    act(() => {
      store.dispatch(showsSet({ selectedGenre: 'Drama' }));
    });

    expect(result.current.selectedGenre).toBe('Drama');
  });

  it('toggles the clicked genre and records what it showed', async () => {
    vi.mocked(toggleGenre).mockResolvedValue({ data: null });
    const { result } = renderWithResults();

    await act(() => result.current.handleSelect('Drama'));

    expect(toggleGenre).toHaveBeenCalledWith('Drama');
    expect(trackSearchResult).toHaveBeenCalledWith('genre', { data: null });
  });

  it('shows all genres on reset and records what it showed', async () => {
    vi.mocked(showAllGenres).mockResolvedValue({ error: 'offline' });
    const { result } = renderWithResults();

    await act(() => result.current.handleReset());

    expect(showAllGenres).toHaveBeenCalledTimes(1);
    expect(trackSearchResult).toHaveBeenCalledWith('genre', { error: 'offline' });
  });
});
