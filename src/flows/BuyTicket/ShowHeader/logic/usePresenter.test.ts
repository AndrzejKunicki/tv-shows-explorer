import { makeShow } from '@src/store/shows/testShows';
import { usePresenter } from './usePresenter';

it('prepares the name, the poster and the facts of the show', () => {
  const show = { ...makeShow(7, ['Drama', 'Crime']), image: { medium: 'm.jpg', original: 'o.jpg' } };
  const { result } = renderHook(() => usePresenter({ show }));

  expect(result.current).toEqual({ name: 'Show 7', imageUrl: 'm.jpg', meta: '2020 · Drama, Crime' });
});
