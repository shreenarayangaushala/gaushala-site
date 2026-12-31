#!/usr/bin/env node
/**
 * Builds the public site into dist/. No dependencies: plain HTML, one CSS file, one small script (static/copy.js).
 *
 *   node build.mjs            the real site (facts that are not confirmed are left out)
 *   node build.mjs --preview  for checking: unconfirmed facts are shown with a mark, and
 *                             search engines are told to stay away
 *
 * For tests: SITE_OUT sets the output folder, BUILD_DATE ("YYYY-MM-DD") sets today's date, and
 * EVENTS_FILE, GALLERY_FILE and SITE_FILE give other files to read the events, the gallery and the
 * facts from.
 */
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { POLICIES, UPDATED, EMAIL as PRIVACY_EMAIL } from "./content/privacy.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = process.env.SITE_OUT || join(ROOT, "dist");
const PREVIEW = process.argv.includes("--preview");
const { ALSO_KNOWN_AS, BANK, EMAIL, MAP, OFFICIAL_LINKS, PHONE, REGISTRATION, SITE_URL, T, UPI } = await import(process.env.SITE_FILE || "./content/site.mjs");
const { EVENTS } = await import(process.env.EVENTS_FILE || "./content/events.mjs");
const { MEDIA } = await import(process.env.GALLERY_FILE || "./content/gallery.mjs");

/** The cow and her calf are written into the page, not linked, so that the style sheet can move the tail and ears. */
const drawing = (name) => readFileSync(join(ROOT, "static/art", `${name}.svg`), "utf8").trim().replace("<svg ", '<svg aria-hidden="true" ');

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const todo = (t) => (PREVIEW ? ` <span class="todo">${esc(t.toConfirm)}</span>` : "");
/** On a narrow phone a long address may break after the @, and not in the middle of a word. */
const mail = (addr) => `<a class="email" href="mailto:${esc(addr)}">${esc(addr).replace("@", "@<wbr>")}</a>`;

/** Page paths, the same in both languages apart from the /en prefix. */
const PATHS = { home: "/", events: "/events/", gallery: "/gallery/", donate: "/donate/", contact: "/contact/", privacy: "/privacy/" };
const url = (lang, key) => (key === "privacy" || lang === "hi" ? PATHS[key] : `/en${PATHS[key]}`);

/** Today in India, so that an event moves to "past" at midnight there and not in London. */
const TODAY = process.env.BUILD_DATE || new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

/** What this build may show: everything in the preview, only confirmed entries on the real site. */
const lastDay = (e) => e.endDate || e.date;
const shownEvents = EVENTS.filter((e) => e.confirmed || PREVIEW).sort((a, b) => a.date.localeCompare(b.date));
const upcoming = shownEvents.filter((e) => lastDay(e) >= TODAY);
const past = shownEvents.filter((e) => lastDay(e) < TODAY).reverse();
const shownMedia = MEDIA.filter((m) => m.confirmed || PREVIEW);
const media = (type) => shownMedia.filter((m) => m.type === type);
/** A page with nothing real on it yet is kept out of search engines and the sitemap. */
const EMPTY = { events: !EVENTS.some((e) => e.confirmed), gallery: !MEDIA.some((m) => m.confirmed) };

/** Hindi | English as a sliding switch. Two plain links: the thumb slides when the page changes. */
function langSwitch(t, key) {
  const k = key === "404" ? "home" : key;
  const item = (lang, label) => `<a lang="${lang}" hreflang="${lang}" href="${url(lang, k)}"${t.lang === lang ? ' aria-current="true"' : ""}>${label}</a>`;
  return `<span class="langswitch" data-on="${t.lang}" role="group" aria-label="भाषा / Language"><span class="thumb" aria-hidden="true"></span>${item("hi", "हिन्दी")}${item("en", "English")}</span>`;
}

function jsonLd(t) {
  const hi = t.lang === "hi";
  const org = {
    "@type": "NGO",
    "@id": `${SITE_URL}/#org`,
    name: t.org,
    alternateName: [hi ? T.en.org : T.hi.org, ...ALSO_KNOWN_AS],
    url: SITE_URL + "/",
    logo: `${SITE_URL}/apple-touch-icon.png`,
    image: `${SITE_URL}/og.png`,
    description: t.homeDesc,
    email: EMAIL,
    foundingDate: "2020-02-13",
    identifier: REGISTRATION.number,
    areaServed: hi ? "बाड़मेर, राजस्थान" : "Barmer, Rajasthan",
    address: { "@type": "PostalAddress", addressLocality: hi ? "रडू (चैनपुरा)" : "Radu (Chainpura)", addressRegion: hi ? "राजस्थान" : "Rajasthan", postalCode: "344704", addressCountry: "IN" },
    geo: { "@type": "GeoCoordinates", latitude: MAP.lat, longitude: MAP.lng },
    hasMap: MAP.link,
  };
  if (PHONE.value && PHONE.confirmed) org.telephone = PHONE.value;
  const sameAs = OFFICIAL_LINKS.filter((l) => l.confirmed && /^https:/.test(l.url)).map((l) => l.url);
  if (sameAs.length) org.sameAs = sameAs;
  const site = { "@type": "WebSite", "@id": `${SITE_URL}/#site`, url: SITE_URL + "/", name: t.org, alternateName: t.orgShort, inLanguage: ["hi", "en"], publisher: { "@id": `${SITE_URL}/#org` } };
  return JSON.stringify({ "@context": "https://schema.org", "@graph": [org, site] }).replace(/</g, "\\u003c");
}

