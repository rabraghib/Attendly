type FormattedEventPeriod = {
  formattedDate: string;
  formattedTime?: string;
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

  if (isSameDay) {
    const formattedDate = start.toLocaleDateString(locale, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
    const startFormattedTime = start.toLocaleTimeString(locale, {
      hour: '2-digit',
      minute: '2-digit',
    });

    const endFormattedTime = end.toLocaleTimeString(locale, {
      hour: '2-digit',
      minute: '2-digit',
    });

    return {
      formattedDate,
      formattedTime: `${startFormattedTime} - ${endFormattedTime}`,
    };
  }

  if (isSameMonth) {
    return {
      formattedDate: `${start.toLocaleDateString(locale, {
        day: 'numeric',
      })} - ${end.toLocaleDateString(locale, {
        day: 'numeric',
        month: 'short',
      })}`,
    };
  }

  return {
    formattedDate: `${start.toLocaleDateString(locale, {
      month: 'short',
      day: 'numeric',
    })} - ${end.toLocaleDateString(locale, {
      month: 'short',
      day: 'numeric',
    })}`,
  };
}
