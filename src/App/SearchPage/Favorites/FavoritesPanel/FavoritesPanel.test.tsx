import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { makeShow } from '@src/store/shows/testShows';
import { FavoritesPanel } from './FavoritesPanel';
import { usePresenter } from './logic/usePresenter';

vi.mock('./logic/usePresenter', () => ({ usePresenter: vi.fn() }));
vi.mock('./FavoriteItem/FavoriteItem', () => ({
  FavoriteItem: ({ show }: { show: { name: string } }) => <span>{show.name}</span>,
}));
const usePresenterMock = vi.mocked(usePresenter);

const renderPanel = (onClose = vi.fn()) =>
  render(
    <MemoryRouter>
      <FavoritesPanel onClose={onClose} />
    </MemoryRouter>,
  );

describe('FavoritesPanel', () => {
  it('lists the favorite shows in a dialog', () => {
    usePresenterMock.mockReturnValue({ shows: [makeShow(1, []), makeShow(2, [])], message: null, isGuest: false, closeRef: { current: null } });
    renderPanel();

    const dialog = screen.getByRole('dialog', { name: 'Favorites' });

    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual(['Show 1', 'Show 2']);
    expect(dialog.id).toBe('favorites-panel');
    expect(dialog.getAttribute('aria-modal')).toBe('true');
  });

  it('shows the message', () => {
    usePresenterMock.mockReturnValue({ shows: [], message: 'No favorites yet.', isGuest: false, closeRef: { current: null } });
    renderPanel();

    expect(screen.getByText('No favorites yet.')).toBeTruthy();
  });

  it('offers a guest a link to the login page', () => {
    usePresenterMock.mockReturnValue({ shows: [], message: 'Log in to keep your favorite shows.', isGuest: true, closeRef: { current: null } });
    renderPanel();

    expect(screen.getByRole('link', { name: 'Log in' }).getAttribute('href')).toBe('/login');
  });

  it('closes with the close button and by clicking outside', () => {
    usePresenterMock.mockReturnValue({ shows: [], message: null, isGuest: false, closeRef: { current: null } });
    const onClose = vi.fn();
    const { container } = renderPanel(onClose);

    fireEvent.click(screen.getByRole('button', { name: 'Close favorites' }));
    fireEvent.click(container.firstElementChild as Element);

    expect(onClose).toHaveBeenCalledTimes(2);
  });
});