/** Phones only: donate, call and WhatsApp stay at the bottom of the screen and come to rest above the footer. */
function donateBar(t, key) {
  if (!["home", "events", "gallery", "contact"].includes(key)) return "";
  return `<div class="donatebar${key === "home" ? " late" : ""}"><a class="btn haldi" href="${url(t.lang, "donate")}">${esc(t.ctaDonate)}</a>${telUrl ? `<a class="btn line" href="${esc(telUrl)}" aria-label="${esc(t.askCall)}">${drawn("call")}</a>` : ""}${waUrl ? `<a class="btn line" href="${esc(waUrl)}" rel="noopener" aria-label="${esc(t.askWhatsapp)}">${waMark()}</a>` : ""}</div>\n`;
}

/** The time of day on each page: its sky, and the colour of the browser bar to go with it. */
const SKY = { home: ["dusk", "#1e2a5e"], donate: ["dawn", "#faebc2"], gallery: ["day", "#dce2f4"], contact: ["road", "#e6ad34"], events: ["fair", "#161f45"], privacy: ["quiet", "#161f45"], 404: ["quiet", "#161f45"] };

function layout(t, key, { title, description, body, head = "" }) {
  const other = t.lang === "hi" ? "en" : "hi";
  const canonical = SITE_URL + url(t.lang, key);
  const nav = ["home", "events", "gallery", "donate", "contact"]
    .map((k) => `<li><a href="${url(t.lang, k)}"${k === key ? ' aria-current="page"' : ""}>${esc(t.nav[k])}</a></li>`)
    .join("");
  const alternates = key === "privacy" || key === "404" ? "" : `
<link rel="alternate" hreflang="hi" href="${SITE_URL + url("hi", key)}">
<link rel="alternate" hreflang="en" href="${SITE_URL + url("en", key)}">
<link rel="alternate" hreflang="x-default" href="${SITE_URL + url("hi", key)}">`;
  return `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${PREVIEW || key === "404" || EMPTY[key] ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}${alternates}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(t.org)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:locale" content="${t.lang === "hi" ? "hi_IN" : "en_IN"}">
<meta property="og:image" content="${SITE_URL}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="${SKY[key][1]}">
<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48">
<link rel="icon" href="/icon-192.png" sizes="192x192" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/tiro-devanagari-hindi-${t.lang === "hi" ? "devanagari" : "latin"}-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">${key === "home" ? `\n<script type="application/ld+json">${jsonLd(t)}</script>` : ""}${head}
</head>
<body class="${SKY[key][0]}">
<a class="skip" href="#main">${esc(t.skip)}</a>
${PREVIEW ? '<div class="previewbar">Preview · जांच के लिए · not the live site</div>' : ""}
<header class="top"><div class="wrap">
<a class="brand" href="${t.home}"><img src="/logo.webp" width="480" height="480" alt="">${esc(t.orgShort)}</a>
<nav aria-label="${t.lang === "hi" ? "मुख्य" : "Main"}"><ul>${nav}</ul></nav>
${langSwitch(t, key)}
</div></header>
<main id="main">
${body}
</main>
${donateBar(t, key)}<footer><img class="night" src="/art/night.svg" width="2400" height="330" alt="" loading="lazy"><div class="ground"><div class="wrap">
<div class="who">
<img src="/logo.webp" width="480" height="480" alt="" loading="lazy">
<div><p class="name">${esc(t.org)}</p>
<p>${esc(t.place)} 344704</p>
<p class="small">${esc(t.footReg)} ${esc(REGISTRATION.number)}</p></div>
</div>
<div>
${socialIcons(t)}
<ul><li><a href="${url(t.lang, "events")}">${esc(t.nav.events)}</a></li><li><a href="${url(t.lang, "gallery")}">${esc(t.nav.gallery)}</a></li><li><a href="${url(t.lang, "donate")}">${esc(t.nav.donate)}</a></li><li><a href="${url(t.lang, "contact")}">${esc(t.nav.contact)}</a></li><li><a href="${PATHS.privacy}">${esc(t.privacyTitle)}</a></li></ul>
<p class="small">© ${new Date().getFullYear()} ${esc(t.footRights)}</p>
</div>
</div></div></footer>
</body>
</html>
`;
}

