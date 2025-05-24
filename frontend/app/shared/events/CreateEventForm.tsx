import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import api from '~/core/api';
import type { IEvent } from '~/core/models';
import { handleFormError } from '../utils/errors';
import FormField from '../components/FormField';
import SubmitButton from '../components/SubmitButton';

type EventFormInputs = {
  title: string;
  description: string;
  category: string;
  start_datetime: string;
  end_datetime: string;
  location_type: 'physical' | 'online';
  location: string;
  capacity: number;
};

const CATEGORIES = [
  'Tech',
  'Health',
  'Business',
  'Art',
  'Education',
  'Music',
  'Sports',
  'Food',
  'Other',
];

export function CreateEventForm({ event }: { event?: IEvent }) {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<EventFormInputs>({
    defaultValues: event
      ? {
          title: event.title,
          description: event.description,
          category: event.category,
          start_datetime: event.start_datetime.slice(0, 16),
          end_datetime: event.end_datetime.slice(0, 16),
          location_type: event.location_type,
          location: event.location,
          capacity: event.capacity,
        }
      : undefined,
  });

  const onSubmit = async (data: EventFormInputs) => {
    try {
      if (event) {
        await api.patch(`/events/${event.id}`, data);
        navigate(`/events/${event.id}`);
      } else {
        const response = await api.post('/events', data);
        navigate(`/events/${response.data.id}`);
      }
    } catch (error: any) {
      handleFormError<EventFormInputs>(error, setError);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField error={errors.title?.message} label="Event Title">
          <input
            type="text"
            {...register('title', { required: 'Title is required' })}
            placeholder="Enter event title"
          />
        </FormField>

        <FormField error={errors.category?.message} label="Category">
          <select
            {...register('category', { required: 'Category is required' })}
          >
            <option value="">Select a category</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField error={errors.description?.message} label="Description">
        <textarea
          {...register('description', { required: 'Description is required' })}
          placeholder="Enter event description"
          rows={4}
        />
      </FormField>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          error={errors.start_datetime?.message}
          label="Start Date & Time"
        >
          <input
            type="datetime-local"
            {...register('start_datetime', {
              required: 'Start date and time is required',
            })}
          />
        </FormField>

        <FormField error={errors.end_datetime?.message} label="End Date & Time">
          <input
            type="datetime-local"
            {...register('end_datetime', {
              required: 'End date and time is required',
            })}
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField error={errors.location_type?.message} label="Location Type">
          <select
            {...register('location_type', {
              required: 'Location type is required',
            })}
          >
            <option value="">Select location type</option>
            <option value="physical">Physical</option>
            <option value="online">Online</option>
          </select>
        </FormField>

        <FormField error={errors.capacity?.message} label="Capacity">
          <input
            type="number"
            placeholder="Enter event capacity"
            min={1}
            {...register('capacity', {
              required: 'Capacity is required',
              min: { value: 1, message: 'Capacity must be at least 1' },
            })}
          />
        </FormField>
      </div>

      <FormField error={errors.location?.message} label="Location">
        <input
          type="text"
          {...register('location', { required: 'Location is required' })}
          placeholder="Enter event location or meeting link"
        />
      </FormField>

      <SubmitButton loading={isSubmitting}>
        {event ? 'Update Event' : 'Create Event'}
      </SubmitButton>
    </form>
  );
}
