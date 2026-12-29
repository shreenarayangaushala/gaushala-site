/** The real words, with nothing about donations or channels confirmed yet. For the tests only. */
import { OFFICIAL_LINKS as REAL, BANK as REAL_BANK } from "../../content/site.mjs";
export * from "../../content/site.mjs";
export const UPI = { id: "", qr: "", confirmed: false };
export const BANK = { ...REAL_BANK, confirmed: false };
export const PHONE = { value: "", confirmed: false };
export const OFFICIAL_LINKS = REAL.map((l) => (l.key === "email" ? l : { ...l, url: "", confirmed: false }));
