import { Router } from 'express';
import { findSessionUser } from '#src/tasks/findSessionUser.ts';
import { getAnalyticsHistory } from '#src/tasks/getAnalyticsHistory.ts';
import { listAnalyticsSubjects } from '#src/tasks/listAnalyticsSubjects.ts';
import { recordAnalyticsEvents } from '#src/tasks/recordAnalyticsEvents.ts';
import { parseAnalyticsBatch } from '#src/routes/utils/parseAnalyticsBatch.ts';
import { readToken } from './requireUser.ts';
import { requireAdmin } from './requireAdmin.ts';

export const analyticsRouter = Router();

/**
 * POST /api/analytics/events `{ visitorId, sentAt, events }` → 204. Never 401: without a live session
 * (a guest, or the server forgot the session) the events go to the anonymous group.
 */
analyticsRouter.post('/events', (request, response) => {
  const parsed = parseAnalyticsBatch(request.body);
  if (!parsed.ok) {
    response.status(400).json({ error: parsed.error });

    return;
  }

  recordAnalyticsEvents(findSessionUser(readToken(request)), parsed.value);
  response.status(204).end();
});

/** Reading analytics is for the admin only (emails and search texts of everyone), and never from a cache. */
analyticsRouter.use(['/subjects', '/subjects/*path'], requireAdmin, (_request, response, next) => {
  response.set('Cache-Control', 'no-store');
  next();
});

/** GET /api/analytics/subjects: `{ users: [...], anonymous: {...} | null }`. */
analyticsRouter.get('/subjects', (_request, response) => {
  response.json(listAnalyticsSubjects());
});

/** GET /api/analytics/subjects/:id/events: `{ sessions }`, the newest first; the id is an email or "anonymous". */
analyticsRouter.get('/subjects/:id/events', (request, response) => {
  const sessions = getAnalyticsHistory(request.params.id);
  if (!sessions) {
    response.status(404).json({ error: 'No analytics for this user' });

    return;
  }

  response.json({ sessions });
});
