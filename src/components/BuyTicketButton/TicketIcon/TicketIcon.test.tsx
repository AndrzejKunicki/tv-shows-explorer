import { TicketIcon } from './TicketIcon';

it('draws the ticket and hides it from screen readers', () => {
  const { container } = render(<TicketIcon />);

  const svg = container.querySelector('svg');

  expect(svg?.getAttribute('aria-hidden')).toBe('true');
  expect(svg?.querySelectorAll('path')).toHaveLength(2);
});