/** The top of every page but the home page: its title in a wide drawn landscape, each at its own time of day. */
function smallCover(t, title, lede, sky = "quiet") {
  return `<div class="scene cover">
<div class="sky"></div>${["fair", "quiet"].includes(sky) ? '<div class="stars"></div>' : ""}
<img class="land" src="/art/${sky}.svg" width="2400" height="400" alt="">
<div class="wrap">
<h1>${esc(title)}</h1>
${lede ? `<p class="lede">${esc(lede)}</p>` : ""}
</div>
</div>`;
}

/** Ways to reach the gaushala that may be shown: only a wa.me link opens a chat. */
const waUrl = OFFICIAL_LINKS.find((l) => l.key === "whatsapp" && l.url.startsWith("https://wa.me/") && (l.confirmed || PREVIEW))?.url;
const telUrl = PHONE.value && (PHONE.confirmed || PREVIEW) ? `tel:${PHONE.value.replace(/[^+\d]/g, "")}` : "";
const showUpi = Boolean(UPI.id && UPI.qr && (UPI.confirmed || PREVIEW));
const showBank = BANK.confirmed || PREVIEW;
const askButtons = (t) => [
  waUrl && `<a class="btn line" href="${esc(waUrl)}" rel="noopener">${esc(t.askWhatsapp)}</a>`,
  telUrl && `<a class="btn line" href="${esc(telUrl)}">${esc(t.askCall)}</a>`,
].filter(Boolean).join("");

/** Line drawings for the quick links, on a 32 by 32 grid. */
const DRAWN = {
  accounts: "M7 4h16a3 3 0 0 1 3 3v21H9a3 3 0 0 1-3-3V5M6 25a3 3 0 0 1 3-3h17M12 9h8M12 13h8M12 17h5",
  call: "M7 4h5l3 7-3 3c1 3 3 5 6 6l3-3 7 3v5c0 2-1 3-3 3C13 27 5 19 4 7c0-2 1-3 3-3z",
  way: "M16 29c6-8 9-12 9-16a9 9 0 0 0-18 0c0 4 3 8 9 16zM16 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z",
};
const drawn = (k) => `<svg class="drawn" width="34" height="34" viewBox="0 0 32 32" aria-hidden="true"><path d="${DRAWN[k]}"/></svg>`;

const waMark = () => `<svg class="mark" width="34" height="34" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS.whatsapp}"/></svg>`;

const COPY = '<svg viewBox="0 0 24 24" aria-hidden="true"><g class="two"><rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M15.5 8.5v-3a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"/></g><path class="tick" d="M4.5 12.5l5 5 10-11"/></svg>';

/**
 * Giving by UPI, on the home page and on Donate. The UPI id has a row of its own under the QR code, never
 * beside it, so that no part of it can be covered. On a phone the button opens a UPI app.
 */
function upiPanel(t, { level, title, text, more = "", size }) {
  const link = UPI.link || `upi://pay?pa=${UPI.id}&pn=${encodeURIComponent(T.en.org)}&cu=INR`;
  return `<div class="panel upi framed haldi${more ? " brief" : ""}"><div class="say"><h${level}>${esc(title)}${UPI.confirmed ? "" : todo(t)}</h${level}><p>${esc(text)}</p></div>
<p class="upiid"><span class="id">${esc(UPI.id)}</span><button type="button" hidden aria-label="${esc(t.upiCopy)}" title="${esc(t.upiCopy)}" data-done="${esc(t.upiCopied)}">${COPY}</button><span class="said" role="status"></span></p>
<p class="actions"><a class="btn neel phone" href="${esc(link)}">${esc(t.upiOpen)}</a>${more}</p>
<div class="scan"><p class="phone">${esc(t.upiQrNote)}</p><img class="qr" src="${esc(UPI.qr)}" width="${size}" height="${size}" alt="${esc(t.upiQrAlt)}"></div></div><script src="/copy.js" defer></script>`;
}

/** Short facts side by side on a wide screen, label beside value on a phone. "a · b" is two facts in one cell. */
function strip(title, rows) {
  return `<div class="ledger strip visit"><h3>${esc(title)}</h3><dl>
${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v.split(" · ").map((x) => `<span>${esc(x)}</span>`).join(" ")}</dd></div>`).join("\n")}
</dl></div>`;
}

/** The daily work: four small drawings with a line under each. */
function work(t) {
  return `<ul class="work">${t.work.map(([h, p], i) => `<li><img src="/art/work-${["shelter", "fodder", "care", "accounts"][i]}.svg" width="240" height="150" alt="" loading="lazy"><div><h3>${esc(h)}</h3><p>${esc(p)}</p></div></li>`).join("")}</ul>`;
}

/** How to come and see: green is the colour of visiting on every page. */
function visit(t) {
  const [, text] = t.help[1];
  return `<div class="panel green visit framed"><div><h2>${esc(t.help[1][0])}</h2><p>${esc(text)}</p><address>${t.address.map(esc).join("<br>")}</address><p class="actions"><a class="btn light" href="${esc(MAP.directions)}" rel="noopener">${esc(t.quickWay)}</a></p></div>${near(t, 5)}</div>`;
}
const near = (t, count) => `<ul class="near">${t.reachRows.slice(0, count).map(([place, far]) => `<li><b>${esc(place)}</b> <span>${esc(far.split(" · ")[0])}</span></li>`).join("")}</ul>`;

/** Shown in place of events or photos while there are none: a short notice, and beside it how to visit. */
function nothingYet(t, title, lines, actions, more = "") {
  return `<section><div class="wrap"><div class="notyet">
