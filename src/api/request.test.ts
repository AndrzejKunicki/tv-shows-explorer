import { ApiError, isAbortError, isUnauthorized, request } from './request';
import { clearToken, getToken, saveToken } from './token';

const fetchMock = vi.fn<typeof fetch>();

describe('request', () => {
  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    clearToken();
  });

  it('sends a GET by default and returns the JSON body', async () => {
    const signal = new AbortController().signal;
    fetchMock.mockResolvedValue(new Response(JSON.stringify({ status: 'ok' })));

    const body = await request('/api/health', { signal });

    expect(fetchMock).toHaveBeenCalledWith('/api/health', { method: 'GET', headers: {}, body: undefined, signal });
    expect(body).toEqual({ status: 'ok' });
  });

  it('sends the given method and returns nothing for 204', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 204 }));

    const body = await request('/api/favorites/1', { method: 'DELETE' });

    expect(fetchMock.mock.calls[0][1]).toMatchObject({ method: 'DELETE' });
    expect(body).toBeUndefined();
  });

  it('throws the error message sent by the server', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify({ error: 'Show 9 was not found' }), { status: 404 }));

    const failure = request('/api/favorites/9', { method: 'PUT' });

    await expect(failure).rejects.toThrow('Show 9 was not found');
    await expect(failure).rejects.toMatchObject({ status: 404 });
  });

  it('throws the status when the error has no message', async () => {
    fetchMock.mockResolvedValue(new Response('Bad gateway', { status: 502 }));

    await expect(request('/api/favorites')).rejects.toThrow('API error: 502');
  });

  it('tells an aborted request from a failure', () => {
    expect(isAbortError(new DOMException('Aborted', 'AbortError'))).toBe(true);
    expect(isAbortError(new Error('API error: 502'))).toBe(false);
  });

  it('sends the session token and a JSON body', async () => {
    saveToken('t1');
    fetchMock.mockResolvedValue(new Response(JSON.stringify({ email: 'a@x.io' })));

    await request('/api/auth/login', { method: 'POST', body: { email: 'a@x.io' } });

    expect(fetchMock.mock.calls[0][1]).toMatchObject({
      method: 'POST',
      headers: { Authorization: 'Bearer t1', 'Content-Type': 'application/json' },
      body: '{"email":"a@x.io"}',
    });
  });

  it('forgets the saved token on 401, unless a newer login replaced it meanwhile', async () => {
    saveToken('old');
    fetchMock.mockResolvedValue(new Response('{}', { status: 401 }));

    await expect(request('/api/favorites')).rejects.toSatisfy(isUnauthorized);
    expect(getToken()).toBeNull();

    saveToken('old');
    fetchMock.mockImplementation(async () => {
      saveToken('new');

      return new Response('{}', { status: 401 });
    });

    await expect(request('/api/favorites')).rejects.toBeInstanceOf(ApiError);
    expect(getToken()).toBe('new');
  });

  it('sends a given token instead of the saved one', async () => {
    saveToken('new');
    fetchMock.mockResolvedValue(new Response(null, { status: 204 }));

    await request('/api/auth/logout', { method: 'POST', token: 'old' });

    expect(fetchMock.mock.calls[0][1]).toMatchObject({ headers: { Authorization: 'Bearer old' } });
  });

  it('asks the browser to finish the request after the page is closed when told to', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 204 }));

    await request('/api/analytics/events', { method: 'POST', body: {}, keepalive: true });

    expect(fetchMock.mock.calls[0][1]).toMatchObject({ keepalive: true });
  });

  it('sends the extra headers', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify({})));

    await request('/api/analytics/subjects', { headers: { 'X-Admin-Key': 'admin' } });

    expect(fetchMock.mock.calls[0][1]?.headers).toEqual({ 'X-Admin-Key': 'admin' });
  });
});
