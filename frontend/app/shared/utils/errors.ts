import { AxiosError } from 'axios';
import type { FieldValues, Path, UseFormSetError } from 'react-hook-form';
import toast from 'react-hot-toast';

export function handleFormError<T extends FieldValues>(
  error: unknown,
  setError?: UseFormSetError<T>
) {
  console.error(error);

  if (!(error instanceof AxiosError)) {
    toast.error('An unexpected error occurred. Please try again.');
    return;
  }

  const axiosError = error as AxiosError<any>;
  const data = axiosError.response?.data;

  if (setError && data && typeof data === 'object') {
    for (const [field, messages] of Object.entries(data)) {
      if (Array.isArray(messages)) {
        setError(field as Path<T>, {
          type: 'server',
          message: messages.join(', '),
        });
        return;
      }
    }
  }

  toast.error('Something went wrong. Please try again.');
}
