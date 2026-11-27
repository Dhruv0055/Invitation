import invitationConfig from '../config/invitation';

function formatUtc(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function escapeIcs(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function downloadStorybookCalendar(): void {
  const { celebrant, event } = invitationConfig;
  const start = new Date(event.dateISO);
  const end = new Date(start.getTime() + (event.durationHours || 3) * 3600000);

  const summary = `${celebrant.name}'s First Birthday Celebration`;
  const description = `Come celebrate ${celebrant.name} turning ONE!\nVenue: ${event.venueName}\nAddress: ${event.fullAddress}${
    event.dressCode ? `\nDress Code: ${event.dressCode}` : ''
  }`;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//DIGITORA//The Little Storybook//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:little-storybook-${start.getTime()}@digitora.in`,
    `DTSTAMP:${formatUtc(new Date())}`,
    `DTSTART:${formatUtc(start)}`,
    `DTEND:${formatUtc(end)}`,
    `SUMMARY:${escapeIcs(summary)}`,
    `DESCRIPTION:${escapeIcs(description)}`,
    `LOCATION:${escapeIcs(`${event.venueName}, ${event.fullAddress}`)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${celebrant.name.toLowerCase().replace(/\s+/g, '-')}-first-birthday.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
