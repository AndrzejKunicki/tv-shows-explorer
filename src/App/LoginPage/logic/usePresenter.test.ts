import type { ChangeEvent, FormEvent } from 'react';
import { act } from '@testing-library/react';
import { useLocation } from 'react-router';
import { renderHookWithStore } from '@src/store/testStore';
import { userSet } from '@src/store/user/userSlice';
import { createStore } from '@src/store/store';
import { logIn } from './tasks/logIn';
import { usePresenter } from './usePresenter';

vi.mock('./tasks/logIn', () => ({ logIn: vi.fn() }));

/** The presenter together with the current address, to see where it navigates. */
const renderPage = (store = createStore()) =>
  renderHookWithStore(() => ({ page: usePresenter(), path: useLocation().pathname }), store);
const submit = { preventDefault: vi.fn() } as unknown as FormEvent<HTMLFormElement>;
const type = (value: string) => ({ target: { value } }) as ChangeEvent<HTMLInputElement>;

describe('LoginPage usePresenter', () => {
  beforeEach(() => {
    vi.mocked(logIn).mockReset();
  });

  it('logs in with the typed email and goes back to the search', async () => {
    vi.mocked(logIn).mockResolvedValue({});
    const { result } = renderPage();

    act(() => result.current.page.handleChange(type('ann@x.io')));
    await act(() => result.current.page.handleSubmit(submit));

    expect(logIn).toHaveBeenCalledWith('ann@x.io');
    expect(result.current.path).toBe('/');
    expect(result.current.page.isPending).toBe(false);
  });

  it('shows the error, stays on the page and clears the error when the email changes', async () => {
    vi.mocked(logIn).mockResolvedValue({ error: 'Enter a valid email' });
    const { result } = renderPage();

    await act(() => result.current.page.handleSubmit(submit));

    expect(result.current.page.error).toBe('Enter a valid email');

    act(() => result.current.page.handleChange(type('ann@x.io')));

    expect(result.current.page.error).toBeNull();
  });

  it('tells who is logged in already', () => {
    const store = createStore();
    store.dispatch(userSet({ email: 'bob@x.io', status: 'authorized' }));

    const { result } = renderPage(store);

    expect(result.current.page.currentEmail).toBe('bob@x.io');
  });
});
