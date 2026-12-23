/**
 * Days with different opening hours (holidays). Shown on the site from
 * `showFrom` until the day itself, and sent to Google in structured data.
 * Add the next one here; past entries can stay or be removed.
 */
export const SPECIAL_HOURS = [
  {
    date: '2026-12-24',
    showFrom: '2026-12-17',
    label: 'Heiligabend',
    dateLabel: '24.12.',
    opens: '10:00',
    closes: '16:00',
  },
];

const startOfDay = (isoDate) => {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day);
};
const endOfDay = (isoDate) => {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day, 23, 59, 59);
};

/** @returns {typeof SPECIAL_HOURS} the special days to announce today. */
export const currentSpecialHours = (now = new Date()) =>
  SPECIAL_HOURS.filter((entry) => now >= startOfDay(entry.showFrom) && now <= endOfDay(entry.date));

/** "Heiligabend 24.12.: 10:00–16:00" */
export const formatSpecialHours = (entry) => `${entry.label} ${entry.dateLabel}: ${entry.opens}–${entry.closes}`;

/** "Heiligabend 10–16 Uhr" */
export const formatSpecialHoursShort = (entry) =>
  `${entry.label} ${entry.opens.replace(':00', '')}–${entry.closes.replace(':00', '')} Uhr`;
