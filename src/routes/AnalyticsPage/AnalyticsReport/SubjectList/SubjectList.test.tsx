import { SubjectList } from './SubjectList';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));
const usePresenterMock = vi.mocked(usePresenter);

const props = { subjects: { users: [], guests: null }, selectedId: null, onSelect: vi.fn() };
const item = (id: string, title: string, isSelected: boolean) => ({ id, title, meta: `${id} meta`, isGuests: false, isSelected });

describe('SubjectList', () => {
  it('lists the subjects, marks the chosen one and chooses on click', () => {
    const handleSelect = vi.fn();
    usePresenterMock.mockReturnValue({
      items: [item('guests', 'Guests (not logged in)', false), item('ann@x.io', 'ann@x.io', true)],
      isEmpty: false,
      handleSelect,
    });
    render(<SubjectList {...props} />);

    const guests = screen.getByRole('button', { name: /Guests/ });

    expect(guests.getAttribute('aria-pressed')).toBe('false');
    expect(screen.getByRole('button', { name: /ann@x.io/ }).getAttribute('aria-pressed')).toBe('true');

    fireEvent.click(guests);

    expect(handleSelect).toHaveBeenCalledWith('guests');
  });

  it('says that there is nothing yet', () => {
    usePresenterMock.mockReturnValue({ items: [], isEmpty: true, handleSelect: vi.fn() });
    render(<SubjectList {...props} />);

    expect(screen.getByText(/No analytics yet/)).toBeTruthy();
  });
});
