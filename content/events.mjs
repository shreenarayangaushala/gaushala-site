/**
 * Events at the gaushala. Add one entry per event, then run `npm run build`.
 *
 *   date       first day, as "YYYY-MM-DD"
 *   endDate    last day, only for an event of more than one day
 *   time       optional, in words, in both languages
 *   title, place, text   in both languages (place and text are optional)
 *   confirmed  true once the gaushala has fixed the date and the details
 *
 * An event with `confirmed: false` is shown only in the preview build, with a "to confirm" mark.
 * The site sorts the events itself: the next one is shown on the home page, and an event moves to
 * "past events" the day after it ends (the site is rebuilt every night).
 */
export const EVENTS = [
  // Name from the gaushala's own film; date confirmed 2026-12-30. Add time and place once given.
  {
    date: "2027-01-07",
    title: { hi: "एक शाम गौ माता के नाम", en: "An evening for Gau Mata" },
    confirmed: true,
  },
];
