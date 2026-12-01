import type { NextFunction, Request, Response } from 'express';
import { findSessionUser } from '#src/tasks/findSessionUser.ts';

/** The token from `Authorization: Bearer <token>`, or null without one. */
export const readToken = (request: Request) => {
  const header = request.headers.authorization ?? '';
  const token = header.startsWith('Bearer ') ? header.slice('Bearer '.length) : null;

  return token;
};

/**
 * Lets a request through only with a live session and puts the user's email into `response.locals.email`.
 * Without one it answers 401: the client then ends its session (e.g. after a server restart).
 */
export const requireUser = (request: Request, response: Response, next: NextFunction) => {
  const email = findSessionUser(readToken(request));
  if (!email) {
    response.status(401).json({ error: 'Log in to continue' });

    return;
  }

  response.locals.email = email;
  next();
};
