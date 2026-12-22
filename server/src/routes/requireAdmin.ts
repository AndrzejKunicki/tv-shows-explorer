import type { NextFunction, Request, Response } from 'express';
import { isAdminKey } from '#src/tasks/isAdminKey.ts';

/** Lets a request through only with the admin password in the `X-Admin-Key` header; otherwise 403. */
export const requireAdmin = (request: Request, response: Response, next: NextFunction) => {
  if (!isAdminKey(request.get('X-Admin-Key'))) {
    response.status(403).json({ error: 'Wrong admin key' });

    return;
  }

  next();
};
