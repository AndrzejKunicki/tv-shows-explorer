import { initialState, type ShowsState } from '@src/store/shows/showsSlice';
import { showsStore } from '@src/store/shows/showsStore';
import { findShows } from '@src/tasks/findShows';
import { findTypedText } from './findTypedText';

vi.mock('@src/tasks/findShows', () => ({ findShows: vi.fn() }));
vi.mock('@src/store/shows/showsStore', () => ({ showsStore: { get: vi.fn(), set: vi.fn() } }));
const store = vi.mocked(showsStore);
const state = (fields: Partial<ShowsState>): ShowsState => ({ ...initialState, ...fields });

describe('findTypedText', () => {
  it('searches for the text in the field at the moment of the call', async () => {
    store.get.mockReturnValue(state({ draft: 'lost' }));
    vi.mocked(findShows).mockResolvedValue({ error: null });

    const result = await findTypedText();

    expect(findShows).toHaveBeenCalledWith('lost');
    expect(result).toEqual({ error: null });
  });
});
