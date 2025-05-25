import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router';
import api from '~/core/api';
import type { IEvent } from '~/core/models';
import { handleFormError } from '../utils/errors';
import FormField from '../components/FormField';
import SubmitButton from '../components/SubmitButton';
import IconButton from '../components/IconButton';
import { MinusIcon, PlusIcon } from 'lucide-react';
import { useAuth } from '~/core/auth';

type BookingFormInputs = {
  quantity: number;
};

export function BookingForm({ event }: { event: IEvent }) {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const {
    setError,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormInputs>({ values: { quantity: 1 } });

  const quantity = watch('quantity');

  const onSubmit = async (data: BookingFormInputs) => {
    try {
      await api.post('/bookings', {
        event: event.id,
        quantity: data.quantity,
      });
      navigate('/my-bookings');
    } catch (error: any) {
      handleFormError<BookingFormInputs>(error, setError);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="space-y-4 bg-white p-4 rounded-md">
        <div className="text-slate-600">
          Please log in to book tickets for this event.
        </div>
        <Link className="w-full" to="/login">
          <SubmitButton>Log in to Book</SubmitButton>
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 bg-white p-4 rounded-md"
    >
      <FormField
        error={errors.quantity?.message}
        label={
          <>
            <span className="text-base">Number of tickets</span>
            {event.my_booking && (
              <span className="block text-sm font-normal text-slate-500">
                {' '}
                (You already booked {event.my_booking.quantity} tickets)
              </span>
            )}
          </>
        }
      >
        <div className="!flex input items-center gap-2">
          <IconButton
            disabled={quantity <= 1}
            className="size-6"
            onClick={() => setValue('quantity', Math.max(1, quantity - 1))}
          >
            <MinusIcon className="size-5" />
          </IconButton>
          <div className="grow outline-0 text-center">{quantity}</div>
          <IconButton
            disabled={quantity >= event.remaining_spots}
            className="size-6"
            onClick={() =>
              setValue(
                'quantity',
                Math.min(event.remaining_spots, quantity + 1)
              )
            }
          >
            <PlusIcon className="size-5" />
          </IconButton>
        </div>
      </FormField>

      <SubmitButton loading={isSubmitting}>
        Book ticket{quantity > 1 ? 's' : ''}
      </SubmitButton>
      <div className="flex items-center justify-between text-sm text-slate-700">
        <span>Available spots</span>
        <span>
          {event.remaining_spots} of {event.capacity} remaining
        </span>
      </div>
    </form>
  );
}
