export function splitEvents(events, now = new Date()) {
  const valid = events.filter((event) => event.id && event.title && Number.isFinite(Date.parse(event.date)));
  return {
    upcoming: valid.filter((event) => new Date(event.date) > now).sort((a, b) => Date.parse(a.date) - Date.parse(b.date)),
    past: valid.filter((event) => new Date(event.date) <= now).sort((a, b) => Date.parse(b.date) - Date.parse(a.date)),
  };
}

export function eventDate(date) {
  return new Intl.DateTimeFormat('en-NG', { timeZone: 'Africa/Lagos', dateStyle: 'medium', timeStyle: 'short' }).format(new Date(date)) + ' WAT';
}
