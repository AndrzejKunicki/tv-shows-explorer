import type { NextFunction, Request, Response } from 'express';
import { requireAdmin } from './requireAdmin.ts';

const run = (key: string | undefined) => {
  const request = { get: () => key } as unknown as Request;
  const json = vi.fn();
  const response = { status: vi.fn(() => ({ json })) } as unknown as Response;
  const next = vi.fn() as NextFunction;
  requireAdmin(request, response, next);

  return { response, json, next };
};

describe('requireAdmin', () => {
  it('lets the admin through', () => {
    const { next } = run('admin');

    expect(next).toHaveBeenCalled();
  });

  it('answers 403 without the admin key', () => {
    const { response, json, next } = run('guess');

    expect(response.status).toHaveBeenCalledWith(403);
    expect(json).toHaveBeenCalledWith({ error: 'Wrong admin key' });
    expect(next).not.toHaveBeenCalled();
  });
});
