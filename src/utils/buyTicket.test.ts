import { toBuyTicketMode } from './buyTicket';

it('waits until the flags arrive', () => {
  expect(toBuyTicketMode(undefined)).toBe('waiting');
});

it('turns the tickets on only for "on"', () => {
  expect(toBuyTicketMode('on')).toBe('on');
  expect(toBuyTicketMode('off')).toBe('off');
  expect(toBuyTicketMode('beta')).toBe('off');
});
