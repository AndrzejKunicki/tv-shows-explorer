import { MemoryRouter } from 'react-router';
import { UserBadge } from './UserBadge';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));
const usePresenterMock = vi.mocked(usePresenter);

const renderBadge = () =>
  render(
    <MemoryRouter>
      <UserBadge />
    </MemoryRouter>,
  );

describe('UserBadge', () => {
  it('shows the email and a logout button for a logged-in user', () => {
    const handleLogout = vi.fn();
    usePresenterMock.mockReturnValue({ isVisible: true, email: 'ann@x.io', isAdmin: false, handleLogout });
    renderBadge();

    fireEvent.click(screen.getByRole('button', { name: 'Log out' }));

    expect(screen.getByText('ann@x.io')).toBeTruthy();
    expect(handleLogout).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('link', { name: 'Analytics' })).toBeNull();
  });

  it('links an admin to the analytics page', () => {
    usePresenterMock.mockReturnValue({ isVisible: true, email: 'admin@example.com', isAdmin: true, handleLogout: vi.fn() });
    renderBadge();

    expect(screen.getByRole('link', { name: 'Analytics' }).getAttribute('href')).toBe('/analytics');
  });

  it('links a guest to the login page', () => {
    usePresenterMock.mockReturnValue({ isVisible: true, email: null, isAdmin: false, handleLogout: vi.fn() });
    renderBadge();

    expect(screen.getByRole('link', { name: 'Log in' }).getAttribute('href')).toBe('/login');
  });

  it('renders nothing while the session is being checked', () => {
    usePresenterMock.mockReturnValue({ isVisible: false, email: null, isAdmin: false, handleLogout: vi.fn() });
    const { container } = renderBadge();

    expect(container.innerHTML).toBe('');
  });
});
