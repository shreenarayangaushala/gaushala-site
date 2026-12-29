/** The real words, with made-up donation details marked as confirmed. For the tests only. */
import { OFFICIAL_LINKS as REAL, BANK as REAL_BANK } from "../../content/site.mjs";
export * from "../../content/site.mjs";
export const UPI = { id: "test@upi", qr: "/media/test-qr.png", confirmed: true };
export const BANK = { ...REAL_BANK, accountNumber: "000011112222", confirmed: true };
export const PHONE = { value: "+91 00000 00000", confirmed: true };
export const OFFICIAL_LINKS = REAL.map((l) => (l.key === "whatsapp" ? { ...l, url: "https://wa.me/910000000000", confirmed: true } : l));
