import { Router } from 'express';
import { isAdminEmail } from '#src/tasks/isAdminEmail.ts';
import { login } from '#src/tasks/login.ts';
import { logout } from '#src/tasks/logout.ts';
import { readToken, requireUser } from './requireUser.ts';

export const authRouter = Router();

/** POST /api/auth/login { email }: starts a session, answers { token, email, isAdmin } (no password, as the task says). */
authRouter.post('/login', (request, response) => {
  const email: unknown = request.body?.email;
  const result = typeof email === 'string' ? login(email) : null;
  if (!result?.ok) {
    response.status(400).json({ error: 'Enter a valid email' });

    return;
  }

  response.json({ token: result.token, email: result.email, isAdmin: result.isAdmin });
});

/** GET /api/auth/me: whose session the token is, and whether it is an admin's; 401 without a live one. */
authRouter.get('/me', requireUser, (_request, response) => {
  const email: string = response.locals.email;

  response.json({ email, isAdmin: isAdminEmail(email) });
});

/** POST /api/auth/logout: ends the session; repeating it (or no session at all) changes nothing. */
authRouter.post('/logout', (request, response) => {
  const token = readToken(request);
  if (token) {
    logout(token);
  }

  response.status(204).end();
});
