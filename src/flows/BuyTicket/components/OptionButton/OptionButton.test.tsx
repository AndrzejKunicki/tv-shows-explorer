import { OptionButton } from './OptionButton';

it('shows the label and the detail and reports the click', () => {
  const onClick = vi.fn();
  render(<OptionButton label="Luna" detail="28 Main Street" isSelected={false} onClick={onClick} />);

  const button = screen.getByRole('button', { name: /^Luna/ });
  fireEvent.click(button);

  expect(button.textContent).toBe('Luna28 Main Street');
  expect(button.getAttribute('aria-pressed')).toBe('false');
  expect(onClick).toHaveBeenCalledTimes(1);
});

it('marks the earlier choice', () => {
  render(<OptionButton label="19:30" isSelected onClick={() => {}} />);

  expect(screen.getByRole('button', { name: '19:30' }).getAttribute('aria-pressed')).toBe('true');
});
