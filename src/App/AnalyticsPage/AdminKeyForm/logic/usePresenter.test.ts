import type { ChangeEvent, FormEvent } from 'react';
import { usePresenter } from './usePresenter';

const submitEvent = () => ({ preventDefault: vi.fn() }) as unknown as FormEvent<HTMLFormElement>;

describe('AdminKeyForm usePresenter', () => {
  it('submits the typed key', () => {
    const onSubmit = vi.fn();
    const { result } = renderHook(() => usePresenter({ error: null, isPending: false, onSubmit }));

    act(() => result.current.handleChange({ target: { value: 'secret' } } as ChangeEvent<HTMLInputElement>));
    const event = submitEvent();
    result.current.handleSubmit(event);

    expect(event.preventDefault).toHaveBeenCalled();
    expect(onSubmit).toHaveBeenCalledWith('secret');
    expect(result.current.submitLabel).toBe('Open analytics');
  });

  it('does not submit again while the key is being checked', () => {
    const onSubmit = vi.fn();
    const { result } = renderHook(() => usePresenter({ error: 'Wrong admin key', isPending: true, onSubmit }));

    result.current.handleSubmit(submitEvent());

    expect(onSubmit).not.toHaveBeenCalled();
    expect(result.current).toMatchObject({ submitLabel: 'Checking…', error: 'Wrong admin key' });
  });
});
