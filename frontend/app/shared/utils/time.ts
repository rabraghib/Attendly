type FormattedEventPeriod = {
  isSameDay: boolean;
  isSameMonth: boolean;
  isSameYear: boolean;
  startTime: string;
  endTime: string;
  startDate: string;
  endDate: string;
  startDateWithYear: string;
  endDateWithYear: string;
};

export function formatEventPeriod(
  startDate: string,
  endDate: string,
  locale: string = 'en-MA'
): FormattedEventPeriod {
  const start = new Date(startDate);
  const end = new Date(endDate);

  const isSameDay = start.toDateString() === end.toDateString();
  const isSameMonth =
    start.getMonth() === end.getMonth() &&
    start.getFullYear() === end.getFullYear();
  const isSameYear = start.getFullYear() === end.getFullYear();

  return {
    isSameDay,
    isSameMonth,
    isSameYear,
    startTime: start.toLocaleTimeString(locale, {
      hour: '2-digit',
      minute: '2-digit',
    }),
    endTime: end.toLocaleTimeString(locale, {
      hour: '2-digit',
      minute: '2-digit',
    }),
    startDate: start.toLocaleDateString(locale, {
      month: 'short',
      day: 'numeric',
    }),
    endDate: end.toLocaleDateString(locale, {
      month: 'short',
      day: 'numeric',
    }),
    startDateWithYear: start.toLocaleDateString(locale, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }),
    endDateWithYear: end.toLocaleDateString(locale, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }),
  };
}
