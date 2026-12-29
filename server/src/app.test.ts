import { getAiringToday } from '#src/tasks/getAiringToday.ts';
import { request } from '#src/testServer.ts';

vi.mock('#src/tasks/getAiringToday.ts', () => ({ getAiringToday: vi.fn() }));

describe('app', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('answers the health check', async () => {
    const response = await request('/api/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  it('turns a failed TVmaze request into a 502 with the message', async () => {
    vi.mocked(getAiringToday).mockRejectedValueOnce(new Error('TVmaze API error: 503'));

    const response = await request('/api/discover/airing-today');

    expect(response.status).toBe(502);
    expect(response.body).toEqual({ error: 'TVmaze API error: 503' });
  });

  it('allows any origin locally and only CORS_ORIGIN in production', async () => {
    const from = (origin: string) => request('/api/health', { headers: { Origin: origin } });
    const allowed = (response: { headers: Headers }) => response.headers.get('access-control-allow-origin');

    const local = await from('https://example.com');
    vi.stubEnv('CORS_ORIGIN', 'https://app.netlify.app,https://*--app.netlify.app');
    const stranger = await from('https://example.com');
    const preview = await from('https://deploy-preview-3--app.netlify.app');

    expect(allowed(local)).toBe('https://example.com');
    expect(allowed(stranger)).toBeNull();
    expect(allowed(preview)).toBe('https://deploy-preview-3--app.netlify.app');
  });

  it('answers 400 to a body that is not JSON, not 502', async () => {
    const response = await request('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: 'nope',
    });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'The request body is not valid JSON or is too big' });
  });
});
