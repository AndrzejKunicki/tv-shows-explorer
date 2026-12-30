import { MemoryRouter } from 'react-router';
import { LoginPage } from './LoginPage';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));
const usePresenterMock = vi.mocked(usePresenter);

const presenter = {
  email: 'ann@x.io',
  error: null,
  isPending: false,
  currentEmail: null,
  isReturning: false,
  handleChange: vi.fn(),
  handleSubmit: vi.fn(),
};
const renderPage = () =>
  render(
    <MemoryRouter>
      <LoginPage />
    </MemoryRouter>,
  );

it('shows the email field, submits the form and links back to the search', () => {
  usePresenterMock.mockReturnValue(presenter);
  renderPage();

  const field = screen.getByLabelText('Email') as HTMLInputElement;
  fireEvent.change(field, { target: { value: 'bob@x.io' } });
  fireEvent.click(screen.getByRole('button', { name: 'Log in' }));

  expect(field.value).toBe('ann@x.io');
  expect(presenter.handleChange).toHaveBeenCalled();
  expect(presenter.handleSubmit).toHaveBeenCalled();
  expect(screen.getByRole('link', { name: '← Back to search' }).getAttribute('href')).toBe('/');
});

it('shows the error next to the field and who is logged in already', () => {
  usePresenterMock.mockReturnValue({ ...presenter, error: 'Enter a valid email', currentEmail: 'bob@x.io' });
  renderPage();

  expect(screen.getByRole('alert').textContent).toBe('Enter a valid email');
  expect(screen.getByLabelText('Email').getAttribute('aria-invalid')).toBe('true');
  expect(screen.getByText('You are logged in as bob@x.io.')).toBeTruthy();
});

it('shows that it is logging in', () => {
  usePresenterMock.mockReturnValue({ ...presenter, isPending: true });
  renderPage();

  expect(screen.getByRole('button', { name: 'Logging in…' }).getAttribute('aria-disabled')).toBe('true');
});

it('tells a guest sent here by a page that the login brings them back', () => {
  usePresenterMock.mockReturnValue({ ...presenter, isReturning: true });
  const { container } = renderPage();

  expect(container.textContent).toContain('Log in to continue: you will come back to where you were.');
});
