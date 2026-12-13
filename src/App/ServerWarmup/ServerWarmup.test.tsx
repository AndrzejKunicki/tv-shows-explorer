import { ServerWarmup } from './ServerWarmup';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));
const usePresenterMock = vi.mocked(usePresenter);

const presenter = {
  isVisible: true,
  isFailed: false,
  title: 'The projector is warming up',
  text: 'Waking it up can take up to a minute.',
  screenRef: { current: null },
};
const onRetry = vi.fn();

describe('ServerWarmup', () => {
  it('covers the app with the stand-by screen while the server wakes up', () => {
    usePresenterMock.mockReturnValue(presenter);
    render(<ServerWarmup state="waking" onRetry={onRetry} />);

    const screenElement = screen.getByRole('dialog', { name: 'The projector is warming up' });

    expect(screenElement.getAttribute('data-state')).toBe('waking');
    expect(screen.getByRole('status').textContent).toBe('Waking it up can take up to a minute.');
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('offers to try again when the server did not wake up', () => {
    usePresenterMock.mockReturnValue({ ...presenter, title: 'The projector jammed', isFailed: true });
    render(<ServerWarmup state="failed" onRetry={onRetry} />);

    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('renders nothing when the server is awake', () => {
    usePresenterMock.mockReturnValue({ ...presenter, isVisible: false });
    const { container } = render(<ServerWarmup state="ready" onRetry={onRetry} />);

    expect(container.innerHTML).toBe('');
  });
});
