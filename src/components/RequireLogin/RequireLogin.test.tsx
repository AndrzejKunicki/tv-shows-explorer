import { MemoryRouter, useLocation } from 'react-router';
import { RequireLogin } from './RequireLogin';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));

const loginState = { returnTo: '/tickets' };

const Where = () => {
  const location = useLocation();

  return <p>at {`${location.pathname} ${JSON.stringify(location.state)}`}</p>;
};

const renderPage = () =>
  render(
    <MemoryRouter initialEntries={['/tickets']}>
      <RequireLogin>
        <p>my tickets</p>
      </RequireLogin>
      <Where />
    </MemoryRouter>,
  );

it('shows the page to a logged-in user', () => {
  vi.mocked(usePresenter).mockReturnValue({ status: 'authorized', loginState });
  const { container } = renderPage();

  expect(container.textContent).toBe('my ticketsat /tickets null');
});

it('sends a guest to log in and come back', () => {
  vi.mocked(usePresenter).mockReturnValue({ status: 'guest', loginState });
  const { container } = renderPage();

  expect(container.textContent).toBe('at /login {"returnTo":"/tickets"}');
});

it('shows nothing while the session is being checked', () => {
  vi.mocked(usePresenter).mockReturnValue({ status: 'checking', loginState });
  const { container } = renderPage();

  expect(container.textContent).toBe('at /tickets null');
});
