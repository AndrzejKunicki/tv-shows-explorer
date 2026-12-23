import { useState, type ChangeEvent, type FormEvent } from 'react';

export interface AdminKeyFormProps {
  error: string | null;
  isPending: boolean;
  onSubmit: (key: string) => Promise<void>;
}

/** What the `AdminKeyForm` view gets: the field, the error and the handlers. */
export interface AdminKeyFormPresenter {
  value: string;
  error: string | null;
  isPending: boolean;
  submitLabel: string;
  handleChange: (event: ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export const usePresenter = ({ error, isPending, onSubmit }: AdminKeyFormProps): AdminKeyFormPresenter => {
  const [value, setValue] = useState('');

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => setValue(event.target.value);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isPending) {
      onSubmit(value);
    }
  };
  const submitLabel = isPending ? 'Checking…' : 'Open analytics';

  return { value, error, isPending, submitLabel, handleChange, handleSubmit };
};
