import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useAppSelector } from '@src/store/hooks';
import { selectUserEmail } from '@src/store/user/selectors';
import { showToast } from '@src/features/toasts';
import { trackEvent } from '@src/tasks/trackEvent';
import { readReturnTo } from '@src/utils/returnTo';
import { addPendingFavorite } from './tasks/addPendingFavorite';
import { logIn } from './tasks/logIn';

/** What the `LoginPage` view gets: the field, the error and the submit handler. */
export interface LoginPagePresenter {
  email: string;
  error: string | null;
  isPending: boolean;
  /** Who is logged in already, if anyone: logging in again switches the user. */
  currentEmail: string | null;
  /** A page only for logged-in users sent the guest here (`RequireLogin`): the login brings them back. */
  isReturning: boolean;
  handleChange: (event: ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}

export const usePresenter = (): LoginPagePresenter => {
  const navigate = useNavigate();
  const returnTo = readReturnTo(useLocation().state);
  const currentEmail = useAppSelector(selectUserEmail);
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  useEffect(() => {
    trackEvent('page_viewed', { page: 'login' });
  }, []);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
    setError(null);
  };

  // The star the user clicked as a guest brought them here: now it adds the show
  const addClickedFavorite = async () => {
    const { error: addError, data: pending } = await addPendingFavorite();
    if (addError !== undefined) {
      showToast(`Logged in, but the show was not added to favorites: ${addError}`, 'error');

      return;
    }
    if (!pending) {
      return;
    }

    const { show, wasAdded } = pending;
    // A guest sees every star empty: the show may be a favorite already, then nothing was added
    if (!wasAdded) {
      showToast(`"${show.name}" is already in your favorites`, 'success');

      return;
    }

    showToast(`"${show.name}" added to favorites`, 'success');
    trackEvent('favorite_added', { showId: show.id, showName: show.name, place: 'login' });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isPending) {
      return;
    }

    setIsPending(true);
    const result = await logIn(email);
    setIsPending(false);
    if (result.error !== undefined) {
      setError(result.error);
      trackEvent('login_failed', { error: result.error });

      return;
    }

    trackEvent('login_succeeded', {});
    await addClickedFavorite();

    // Back to the page that sent the guest here, or to the search (its query and results are kept in the store).
    // The login page is replaced in the history, so the browser's Back button does not return to the form
    navigate(returnTo ?? '/', { replace: true });
  };

  const isReturning = returnTo !== null;

  return { email, error, isPending, currentEmail, isReturning, handleChange, handleSubmit };
};
