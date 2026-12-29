import { Navigate, Route, Routes as RouterRoutes } from 'react-router';
import { AnalyticsPage } from '@src/routes/AnalyticsPage/AnalyticsPage';
import { LoginPage } from '@src/routes/LoginPage/LoginPage';
import { SearchPage } from '@src/routes/SearchPage/SearchPage';

/** Which address shows which page (src/routes/): /, /login and /analytics; any other address goes to /. */
export const Routes = () => (
  <RouterRoutes>
    <Route path="/" element={<SearchPage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/analytics" element={<AnalyticsPage />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </RouterRoutes>
);
