import { AdminKeyForm } from './AdminKeyForm';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));

const presenter = {
  value: 'sec',
  error: 'Wrong admin key',
  isPending: false,
  submitLabel: 'Open analytics',
  handleChange: vi.fn(),
  handleSubmit: vi.fn((event: { preventDefault: () => void }) => event.preventDefault()),
};
const props = { error: 'Wrong admin key', isPending: false, onSubmit: vi.fn() };

describe('AdminKeyForm', () => {
  it('shows a hidden key field with the error and submits it', () => {
    vi.mocked(usePresenter).mockReturnValue(presenter);
    render(<AdminKeyForm {...props} />);

    const input = screen.getByLabelText('Admin key') as HTMLInputElement;

    expect(input.type).toBe('password');
    expect(input.value).toBe('sec');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(screen.getByRole('alert').textContent).toBe('Wrong admin key');

    fireEvent.change(input, { target: { value: 'secret' } });
    fireEvent.click(screen.getByRole('button', { name: 'Open analytics' }));

    expect(presenter.handleChange).toHaveBeenCalled();
    expect(presenter.handleSubmit).toHaveBeenCalled();
    expect(usePresenter).toHaveBeenCalledWith(props);
  });
});
