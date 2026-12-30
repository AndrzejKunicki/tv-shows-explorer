import type { ReactNode } from 'react';
import { MemoryRouter } from 'react-router';
import { Routes } from './Routes';

vi.mock('@src/routes/SearchPage/SearchPage', () => ({ SearchPage: () => <p>search page</p> }));
vi.mock('@src/routes/LoginPage/LoginPage', () => ({ LoginPage: () => <p>login page</p> }));
vi.mock('@src/routes/AnalyticsPage/AnalyticsPage', () => ({ AnalyticsPage: () => <p>analytics page</p> }));
vi.mock('@src/routes/TicketsPage/TicketsPage', () => ({ TicketsPage: () => <p>tickets page</p> }));
vi.mock('@src/flows/BuyTicket/BuyTicket', () => ({ BuyTicket: () => <p>ticket purchase</p> }));
vi.mock('@src/components/RequireLogin/RequireLogin', () => ({
  RequireLogin: ({ children }: { children: ReactNode }) => <div>for users: {children}</div>,
}));

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes />
    </MemoryRouter>,
  );

it.each([
  ['/', 'search page'],
  ['/login', 'login page'],
  ['/analytics', 'analytics page'],
  ['/buy-ticket/7/seat', 'ticket purchase'],
  ['/tickets', 'tickets page'],
  ['/nothing-here', 'search page'],
])('shows at %s the %s', (path, page) => {
  renderAt(path);

  expect(screen.getByText(page)).toBeTruthy();
});

it.each(['/buy-ticket/7/cinema', '/tickets'])('shows %s only to a logged-in user', (path) => {
  const { container } = renderAt(path);

  expect(container.textContent).toMatch(/^for users: /);
});
