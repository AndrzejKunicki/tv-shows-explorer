import { App } from './App';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));
vi.mock('./Routes/Routes', () => ({ Routes: () => <p>pages</p> }));
vi.mock('./FeatureFlagsSync/FeatureFlagsSync', () => ({ FeatureFlagsSync: () => <i>flags sync</i> }));
vi.mock('./ServerWarmup/ServerWarmup', () => ({ ServerWarmup: ({ state }: { state: string }) => <i>warmup {state}</i> }));
vi.mock('@src/features/toasts', () => ({ Toaster: () => <div>toaster</div> }));

const renderApp = () => render(<App />);

describe('App', () => {
  beforeEach(() => {
    vi.mocked(usePresenter).mockReturnValue({ isAppBlocked: false, warmupState: 'ready', handleRetry: vi.fn() });
  });

  it('shows the pages inside the main landmark, and runs its presenter', () => {
    renderApp();

    expect(screen.getByRole('main').textContent).toBe('pages');
    expect(usePresenter).toHaveBeenCalled();
  });

  it('renders the toaster outside the main landmark', () => {
    renderApp();

    expect(screen.getByText('toaster').closest('main')).toBeNull();
  });

  it('keeps the feature flags in sync outside the pages', () => {
    renderApp();

    expect(screen.getByText('flags sync').closest('main')).toBeNull();
  });

  it('covers everything with the cold start screen, outside the pages', () => {
    renderApp();

    expect(screen.getByText('warmup ready').closest('main')).toBeNull();
  });

  it('makes the app inert while the cold start screen covers it', () => {
    vi.mocked(usePresenter).mockReturnValue({ isAppBlocked: true, warmupState: 'waking', handleRetry: vi.fn() });
    renderApp();

    expect(screen.getByRole('main', { hidden: true }).closest('[inert]')).not.toBeNull();
    expect(screen.getByText('warmup waking').closest('[inert]')).toBeNull();
  });
});
