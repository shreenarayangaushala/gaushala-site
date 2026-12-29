/** Made-up events for the tests only. Tests build with BUILD_DATE=2027-03-01. */
const place = { hi: "गौशाला परिसर", en: "Gaushala grounds" };
export const EVENTS = [
  { date: "2027-05-02", title: { hi: "बाद का कार्यक्रम", en: "Later event" }, place, confirmed: true },
  { date: "2027-03-09", time: { hi: "सुबह 8 बजे", en: "8 am" }, title: { hi: "अगला कार्यक्रम", en: "Next event" }, place, text: { hi: "विवरण", en: "Details <here>" }, confirmed: true },
  { date: "2027-02-27", endDate: "2027-03-01", title: { hi: "आज खत्म होने वाला", en: "Ends today" }, confirmed: true },
  { date: "2027-01-10", title: { hi: "पुराना कार्यक्रम", en: "Old event" }, confirmed: true },
  { date: "2027-03-02", title: { hi: "अपुष्ट कार्यक्रम", en: "Unconfirmed event" }, confirmed: false },
];
