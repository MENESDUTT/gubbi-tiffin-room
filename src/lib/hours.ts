/**
 * Opening-hours logic. Plain functions with no page code in them,
 * so they are easy to test (see hours.test.ts).
 */
export interface DayHours {
  day: string;
  opens: string;
  closes: string;
}

const DAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];
const CLOSING_SOON_MINUTES = 30;

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

/** "06:30" becomes "6:30 am" and "21:00" becomes "9 pm". */
export function formatTime(time: string): string {
  const [hours, minutes] = time.split(':').map(Number);
  const suffix = hours < 12 ? 'am' : 'pm';
  const hour = hours % 12 || 12;
  return minutes === 0
    ? `${hour} ${suffix}`
    : `${hour}:${String(minutes).padStart(2, '0')} ${suffix}`;
}

/** The day and time in Bengaluru, wherever the visitor happens to be. */
function getRestaurantTime(now: Date): { dayIndex: number; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? '';
  return {
    dayIndex: DAYS.indexOf(get('weekday')),
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
  };
}

export function getOpenStatus(
  hours: DayHours[],
  now: Date,
): { isOpen: boolean; text: string } {
  const { dayIndex, minutes } = getRestaurantTime(now);
  const today = hours.find((entry) => entry.day === DAYS[dayIndex]);

  if (today && minutes >= toMinutes(today.opens) && minutes < toMinutes(today.closes)) {
    const isClosingSoon = toMinutes(today.closes) - minutes <= CLOSING_SOON_MINUTES;
    const label = isClosingSoon ? 'Closing soon' : 'Open now';
    return { isOpen: true, text: `${label}, until ${formatTime(today.closes)}` };
  }

  // Closed: look ahead up to a week for the next opening.
  for (let daysAhead = 0; daysAhead <= 7; daysAhead++) {
    const day = DAYS[(dayIndex + daysAhead) % 7];
    const next = hours.find((entry) => entry.day === day);
    if (!next || (daysAhead === 0 && minutes >= toMinutes(next.opens))) continue;

    const when = daysAhead === 0 ? 'today' : daysAhead === 1 ? 'tomorrow' : `on ${day}`;
    return { isOpen: false, text: `Closed, opens ${when} at ${formatTime(next.opens)}` };
  }
  return { isOpen: false, text: 'Closed' };
}

/** Whether a menu section is being served right now. */
export function isServing(
  served: { from: string; until: string },
  hours: DayHours[],
  now: Date,
): boolean {
  const { minutes } = getRestaurantTime(now);
  return (
    getOpenStatus(hours, now).isOpen &&
    minutes >= toMinutes(served.from) &&
    minutes < toMinutes(served.until)
  );
}
