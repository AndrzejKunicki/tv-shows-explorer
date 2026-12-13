import { ServerWarmup } from './ServerWarmup';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));
const usePresenterMock = vi.mocked(usePresenter);

const presenter = {
  isVisible: true,
  state: 'waking' as const,
  title: 'The projector is warming up',
  text: 'Waking it up can take up to a minute.',
  isFailed: false,
  handleRetry: vi.fn(),
};

describe('ServerWarmup', () => {
  it('covers the app with the stand-by screen while the server wakes up', () => {
    usePresenterMock.mockReturnValue(presenter);
    render(<ServerWarmup />);

    const screenElement = screen.getByRole('dialog', { name: 'The projector is warming up' });

    expect(screenElement.getAttribute('data-state')).toBe('waking');
    expect(screen.getByRole('status').textContent).toBe('Waking it up can take up to a minute.');
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('offers to try again when the server did not wake up', () => {
    usePresenterMock.mockReturnValue({ ...presenter, state: 'failed', title: 'The projector jammed', isFailed: true });
    render(<ServerWarmup />);

    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect(presenter.handleRetry).toHaveBeenCalledTimes(1);
  });

  it('renders nothing when the server is awake', () => {
    usePresenterMock.mockReturnValue({ ...presenter, isVisible: false, state: 'ready' });
    const { container } = render(<ServerWarmup />);

    expect(container.innerHTML).toBe('');
  });
});
