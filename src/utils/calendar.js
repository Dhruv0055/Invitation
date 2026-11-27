import invitationConfig from '../config/invitation';

function formatIcsUtc(date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function escapeIcsText(text = '') {
  return String(text)
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function downloadCalendarEvent() {
  const { celebrant, event, invitation } = invitationConfig;
  const startDate = new Date(event.dateISO);
  const endDate = new Date(
    startDate.getTime() + (event.durationHours || 4) * 60 * 60 * 1000
  );

  const summary = `${celebrant.name}'s ${celebrant.age}th Birthday Celebration`;
  const description = `${invitation.message}\n\nVenue: ${event.venueName}\nAddress: ${event.venueAddress}${
    event.dressCode ? `\nDress Code: ${event.dressCode}` : ''
  }`;

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//DIGITORA//The Secret Letter//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:secret-letter-${startDate.getTime()}@digitora.in`,
    `DTSTAMP:${formatIcsUtc(new Date())}`,
    `DTSTART:${formatIcsUtc(startDate)}`,
    `DTEND:${formatIcsUtc(endDate)}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `LOCATION:${escapeIcsText(`${event.venueName}, ${event.venueAddress}`)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([icsLines.join('\r\n')], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${celebrant.name.toLowerCase().replace(/\s+/g, '-')}-birthday-invitation.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
