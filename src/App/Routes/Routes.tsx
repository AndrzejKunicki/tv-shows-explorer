import { Navigate, Route, Routes as RouterRoutes } from 'react-router';
import { RequireLogin } from '@src/components/RequireLogin/RequireLogin';
import { BuyTicket } from '@src/flows/BuyTicket/BuyTicket';
import { AnalyticsPage } from '@src/routes/AnalyticsPage/AnalyticsPage';
import { LoginPage } from '@src/routes/LoginPage/LoginPage';
import { SearchPage } from '@src/routes/SearchPage/SearchPage';
import { TicketsPage } from '@src/routes/TicketsPage/TicketsPage';

/**
 * Which address shows which page (src/routes/) or flow (src/flows/): /, /login, /analytics, the ticket purchase
 * (its steps are its own table, `BuyTicket.tsx`) and the user's tickets; any other address goes to /.
 */
export const Routes = () => (
  <RouterRoutes>
    <Route path="/" element={<SearchPage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/analytics" element={<AnalyticsPage />} />
    <Route
      path="/buy-ticket/:showId/*"
      element={
        <RequireLogin>
          <BuyTicket />
        </RequireLogin>
      }
    />
    <Route
      path="/tickets"
      element={
        <RequireLogin>
          <TicketsPage />
        </RequireLogin>
      }
    />
    <Route path="*" element={<Navigate to="/" replace />} />
  </RouterRoutes>
);
