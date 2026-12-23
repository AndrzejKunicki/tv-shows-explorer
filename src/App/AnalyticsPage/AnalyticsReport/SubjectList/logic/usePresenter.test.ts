import { usePresenter } from './usePresenter';

const subject = { eventCount: 1, visitorCount: 1, lastSeenAt: 0 };
const subjects = { users: [{ id: 'ann@x.io', ...subject }], guests: { id: 'guests', ...subject } };

describe('SubjectList usePresenter', () => {
  it('lists the guests and the users, marking the chosen one', () => {
    const onSelect = vi.fn();
    const { result } = renderHook(() => usePresenter({ subjects, selectedId: 'ann@x.io', onSelect }));

    expect(result.current.items.map((item) => [item.id, item.isSelected])).toEqual([
      ['guests', false],
      ['ann@x.io', true],
    ]);
    expect(result.current.isEmpty).toBe(false);

    result.current.handleSelect('guests');

    expect(onSelect).toHaveBeenCalledWith('guests');
  });

  it('is empty without analytics', () => {
    const { result } = renderHook(() =>
      usePresenter({ subjects: { users: [], guests: null }, selectedId: null, onSelect: vi.fn() }),
    );

    expect(result.current.isEmpty).toBe(true);
  });
});
