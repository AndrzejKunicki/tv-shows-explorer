import { listCinemas } from './listCinemas.ts';

it('gives every cinema with its name and address only', () => {
  const cinemas = listCinemas();

  expect(cinemas[0]).toEqual({ id: 'starlight', name: 'Starlight', address: '1 Market Square' });
  expect(cinemas).toHaveLength(3);
});