<div class="notice"><h2>${esc(title)}</h2>${lines}${actions ? `<p class="actions">${actions}</p>` : ""}</div>
${visit(t)}
</div>${more}</div></section>`;
}

function ledger(title, rows, mark = "", foot = "") {
  return `<div class="ledger framed"><h3>${esc(title)}${mark}</h3><dl>
${rows.map(([k, v, cls]) => `<div><dt>${esc(k)}</dt><dd${cls ? ` class="${cls}"` : ""}>${esc(v).replaceAll("/", "/<wbr>")}</dd></div>`).join("\n")}
</dl>${foot}</div>`;
}

/** The bank account, on the home page and on Donate. Only for use when showBank is true. */
function bankLedger(t, foot) {
  const hi = t.lang === "hi", L = t.bankLabels;
  return ledger(t.bankTitle, [
    ...(BANK.accountNameHi && BANK.accountNameEn ? [[L.name, hi ? BANK.accountNameHi : BANK.accountNameEn]] : []),
    [L.number, BANK.accountNumber, "figure"],
    [L.ifsc, BANK.ifsc, "figure"],
    [L.bank, hi ? BANK.bankHi : BANK.bankEn],
    [L.branch, hi ? BANK.branchHi : BANK.branchEn],
  ], BANK.confirmed ? "" : todo(t), foot);
}

function dateParts(iso, lang) {
  const d = new Date(`${iso}T00:00:00Z`);
  const f = (o) => new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", { timeZone: "UTC", ...o }).format(d);
  return { day: String(d.getUTCDate()), month: f({ month: "long" }), year: String(d.getUTCFullYear()), weekday: f({ weekday: "long" }) };
}

/** "15 February 2027, Monday", or "10 April to 12 April 2027" for an event of several days. */
function eventDate(t, e) {
  const a = dateParts(e.date, t.lang);
  if (!e.endDate || e.endDate === e.date) return `${a.day} ${a.month} ${a.year}, ${a.weekday}`;
  const b = dateParts(e.endDate, t.lang);
  return `${a.day} ${a.month}${a.year === b.year ? "" : ` ${a.year}`}${t.dateRange}${b.day} ${b.month} ${b.year}`;
}

/** One event: the date as a stamp on the left, then the name, when and where. */
function eventCard(t, e, cls = "") {
  const L = t.lang, p = dateParts(e.date, L), lab = t.eventLabels;
  const rows = [
    [lab.date, `<time datetime="${e.date}">${esc(eventDate(t, e))}</time>`],
    e.time && [lab.time, esc(e.time[L])],
    e.place && [lab.place, esc(e.place[L])],
  ].filter(Boolean);
  return `<article class="event${cls ? ` ${cls}` : ""}">
