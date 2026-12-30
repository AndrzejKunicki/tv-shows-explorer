import { makeShow } from '@src/store/shows/testShows';
import { initialChoices, type TicketChoices } from '@src/flows/BuyTicket/store/store';
import { buildStepPath, findMissingStep, toTicketStep } from './ticketSteps';

const cinema = { id: 'luna', name: 'Luna', address: '28 Main Street' };
const showtime = { id: '2030-01-01T19:30', date: '2030-01-01', time: '19:30', startsAt: 1 };
const seat = { id: 'C4', row: 'C', number: 4 };
const allChosen: TicketChoices = { show: makeShow(7, []), cinema, showtime, seat };

describe('buildStepPath', () => {
  it('puts the show and the step into the address', () => {
    expect(buildStepPath(7, 'seat')).toBe('/buy-ticket/7/seat');
  });
});

describe('toTicketStep', () => {
  it('knows the steps and nothing else', () => {
    expect(toTicketStep('time')).toBe('time');
    expect(toTicketStep('summary')).toBe('summary');
    expect(toTicketStep('payment')).toBeNull();
    expect(toTicketStep(undefined)).toBeNull();
  });
});

describe('findMissingStep', () => {
  it('always lets the first step be shown', () => {
    expect(findMissingStep('cinema', initialChoices, 7)).toBeNull();
  });

  it('finds the first step without a choice', () => {
    expect(findMissingStep('summary', initialChoices, 7)).toBe('cinema');
    expect(findMissingStep('summary', { ...allChosen, showtime: null, seat: null }, 7)).toBe('time');
    expect(findMissingStep('summary', { ...allChosen, seat: null }, 7)).toBe('seat');
  });

  it('lets a step be shown when all the earlier choices are made', () => {
    expect(findMissingStep('seat', { ...allChosen, seat: null }, 7)).toBeNull();
    expect(findMissingStep('summary', allChosen, 7)).toBeNull();
  });

  it('does not count the choices made for another show', () => {
    expect(findMissingStep('summary', allChosen, 8)).toBe('cinema');
  });
});
