import { showsStore } from '@src/store/shows/showsStore';
import { findShows } from '@src/tasks/findShows';
import { findTypedText } from './findTypedText';

vi.mock('@src/store/shows/showsStore', () => ({ showsStore: { getDraft: vi.fn() } }));
vi.mock('@src/tasks/findShows', () => ({ findShows: vi.fn() }));

describe('findTypedText', () => {
  it('searches for the text in the field at the moment of the call', async () => {
    vi.mocked(showsStore.getDraft).mockReturnValue('lost');
    vi.mocked(findShows).mockResolvedValue({ error: null });

    const result = await findTypedText();

    expect(findShows).toHaveBeenCalledWith('lost');
    expect(result).toEqual({ error: null });
  });
});