<p class="datebox" aria-hidden="true"><span class="day">${p.day}</span><span class="month">${esc(p.month)}</span><span class="year">${p.year}</span></p>
<div>
<h3>${esc(e.title[L])}${e.confirmed ? "" : todo(t)}</h3>
<dl class="when">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join("")}</dl>
${e.text ? `<p class="text">${esc(e.text[L])}</p>` : ""}
</div>
</article>`;
}

/** One photo or video. Without a file it is an empty frame that says what is coming. */
function tile(t, m) {
  const L = t.lang, video = m.type === "video", cap = m.caption ? m.caption[L] : "";
  const img = (src, alt) => `<img src="${esc(src)}"${m.width && src === m.src ? ` width="${m.width}" height="${m.height}"` : ""} alt="${esc(alt)}"${m.focus && src === m.src ? ` style="object-position: ${esc(m.focus)}"` : ""} loading="lazy" decoding="async">`;
  let frame, large = "";
  if (video && m.src) frame = `<video class="frame" controls preload="none"${m.poster ? ` poster="${esc(m.poster)}"` : ""} src="${esc(m.src)}"></video>`;
  else if (video && m.youtube) frame = `<a class="frame play" href="https://www.youtube.com/watch?v=${esc(m.youtube)}" rel="noopener" aria-label="${esc(`${t.watchVideo}: ${cap}`)}">${m.poster ? img(m.poster, "") : ""}</a>`;
  else if (!video && m.src) {
    // The browser's own pop-up, without a script: X, Esc or a tap outside closes it. Older browsers get the link.
    const id = `photo-${m.src.split("/").pop().replace(/\W+/g, "-")}`, label = esc(`${t.photoOpen}: ${cap}`);
    frame = `<div class="frame photo">${img(m.src, cap)}<button type="button" class="open" popovertarget="${esc(id)}" aria-label="${label}"></button><a class="open" href="${esc(m.src)}" aria-label="${label}"></a></div>`;
    large = `<div class="large" id="${esc(id)}" popover role="dialog" aria-label="${esc(cap)}"><img src="${esc(m.src)}" width="${m.width}" height="${m.height}" alt="${esc(cap)}" loading="lazy" decoding="async" style="--w: ${m.width}px"><p>${esc(cap)}</p><button type="button" class="close" popovertarget="${esc(id)}" popovertargetaction="hide" aria-label="${esc(t.photoClose)}" title="${esc(t.photoClose)}" autofocus><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div>`;
  }
  else frame = `<div class="frame empty${video ? " play" : ""}"><span>${esc(video ? t.videoSoon : t.photoSoon)}</span></div>`;
  // The shape of the picture, so that tall and wide ones can stand in one row at the same height.
  const shape = m.width && m.height ? m.width / m.height : video ? 16 / 9 : 4 / 3;
  return `<figure class="tile${video ? " video" : ""}${shape < 1 ? " tall" : ""}" style="--shape: ${+shape.toFixed(4)}">${frame}${cap ? `<figcaption>${esc(cap)}${m.confirmed ? "" : todo(t)}</figcaption>` : ""}${large}</figure>`;
}

/** Brand marks from Simple Icons (CC0); the envelope is our own. All drawn on a 24 by 24 grid. */
const ICONS = {
  facebook: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
  whatsapp: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",
  instagram: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
  youtube: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  email: "M3 5h18a1 1 0 0 1 1 1v.4l-10 6.2L2 6.4V6a1 1 0 0 1 1-1zm19 3.75V18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8.75l10 6.2 10-6.2z",
};

/**
 * The official pages, as a row of icons in the footer of every page. A link that is filled in and
 * confirmed is on the real site; the rest are left out there. The preview shows all of them: a link
 * that is not confirmed yet works, and one not filled in is a faint icon marked "coming soon".
 */
function socialIcons(t) {
  const items = OFFICIAL_LINKS.filter((l) => PREVIEW || (l.url && l.confirmed)).map((l) => {
    const name = t.linkNames[l.key];
    const svg = `<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[l.key]}"/></svg>`;
    const item = l.url
      ? `<a href="${esc(l.url)}"${/^https?:/.test(l.url) ? ' rel="noopener"' : ""} aria-label="${esc(name)}" title="${esc(name)}">${svg}</a>`
      : `<span role="img" aria-label="${esc(`${name}: ${t.linkSoon}`)}" title="${esc(`${name}: ${t.linkSoon}`)}">${svg}</span>`;
    return `<li data-link="${l.key}">${item}</li>`;
  }).join("");
  if (!items) return "";
  return `<ul class="social" aria-label="${esc(t.linksTitle)}">${items}</ul>`;
}

const BIRD = '<svg viewBox="0 0 40 20" width="40" height="20"><path d="M20 12C15 3 8 2 1 5C8 5 13 9 18 15C19 17 21 17 22 15C27 9 32 5 39 5C32 2 25 3 20 12Z"/></svg>';

/** The pictures that pass behind the drawn sand on the home page, one for each part of the day. */
const HOURS = [["dawn", 1080, 1053], ["day", 1080, 1191], ["afternoon", 1080, 949], ["dusk", 1080, 1101]];

