import { makeShow } from '@src/store/shows/testShows';
import { initialChoices } from '@src/flows/BuyTicket/store/store';
import { findRedirect } from './findRedirect';

const cinema = { id: 'luna', name: 'Luna', address: '28 Main Street' };

it('sends home when tickets are off or the show id is wrong', () => {
  expect(findRedirect(7, 'cinema', initialChoices, 'off')).toBe('/');
  expect(findRedirect(null, 'cinema', initialChoices, 'on')).toBe('/');
});

it('sends an address that is not a step to the first step', () => {
  expect(findRedirect(7, null, initialChoices, 'on')).toBe('/buy-ticket/7/cinema');
});

it('sends a step without the earlier choices to the first missing one', () => {
  const choices = { ...initialChoices, show: makeShow(7, []), cinema };

  expect(findRedirect(7, 'summary', choices, 'on')).toBe('/buy-ticket/7/time');
});

it('stays on a step that can be shown, also while the flags are on their way', () => {
  const choices = { ...initialChoices, show: makeShow(7, []), cinema };

  expect(findRedirect(7, 'time', choices, 'on')).toBeNull();
  expect(findRedirect(7, 'cinema', initialChoices, 'waiting')).toBeNull();
});
