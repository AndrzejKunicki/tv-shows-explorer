import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { useAppSelector } from '@src/store/hooks';
import { selectUserEmail } from '@src/store/user/selectors';
import { trackEvent } from '@src/tasks/trackEvent';
import { logIn } from './tasks/logIn';

/** What the `LoginPage` view gets: the field, the error and the submit handler. */
export interface LoginPagePresenter {
  email: string;
  error: string | null;
  isPending: boolean;
  /** Who is logged in already, if anyone: logging in again switches the user. */
  currentEmail: string | null;
  handleChange: (event: ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}

export const usePresenter = (): LoginPagePresenter => {
  const navigate = useNavigate();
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

    // Back to the search (its query and results are kept in the store). The login page is replaced in the history,
    // so the browser's Back button does not return to the form
    navigate('/', { replace: true });
  };

  return { email, error, isPending, currentEmail, handleChange, handleSubmit };
};