function home(t) {
  const quick = [
    waUrl && [waMark(), waUrl, t.linkNames.whatsapp, t.quickAsk, "visit"],
    [drawn("way"), MAP.directions, t.quickWay, t.quickWayFrom, "visit"],
    [drawn("accounts"), "#registration", t.quickReg, REGISTRATION.number, "record"],
  ].filter(Boolean);
  const film = media("video").find((m) => m.home);
  const give = showUpi ? upiPanel(t, { level: 2, title: t.upiHome, text: t.donateIntro, more: `<a class="btn line" href="${url(t.lang, "donate")}">${esc(t.otherWays)}</a>`, size: 210 }) : "";
  const body = `<div class="opening${give ? " gives" : ""}"><div class="scene hero">
<div class="hours">${HOURS.map(([hour, w, h], i) => `<div class="hour ${hour}"><img src="/media/hero-${hour}.webp" width="${w}" height="${h}" alt="" srcset="/media/hero-${hour}.webp 1080w, /media/hero-${hour}-large.webp 1800w, /media/hero-${hour}-xl.webp 2560w" sizes="(min-width: 760px) max(60rem, 50vw + 26rem), 70vw"${i ? "" : ' fetchpriority="high"'}></div>`).join("")}</div>
<div class="picture" role="img" aria-label="${esc(t.artAlt)}">
<div class="birds">${BIRD.repeat(5)}</div>
<img class="land" src="/art/home-stage.svg" width="2400" height="640" alt="">
<div class="herd">${drawing("cow")}${drawing("calf")}</div>
</div>
<div class="wrap">
<p class="invocation" lang="hi">${esc(t.invocation)}</p>
<h1>${esc(t.org)}</h1>
<p class="place">${esc(t.place)}</p>
<p class="tagline">${esc(t.tagline)}</p>
<p class="actions"><a class="btn haldi" href="${url(t.lang, "donate")}">${esc(t.ctaDonate)}</a>${telUrl ? `<a class="btn ghost" href="${esc(telUrl)}">${drawn("call")}<span><span class="vh">${esc(t.askCall)}: </span>${esc(PHONE.value)}</span></a>` : ""}</p>
</div>
</div>
${give && `<div class="wrap give">${give}</div>`}</div>
<div class="wrap"><ul class="quick">${quick.map(([icon, href, name, text, job]) => `<li class="${job}"><a href="${esc(href)}"${/^https:/.test(href) ? ' rel="noopener"' : ""}>${icon}<span><b>${esc(name)}</b><span>${esc(text).replaceAll("/", "/<wbr>")}</span></span></a></li>`).join("")}</ul></div>

<section><div class="wrap">
<div class="about">
<div><h2>${esc(t.aboutTitle)}</h2><div class="prose">${t.about.map((p) => `<p>${esc(p)}</p>`).join("")}</div></div>
<div id="registration">${ledger(t.regTitle, t.reg)}</div>
</div>
<h2>${esc(t.workTitle)}</h2>
${work(t)}
</div></section>

<section class="sand"><div class="wrap">
<h2>${esc(t.helpTitle)}</h2>
<div class="pair">${t.help.map(([h, p, k, more]) => {
    const link = (cls) => `<a class="btn ${cls}" href="${url(t.lang, k)}">${esc(more)}</a>`;
    if (k === "donate" && showBank) return bankLedger(t, `<p class="foot">${link("haldi")}</p>`);
    return `<div class="panel ${k === "donate" ? "haldi" : "green framed"}"><div><h3>${esc(h)}</h3><p>${esc(p)}</p><p class="actions">${link(k === "donate" ? "neel" : "light")}</p></div>${k === "contact" ? near(t, 5) : ""}</div>`;
  }).join("")}</div>
</div></section>${upcoming.length ? `

<section id="events"><div class="wrap">
<h2>${esc(t.nextEventTitle)}</h2>
<div class="events">${eventCard(t, upcoming[0])}</div>
<p class="seeall"><a href="${url(t.lang, "events")}">${esc(t.eventsAll)}</a></p>
</div></section>` : ""}${media("photo").length ? `

<section${upcoming.length ? ' class="sand"' : ""} id="gallery"><div class="wrap">
<h2>${esc(t.galleryTitle)}</h2>
${film ? `<div class="withfilm"><div class="tiles videos">${tile(t, film)}</div><div class="tiles">${media("photo").slice(0, 5).map((m) => tile(t, m)).join("")}</div></div>` : `<div class="tiles short">${media("photo").slice(0, 4).map((m) => tile(t, m)).join("")}</div>`}
<p class="seeall"><a href="${url(t.lang, "gallery")}">${esc(t.galleryAll)}</a></p>
</div></section>` : ""}`;
  return layout(t, "home", { title: t.homeTitle, description: t.homeDesc, body });
}

function events(t) {
  const body = `${smallCover(t, t.eventsTitle, t.eventsIntro, "fair")}
${upcoming.length ? `<section><div class="wrap">
<h2>${esc(t.upcomingTitle)}</h2>
<div class="events">${upcoming.map((e) => eventCard(t, e)).join("\n")}</div>
<p class="note">${esc(t.eventsAsk)} ${mail(EMAIL)}</p>
</div></section>` : nothingYet(t, t.eventsSoonHead, `<p>${esc(t.eventsSoon)}</p><p>${esc(t.eventsAsk)} ${mail(EMAIL)}</p>`, waUrl ? `<a class="btn line" href="${esc(waUrl)}" rel="noopener">${esc(t.eventsAskDate)}</a>` : "")}${past.length ? `

<section class="sand"><div class="wrap">
<h2>${esc(t.pastTitle)}</h2>
<div class="events">${past.map((e) => eventCard(t, e, "past")).join("\n")}</div>
</div></section>` : ""}`;
  // Search engines are told about events that are fixed and still to come.
  const listed = upcoming.filter((e) => e.confirmed).map((e) => ({
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.title[t.lang],
    startDate: e.date,
    endDate: lastDay(e),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    // Only what is known: no entry fee ("offers") or performer until the gaushala gives them.
    description: e.text ? e.text[t.lang] : `${e.title[t.lang]}: ${eventDate(t, e)}, ${[e.place ? e.place[t.lang] : t.org, ...t.address.slice(1)].join(", ")}`,
    image: [`${SITE_URL}/media/aerial.jpg`], // the place itself, from above
    location: { "@type": "Place", name: e.place ? e.place[t.lang] : t.org, address: t.address.slice(1).join(", ") },
    organizer: { "@id": `${SITE_URL}/#org`, "@type": "NGO", name: t.org, url: `${SITE_URL}/` },
  }));
  const head = listed.length ? `\n<script type="application/ld+json">${JSON.stringify(listed).replace(/</g, "\\u003c")}</script>` : "";
  return layout(t, "events", { title: t.eventsPageTitle, description: t.eventsDesc, body, head });
}

