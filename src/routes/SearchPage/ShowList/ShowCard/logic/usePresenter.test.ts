import type { Show } from '@src/api/types';
import { useFeatureFlag } from '@src/features/feature-flags';
import { withPoster } from '@src/store/discover/testState';
import { makeShow } from '@src/store/shows/testShows';
import { CARD_DESIGN_FLAG } from '@src/utils/cardDesign';
import { usePresenter } from './usePresenter';

vi.mock('@src/features/feature-flags', () => ({ useFeatureFlag: vi.fn() }));

const renderPresenter = (show: Show, flags: Record<string, string> = {}) => {
  vi.mocked(useFeatureFlag).mockImplementation((name) => flags[name]);

  return renderHook(() => usePresenter({ show })).result.current;
};

describe('ShowCard usePresenter', () => {
  it('prepares the card data', () => {
    const show = { ...withPoster(1, 7.25), genres: ['Drama', 'Crime'], summary: '<p>A &amp; B</p>' };

    expect(renderPresenter(show)).toEqual({
      design: 'classic',
      name: 'Show 1',
      url: 'https://www.tvmaze.com/shows/1',
      imageUrl: 'medium-1.jpg',
      rating: '7.3',
      meta: '2020 · English',
      genres: 'Drama, Crime',
      summary: 'A & B',
    });
  });

  it('returns null or empty values for missing data', () => {
    const show = { ...makeShow(1, []), premiered: null, language: null };

    expect(renderPresenter(show)).toMatchObject({ imageUrl: null, rating: null, meta: '', genres: '', summary: null });
  });

  it('takes the design from the card design flag, classic for anything it does not know', () => {
    const show = makeShow(1, []);

    expect(renderPresenter(show, { [CARD_DESIGN_FLAG]: 'poster' }).design).toBe('poster');
    expect(renderPresenter(show, { [CARD_DESIGN_FLAG]: 'classic' }).design).toBe('classic');
    expect(renderPresenter(show, { [CARD_DESIGN_FLAG]: 'neon' }).design).toBe('classic');
  });
});
