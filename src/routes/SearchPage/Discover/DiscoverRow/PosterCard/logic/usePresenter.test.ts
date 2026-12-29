import type { Show } from '@src/api/types';
import { useFeatureFlag } from '@src/features/feature-flags';
import { withPoster } from '@src/store/discover/testState';
import { makeShow } from '@src/store/shows/testShows';
import { usePresenter } from './usePresenter';

vi.mock('@src/features/feature-flags', () => ({ useFeatureFlag: vi.fn() }));

const renderPresenter = (show: Show, flags: Record<string, string> = {}) => {
  vi.mocked(useFeatureFlag).mockImplementation((name) => flags[name]);

  return renderHook(() => usePresenter({ show })).result.current;
};

describe('PosterCard usePresenter', () => {
  it('prepares the card data', () => {
    const show = { ...withPoster(1, 8.44), genres: ['Drama', 'Crime'] };

    expect(renderPresenter(show)).toEqual({
      design: 'classic',
      name: 'Show 1',
      url: 'https://www.tvmaze.com/shows/1',
      imageUrl: 'medium-1.jpg',
      rating: '8.4',
      meta: '2020 · Drama',
    });
  });

  it('returns null for a missing image or rating', () => {
    const result = renderPresenter(makeShow(1, []));

    expect(result.imageUrl).toBeNull();
    expect(result.rating).toBeNull();
  });

  it('builds meta from whatever is known', () => {
    const noYear = { ...makeShow(1, ['Comedy']), premiered: null };
    const nothing = { ...makeShow(2, []), premiered: null };

    expect(renderPresenter(noYear).meta).toBe('Comedy');
    expect(renderPresenter(nothing).meta).toBe('');
  });

  it('takes the design from the card design flag, like the result cards', () => {
    const show = makeShow(1, []);

    expect(renderPresenter(show, { 'card-design': 'poster' }).design).toBe('poster');
    expect(renderPresenter(show, { 'card-design': 'neon' }).design).toBe('classic');
  });
});
