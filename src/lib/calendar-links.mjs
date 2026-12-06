/**
 * @typedef {object} CalendarEvent
 * @property {string} [_id]
 * @property {string} titulo
 * @property {string} data
 * @property {string | null} [dataFim]
 * @property {string | null} [horaInicio]
 * @property {string | null} [local]
 * @property {string | null} [descricao]
 */

const timezone = 'America/Sao_Paulo'
const offsetFormatter = new Intl.DateTimeFormat('en-US', { timeZone: timezone, timeZoneName: 'longOffset' })

/** @param {string} day */
function nextDay(day) {
  return new Date(Date.parse(day) + 86_400_000).toISOString().slice(0, 10)
}

/** @param {string} day @param {string} time */
function localTime(day, time) {
  const wallTime = `${day}T${time}:00`
  const offset = offsetFormatter.formatToParts(new Date(wallTime + 'Z'))
    .find(({ type }) => type === 'timeZoneName')?.value.slice(3)
  return new Date(wallTime + (offset || 'Z'))
}

/** @param {CalendarEvent} event */
function getInterval(event) {
  // Mantém o formato de hora livre já aceito pelo Studio.
  const times = [...(event.horaInicio ?? '').matchAll(/\b([01]?\d|2[0-3]):([0-5]\d)\b/g)]
    .map(([, hour, minute]) => `${hour.padStart(2, '0')}:${minute}`)
  const lastDay = event.dataFim && event.dataFim >= event.data ? event.dataFim : event.data
  const [startTime, endTime] = times
  if (!startTime) return { allDay: true, start: event.data, end: nextDay(lastDay) }

  const start = localTime(event.data, startTime)
  const end = endTime
    ? localTime(lastDay === event.data && endTime <= startTime ? nextDay(lastDay) : lastDay, endTime)
    : new Date(localTime(lastDay, startTime).getTime() + 3_600_000)
  return { allDay: false, start: start.toISOString(), end: end.toISOString() }
}

/** @param {string} value */
function stamp(value) {
  return value.replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z')
}

/** @param {CalendarEvent} event */
export function getGoogleCalendarUrl(event) {
  const { start, end } = getInterval(event)
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.titulo,
    dates: `${stamp(start)}/${stamp(end)}`,
    ctz: timezone,
    location: event.local ?? '',
    details: event.descricao ?? '',
  })
  return `https://calendar.google.com/calendar/render?${params}`
}

/** @param {CalendarEvent} event */
export function getOutlookCalendarUrl(event) {
  const { allDay, start, end } = getInterval(event)
  const params = new URLSearchParams({
    path: '/calendar/action/compose',
    rru: 'addevent',
    subject: event.titulo,
    startdt: start,
    enddt: end,
    allday: String(allDay),
    location: event.local ?? '',
    body: event.descricao ?? '',
  })
  return `https://outlook.live.com/calendar/0/deeplink/compose?${params}`
}

/** @param {string} value */
function escapeText(value) {
  return value.replace(/[\\,;]/g, '\\$&').replace(/\r\n|\r|\n/g, '\\n')
}

/** @param {string} line */
function foldLine(line) {
  const encoder = new TextEncoder()
  let result = ''
  let length = 0
  for (const char of line) {
    const size = encoder.encode(char).length
    if (length + size > 75) {
      result += '\r\n '
      length = 1
    }
    result += char
    length += size
  }
  return result
}

/** @param {CalendarEvent} event */
export function getIcsContent(event) {
  const { allDay, start, end } = getInterval(event)
  const type = allDay ? ';VALUE=DATE' : ''
  const eventId = event._id ?? `${event.data}-${event.titulo}`
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//ASESP//Site Institucional//PT',
    'BEGIN:VEVENT',
    `UID:${encodeURIComponent(eventId)}@avemsonhar.org.br`,
    `DTSTAMP:${stamp(new Date().toISOString())}`,
    `DTSTART${type}:${stamp(start)}`,
    `DTEND${type}:${stamp(end)}`,
    `SUMMARY:${escapeText(event.titulo)}`,
    event.local ? `LOCATION:${escapeText(event.local)}` : '',
    event.descricao ? `DESCRIPTION:${escapeText(event.descricao)}` : '',
    'END:VEVENT',
    'END:VCALENDAR',
  ].filter(Boolean).map(foldLine).join('\r\n') + '\r\n'
}
