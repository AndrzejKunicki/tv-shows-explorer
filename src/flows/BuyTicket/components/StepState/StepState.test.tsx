import { StepState } from './StepState';

it('shows the loading text', () => {
  const { container } = render(<StepState isLoading error={null} onRetry={() => {}} />);

  expect(container.textContent).toBe('Loading…');
});

it('shows nothing once the choices are there', () => {
  const { container } = render(<StepState isLoading={false} error={null} onRetry={() => {}} />);

  expect(container.innerHTML).toBe('');
});

it('shows the error with a retry button', () => {
  const onRetry = vi.fn();
  render(<StepState isLoading={false} error="Server down" onRetry={onRetry} />);

  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));

  expect(screen.getByRole('alert').textContent).toContain('Could not load: Server down');
  expect(onRetry).toHaveBeenCalledTimes(1);
});
