import { useState } from 'react';
import { useNavigate } from 'react-router';
import api from '~/core/api';
import type { IEvent } from '~/core/models';
import SubmitButton from '../components/SubmitButton';
import { handleFormError } from '../utils/errors';

export function PublishEventButton({ event }: { event: IEvent }) {
  const navigate = useNavigate();
  const [isPublishing, setIsPublishing] = useState(false);

  const handlePublish = async () => {
    try {
      setIsPublishing(true);
      await api.patch(`/events/${event.id}`, { published: true });
      navigate(`/events/${event.id}`);
    } catch (error) {
      handleFormError(error);
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="space-y-4 bg-white p-4 rounded-md">
      <div className="text-red-800 mb-4">
        This event is not published yet. Publish it to allow bookings.
      </div>
      <SubmitButton onClick={handlePublish} loading={isPublishing}>
        Publish Event
      </SubmitButton>
    </div>
  );
}
