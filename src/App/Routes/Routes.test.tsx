import { MemoryRouter } from 'react-router';
import { Routes } from './Routes';

vi.mock('@src/routes/SearchPage/SearchPage', () => ({ SearchPage: () => <p>search page</p> }));
vi.mock('@src/routes/LoginPage/LoginPage', () => ({ LoginPage: () => <p>login page</p> }));
vi.mock('@src/routes/AnalyticsPage/AnalyticsPage', () => ({ AnalyticsPage: () => <p>analytics page</p> }));

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes />
    </MemoryRouter>,
  );

describe('Routes', () => {
  it.each([
    ['/', 'search page'],
    ['/login', 'login page'],
    ['/analytics', 'analytics page'],
    ['/nothing-here', 'search page'],
  ])('shows at %s the %s', (path, page) => {
    renderAt(path);

    expect(screen.getByText(page)).toBeTruthy();
  });
});
