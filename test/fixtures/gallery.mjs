/** Made-up media for the tests only. */
const cap = (n) => ({ hi: `चित्र ${n}`, en: `Photo ${n}` });
export const MEDIA = [
  ...[1, 2, 3, 4, 5].map((n) => ({ type: "photo", src: `/media/p${n}.jpg`, width: 1600, height: 1200, caption: cap(n), confirmed: true })),
  { type: "photo", src: "/media/secret.jpg", caption: { hi: "अपुष्ट चित्र", en: "Unconfirmed photo" }, confirmed: false },
  { type: "video", youtube: "abc123XYZ_-", poster: "/media/v1.jpg", caption: { hi: "यूट्यूब वीडियो", en: "YouTube video" }, confirmed: true },
  { type: "video", src: "/media/v2.mp4", poster: "/media/v2.jpg", caption: { hi: "छोटा वीडियो", en: "Short video" }, confirmed: true },
];
