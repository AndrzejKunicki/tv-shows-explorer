import { abortSearch } from '@src/api/showsApi';
import { showsStore } from '@src/store/shows/showsStore';
import { typeQuery } from './typeQuery';

vi.mock('@src/api/showsApi', () => ({ abortSearch: vi.fn() }));
vi.mock('@src/store/shows/showsStore', () => ({ showsStore: { setDraft: vi.fn() } }));

describe('typeQuery', () => {
  it('stores the typed text and aborts the outdated search request', () => {
    typeQuery('lost');

    expect(showsStore.setDraft).toHaveBeenCalledWith('lost');
    expect(abortSearch).toHaveBeenCalledTimes(1);
  });
});