function gallery(t) {
  // Only the kinds there is something of. With nothing at all, one line and an invitation to visit.
  const kinds = [["photo", t.photosTitle, "tiles"], ["video", t.videosTitle, "tiles videos"]].filter(([type]) => media(type).length);
  const sections = kinds.map(([type, title, cls], i) => `<section${i ? ' class="sand"' : ""}><div class="wrap">
<h2>${esc(title)}</h2>
<div class="${cls}">${media(type).map((m) => tile(t, m)).join("")}</div>
</div></section>`).join("\n\n");
  const soon = nothingYet(t, t.gallerySoon, `<p>${esc(t.galleryVisit)}</p>`, `<a class="btn line" href="${url(t.lang, "contact")}">${esc(t.galleryVisitLink)}</a>`, `<h2>${esc(t.workTitle)}</h2>${work(t)}`);
  const body = `${smallCover(t, t.galleryTitle, t.galleryIntro, "day")}
${sections || soon}`;
  return layout(t, "gallery", { title: t.galleryPageTitle, description: t.galleryDesc, body });
}

function donate(t) {
  const hi = t.lang === "hi";
  const bank = showBank
    ? bankLedger(t, `<p class="foot">${esc(t.quickReg)} · ${esc(t.footReg)} <b>${esc(REGISTRATION.number)}</b></p>`)
    : `<div class="panel records"><div><h2>${esc(t.bankTitle)}</h2><p>${esc(t.bankAsk)} ${mail(EMAIL)}</p></div></div>`;
  const upi = showUpi
    ? upiPanel(t, { level: 2, title: t.upiTitle, text: t.upiText, size: 250 })
    : PREVIEW ? `<div class="panel haldi"><div><h2>${esc(t.upiTitle)}${todo(t)}</h2><p>${esc(t.upiMissing)}</p></div></div>` : "";
  const ask = askButtons(t);
  const receipt = showBank || showUpi ? `<div class="records">${drawn("accounts")}<div><h2>${esc(t.receiptTitle)}</h2><p>${esc(t.bankAfter)} ${mail(EMAIL)}</p>${ask ? `<p class="actions">${ask}</p>` : ""}</div></div>` : "";
  const body = `${smallCover(t, t.donateTitle, t.donateIntro, "dawn")}
<section><div class="wrap">
<div class="pay${upi ? "" : " one"}">
${upi}
${bank}
</div>
<div class="then">
${receipt}
<div class="visit">${drawn("way")}<div><h2>${esc(t.officeTitle)}</h2><p>${esc(t.officeText)}</p><address>${t.address.map(esc).join("<br>")}</address><p class="actions"><a class="btn line" href="${esc(MAP.directions)}" rel="noopener">${esc(t.reachDirections)}</a></p></div></div>
</div>
<p class="note">${esc(t.privacyNote)} <a href="${PATHS.privacy}">${esc(t.privacyLink)}</a>${hi ? " " : ""}${esc(t.privacyNoteEnd)}</p>
</div></section>`;
  return layout(t, "donate", { title: t.donatePageTitle, description: t.donateDesc, body });
}

/** Google's own embed address for a place: a live map with the listing's pin, in the page's language. */
function mapEmbed(lang) {
  const place = `!1s${encodeURIComponent(MAP.placeId)}!2s${encodeURIComponent(MAP.placeName)}`;
  return `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d${MAP.span}!2d${MAP.lng}!3d${MAP.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2${place}!5e0!3m2!1s${lang}!2sin`;
}

function contact(t) {
  const rows = [
    [t.addressTitle, `<address>${t.address.map(esc).join("<br>")}</address>`],
    telUrl ? [t.phoneTitle, `<a class="tel" href="${esc(telUrl)}">${esc(PHONE.value)}</a>${PHONE.confirmed ? "" : todo(t)}`]
      : PREVIEW && [t.phoneTitle, `${esc(t.phoneMissing)}${todo(t)}`],
    [t.emailTitle, mail(EMAIL)],
  ].filter(Boolean);
  // The number itself is a link here, so only WhatsApp needs a button.
  const ask = waUrl ? `<a class="btn line" href="${esc(waUrl)}" rel="noopener">${esc(t.askWhatsapp)}</a>` : "";
  const body = `${smallCover(t, t.contactTitle, t.place, "road")}
<section id="reach"><div class="wrap">
<div class="find">
<div class="panel leaf framed green-edge"><div>
<dl class="facts">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join("")}</dl>
${ask ? `<p class="actions">${ask}</p>` : ""}
</div></div>
<figure class="map">
<iframe src="${esc(mapEmbed(t.lang))}" title="${esc(t.mapTitle)}" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>
</figure>
</div>
<div class="way">
<div><h2>${esc(t.reachTitle)}</h2><div class="prose">${t.reach.map((p) => `<p>${esc(p)}</p>`).join("")}</div></div>
<p class="actions"><a class="btn green" href="${esc(MAP.directions)}" rel="noopener">${esc(t.reachDirections)}</a><a class="btn line" href="${esc(MAP.link)}" rel="noopener">${esc(t.reachOpen)}</a></p>
</div>
${strip(t.reachTableTitle, t.reachRows)}
<p class="note">${esc(t.reachNote)}</p>
</div></section>`;
  return layout(t, "contact", { title: t.contactPageTitle, description: t.contactDesc, body });
}

