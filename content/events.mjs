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
 *
 * The entries below are samples to show the layout. Replace them with real events.
 */
export const EVENTS = [
  {
    date: "2027-02-15",
    time: { hi: "सुबह 9 बजे से", en: "From 9 am" },
    title: { hi: "नमूना कार्यक्रम: नाम यहां आएगा", en: "Sample event: the name goes here" },
    place: { hi: "गौशाला परिसर, रडू (चैनपुरा)", en: "Gaushala grounds, Radu (Chainpura)" },
    text: { hi: "यहां कार्यक्रम के बारे में दो-तीन पंक्तियां आएंगी: क्या होगा, कौन आ सकता है, और क्या साथ लाना है।", en: "Two or three lines about the event go here: what will happen, who can come, and what to bring." },
    confirmed: false,
  },
  {
    date: "2027-04-10",
    endDate: "2027-04-12",
    title: { hi: "नमूना कार्यक्रम: तीन दिन का आयोजन", en: "Sample event: a three-day programme" },
    place: { hi: "गौशाला परिसर, रडू (चैनपुरा)", en: "Gaushala grounds, Radu (Chainpura)" },
    text: { hi: "एक से ज्यादा दिन का कार्यक्रम ऐसे दिखेगा।", en: "An event of more than one day looks like this." },
    confirmed: false,
  },
  {
    date: "2026-11-20",
    title: { hi: "नमूना कार्यक्रम: जो हो चुका है", en: "Sample event: one that is over" },
    place: { hi: "गौशाला परिसर, रडू (चैनपुरा)", en: "Gaushala grounds, Radu (Chainpura)" },
    text: { hi: "हो चुके कार्यक्रम यहां नीचे रहते हैं।", en: "Events that are over stay in this lower list." },
    confirmed: false,
  },
];
