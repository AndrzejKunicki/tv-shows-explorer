import { cinemaStorage } from './cinema.ts';

it('lists the cinemas and finds one by id', () => {
  const ids = cinemaStorage.list().map((cinema) => cinema.id);

  expect(ids).toEqual(['starlight', 'riverside', 'luna']);
  expect(cinemaStorage.find('luna')?.name).toBe('Luna');
  expect(cinemaStorage.find('nowhere')).toBeUndefined();
});
