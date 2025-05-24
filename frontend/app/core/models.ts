export type User = {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
};

export type IEvent = {
  id: number;
  organizer: User;
  title: string;
  description: string;
  category: string;
  start_datetime: string;
  end_datetime: string;
  location_type: 'physical' | 'online';
  location: string;
  capacity: number;
  remaining_spots: number;
  my_booking: {
    id: number;
    quantity: number;
    created_at: string;
  } | null;
  published: boolean;
  can_edit: boolean;
  related_events?: IEvent[];
};

export type PaginationMetadata = {
  count: number;
  next: string | null;
  previous: string | null;
  range: [number, number];
};

export type PaginatedResult<T> = {
  results: T[];
  pagination: PaginationMetadata;
};

export type IBooking = {
  id: number;
  attendee: User;
  event: IEvent;
  quantity: number;
  created_at: string;
};
