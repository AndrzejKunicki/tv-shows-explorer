import { MemoryRouter } from 'react-router';
import { App } from './App';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));
vi.mock('./SearchPage/SearchPage', () => ({ SearchPage: () => <p>search page</p> }));
vi.mock('./LoginPage/LoginPage', () => ({ LoginPage: () => <p>login page</p> }));
vi.mock('./FeatureFlagsSync/FeatureFlagsSync', () => ({ FeatureFlagsSync: () => <i>flags sync</i> }));
vi.mock('./ServerWarmup/ServerWarmup', () => ({ ServerWarmup: () => <i>warmup</i> }));
vi.mock('./Toaster/Toaster', () => ({ Toaster: () => <div>toaster</div> }));

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

describe('App', () => {
  it('shows the search page at / inside the main landmark, and runs its presenter', () => {
    renderAt('/');

    expect(screen.getByRole('main').textContent).toBe('search page');
    expect(usePresenter).toHaveBeenCalled();
  });

  it('shows the login page at /login', () => {
    renderAt('/login');

    expect(screen.getByRole('main').textContent).toBe('login page');
  });

  it('sends an unknown address to the search page', () => {
    renderAt('/nothing-here');

    expect(screen.getByRole('main').textContent).toBe('search page');
  });

  it('renders the toaster outside the main landmark', () => {
    renderAt('/');

    expect(screen.getByText('toaster').closest('main')).toBeNull();
  });

  it('keeps the feature flags in sync outside the pages', () => {
    renderAt('/login');

    expect(screen.getByText('flags sync').closest('main')).toBeNull();
  });

  it('covers everything with the cold start screen, outside the pages', () => {
    renderAt('/');

    expect(screen.getByText('warmup').closest('main')).toBeNull();
  });
});