/** One page, both languages, as in the management app: Meta and donors read the same text. */
function privacy() {
  const t = T.hi;
  const articles = POLICIES.map((p) => `<article lang="${p.lang}">
<p class="org">${esc(p.org)}</p><p class="meta">${esc(p.place)}</p>
<h2>${esc(p.title)}</h2><p class="meta">${esc(p.updated)}: ${UPDATED}</p>
<p>${esc(p.intro)}</p>
${p.parts.map((part) => `<h3>${esc(part.title)}</h3><ul>${part.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`).join("\n")}
<p>${esc(p.contact)}: ${mail(PRIVACY_EMAIL)}</p>
</article>`).join("\n");
  const body = `${smallCover(t, "गोपनीयता नीति / Privacy policy", "")}
<section><div class="wrap"><div class="policy">${articles}</div></div></section>`;
  return layout(t, "privacy", { title: "गोपनीयता नीति / Privacy policy · नारायण गौशाला", description: POLICIES[0].intro, body });
}

function notFound() {
  const t = T.hi, e = T.en;
  const body = `${smallCover(t, `${t.notFoundTitle} / ${e.notFoundTitle}`, "")}
<section><div class="wrap stack">
<p>${esc(t.notFoundText)} <a href="/">${esc(t.notFoundLink)}</a></p>
<p lang="en">${esc(e.notFoundText)} <a href="/en/">${esc(e.notFoundLink)}</a></p>
</div></section>`;
  return layout(t, "404", { title: `${t.notFoundTitle} · ${t.orgShort}`, description: t.notFoundText, body });
}

function write(path, html) {
  const file = join(OUT, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(ROOT, "static"), OUT, { recursive: true });
writeFileSync(join(OUT, "styles.css"), readFileSync(join(ROOT, "src/styles.css")));

const pages = [];
for (const t of [T.hi, T.en]) {
  for (const [key, make] of [["home", home], ["events", events], ["gallery", gallery], ["donate", donate], ["contact", contact]]) {
    const p = url(t.lang, key);
    write(join(p, "index.html"), make(t));
    pages.push(p);
  }
}
write("privacy/index.html", privacy());
pages.push(PATHS.privacy);
write("404.html", notFound());

writeFileSync(join(OUT, "robots.txt"), PREVIEW ? "User-agent: *\nDisallow: /\n" : `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
const today = new Date().toISOString().slice(0, 10);
const sitemapEntry = (lang, key) => {
  const alt = key === "privacy" ? "" : ["hi", "en"].map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL + url(l, key)}"/>`).join("") + `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL + url("hi", key)}"/>`;
  return `<url><loc>${SITE_URL + url(lang, key)}</loc><lastmod>${today}</lastmod>${alt}</url>`;
};
writeFileSync(join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${["home", "events", "gallery", "donate", "contact"].filter((k) => !EMPTY[k]).flatMap((k) => [sitemapEntry("hi", k), sitemapEntry("en", k)]).join("\n")}
${sitemapEntry("hi", "privacy")}
</urlset>
`);

console.log(`${PREVIEW ? "Preview" : "Live"} build: ${pages.length + 1} pages in dist/`);
if (!PREVIEW) {
  if (!BANK.confirmed) console.log("  Left out: bank details (not confirmed)");
  if (!PHONE.confirmed || !PHONE.value) console.log("  Left out: mobile number (not given or not confirmed)");
  if (!UPI.confirmed || !UPI.id || !UPI.qr) console.log("  Left out: UPI (not given or not confirmed)");
  if (EMPTY.events) console.log("  Events: none confirmed, so the events page says the date is to be announced and the home page leaves events out");
  if (EMPTY.gallery) console.log("  Gallery: no confirmed photos or videos, so the gallery page says they are coming and the home page leaves them out");
  const soon = OFFICIAL_LINKS.filter((l) => !l.url || !l.confirmed).map((l) => l.key);
  if (soon.length) console.log(`  Left out: footer icons for ${soon.join(", ")} (link not given or not confirmed)`);
}
