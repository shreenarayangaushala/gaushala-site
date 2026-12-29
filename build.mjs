#!/usr/bin/env node
/**
 * Builds the public site into dist/. No dependencies: plain HTML, one CSS file, no JavaScript.
 *
 *   node build.mjs            the real site (facts that are not confirmed are left out)
 *   node build.mjs --preview  for checking: unconfirmed facts are shown with a mark, and
 *                             search engines are told to stay away
 *
 * For tests: SITE_OUT sets the output folder, BUILD_DATE ("YYYY-MM-DD") sets today's date, and
 * EVENTS_FILE and GALLERY_FILE give other files to read the events and the gallery from.
 */
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ALSO_KNOWN_AS, BANK, EMAIL, MAP, OFFICIAL_LINKS, PHONE, REGISTRATION, SITE_URL, T } from "./content/site.mjs";
import { POLICIES, UPDATED, EMAIL as PRIVACY_EMAIL } from "./content/privacy.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = process.env.SITE_OUT || join(ROOT, "dist");
const PREVIEW = process.argv.includes("--preview");
const { EVENTS } = await import(process.env.EVENTS_FILE || "./content/events.mjs");
const { MEDIA } = await import(process.env.GALLERY_FILE || "./content/gallery.mjs");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const todo = (t) => (PREVIEW ? ` <span class="todo">${esc(t.toConfirm)}</span>` : "");
const mail = (addr) => `<a class="email" href="mailto:${esc(addr)}">${esc(addr)}</a>`;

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
/** Until there is something real to show, these are the empty frames on the real site. */
const EMPTY_MEDIA = [...Array(6).fill({ type: "photo" }), ...Array(3).fill({ type: "video" })];
const media = (type) => {
  const real = shownMedia.filter((m) => m.type === type);
  return real.length ? real : EMPTY_MEDIA.filter((m) => m.type === type);
};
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
<meta name="theme-color" content="#1e2a5e">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-48.png" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/tiro-devanagari-hindi-${t.lang === "hi" ? "devanagari" : "latin"}-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">${key === "home" ? `\n<script type="application/ld+json">${jsonLd(t)}</script>` : ""}${head}
</head>
<body>
<a class="skip" href="#main">${esc(t.skip)}</a>
${PREVIEW ? '<div class="previewbar">Preview · जांच के लिए · not the live site</div>' : ""}
<header class="top"><div class="wrap">
<a class="brand" href="${t.home}">${esc(t.org)}</a>
<nav aria-label="${t.lang === "hi" ? "मुख्य" : "Main"}"><ul>${nav}</ul></nav>
${langSwitch(t, key)}
</div></header>
<main id="main">
${body}
</main>
<footer class="bootee"><div class="wrap">
<div>
<p class="name">${esc(t.org)}</p>
<p>${esc(t.place)} 344704</p>
<p class="small">${esc(t.footReg)} ${esc(REGISTRATION.number)}</p>
</div>
<div>
<ul><li><a href="${url(t.lang, "events")}">${esc(t.nav.events)}</a></li><li><a href="${url(t.lang, "gallery")}">${esc(t.nav.gallery)}</a></li><li><a href="${url(t.lang, "donate")}">${esc(t.nav.donate)}</a></li><li><a href="${url(t.lang, "contact")}">${esc(t.nav.contact)}</a></li><li><a href="${PATHS.privacy}">${esc(t.privacyTitle)}</a></li></ul>
<p class="small">© ${new Date().getFullYear()} ${esc(t.footRights)}</p>
</div>
</div></footer>
</body>
</html>
`;
}

function smallCover(t, title, lede) {
  return `<div class="bootee cover small"><div class="wrap">
<p class="invocation" lang="hi">${esc(t.invocation)}</p>
<h1>${esc(title)}</h1>
${lede ? `<p class="lede">${esc(lede)}</p>` : ""}
</div></div>`;
}

function ledger(title, rows, mark = "") {
  return `<div class="ledger"><h3>${esc(title)}${mark}</h3><dl>
${rows.map(([k, v, cls]) => `<div><dt>${esc(k)}</dt><dd${cls ? ` class="${cls}"` : ""}>${esc(v)}</dd></div>`).join("\n")}
</dl></div>`;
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

/** Shown in place of an event while no date is fixed. */
function eventSoon(t) {
  return `<div class="event soon">
<p class="datebox" aria-hidden="true"><span class="month">${esc(t.eventsSoonBox)}</span></p>
<div><h3>${esc(t.eventsSoonHead)}</h3><p class="text">${esc(t.eventsSoon)}</p></div>
</div>`;
}

/** One photo or video. Without a file it is an empty frame that says what is coming. */
function tile(t, m) {
  const L = t.lang, video = m.type === "video", cap = m.caption ? m.caption[L] : "";
  const img = (src, alt) => `<img src="${esc(src)}"${m.width && src === m.src ? ` width="${m.width}" height="${m.height}"` : ""} alt="${esc(alt)}" loading="lazy" decoding="async">`;
  let frame;
  if (video && m.src) frame = `<video class="frame" controls preload="none"${m.poster ? ` poster="${esc(m.poster)}"` : ""} src="${esc(m.src)}"></video>`;
  else if (video && m.youtube) frame = `<a class="frame play" href="https://www.youtube.com/watch?v=${esc(m.youtube)}" rel="noopener" aria-label="${esc(`${t.watchVideo}: ${cap}`)}">${m.poster ? img(m.poster, "") : ""}</a>`;
  else if (!video && m.src) frame = `<a class="frame" href="${esc(m.src)}">${img(m.src, cap)}</a>`;
  else frame = `<div class="frame empty${video ? " play" : ""}"><span>${esc(video ? t.videoSoon : t.photoSoon)}</span></div>`;
  return `<figure class="tile${video ? " video" : ""}">${frame}${cap ? `<figcaption>${esc(cap)}${m.confirmed ? "" : todo(t)}</figcaption>` : ""}</figure>`;
}

/**
 * The official pages. A link that is filled in and confirmed is a real link; one that is filled in
 * but not confirmed is a link only in the preview; the rest say "coming soon".
 */
function officialLinks(t, white) {
  const items = OFFICIAL_LINKS.map((l) => {
    const show = l.url && (l.confirmed || PREVIEW);
    const text = l.label || l.url.replace(/^(https?:\/\/|mailto:)/, "").replace(/\/$/, "");
    const value = show
      ? `<a class="email" href="${esc(l.url)}"${/^https?:/.test(l.url) ? ' rel="noopener"' : ""}>${esc(text)}</a>`
      : `<span class="soon">${esc(t.linkSoon)}</span>`;
    return `<li data-link="${l.key}"><h3>${esc(t.linkNames[l.key])}${l.confirmed ? "" : todo(t)}</h3><p>${value}</p></li>`;
  }).join("");
  return `<section${white ? ' class="white"' : ""} id="links"><div class="wrap">
<h2>${esc(t.linksTitle)}</h2>
<p class="note">${esc(t.linksIntro)}</p>
<ul class="links">${items}</ul>
</div></section>`;
}

function home(t) {
  const body = `<div class="bootee cover big"><div class="wrap">
<p class="invocation" lang="hi">${esc(t.invocation)}</p>
<h1>${esc(t.org)}</h1>
<p class="place">${esc(t.place)}</p>
<div class="rule" aria-hidden="true"></div>
<p class="welcome">${esc(t.welcome)}</p>
<p class="actions"><a class="btn haldi" href="${url(t.lang, "donate")}">${esc(t.ctaDonate)}</a><a class="btn ghost" href="${url(t.lang, "contact")}">${esc(t.ctaContact)}</a></p>
</div></div>

<section class="white" id="events"><div class="wrap">
<h2>${esc(t.nextEventTitle)}</h2>
<div class="events">${upcoming.length ? eventCard(t, upcoming[0]) : eventSoon(t)}</div>
<p class="seeall"><a href="${url(t.lang, "events")}">${esc(t.eventsAll)} →</a></p>
</div></section>

<section><div class="wrap about">
<div><h2>${esc(t.aboutTitle)}</h2><div class="prose">${t.about.map((p) => `<p>${esc(p)}</p>`).join("")}</div></div>
${ledger(t.regTitle, t.reg)}
</div></section>

<section class="white"><div class="wrap">
<h2>${esc(t.workTitle)}</h2>
<ul class="grid4">${t.work.map(([h, p]) => `<li><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join("")}</ul>
</div></section>

<section><div class="wrap">
<h2>${esc(t.helpTitle)}</h2>
<div class="grid2">${t.help.map(([h, p, k, more]) => `<div class="card"><h3>${esc(h)}</h3><p>${esc(p)}</p><a class="more" href="${url(t.lang, k)}">${esc(more)} →</a></div>`).join("")}</div>
</div></section>

<section class="white" id="gallery"><div class="wrap">
<h2>${esc(t.galleryTitle)}</h2>
<div class="tiles">${media("photo").slice(0, 4).map((m) => tile(t, m)).join("")}</div>
<p class="seeall"><a href="${url(t.lang, "gallery")}">${esc(t.galleryAll)} →</a></p>
</div></section>

${officialLinks(t, false)}`;
  return layout(t, "home", { title: t.homeTitle, description: t.homeDesc, body });
}

function events(t) {
  const body = `${smallCover(t, t.eventsTitle, t.eventsIntro)}
<section><div class="wrap">
<h2>${esc(t.upcomingTitle)}</h2>
<div class="events">${upcoming.length ? upcoming.map((e) => eventCard(t, e)).join("\n") : eventSoon(t)}</div>
<p class="note">${esc(t.eventsAsk)} ${mail(EMAIL)}</p>
</div></section>${past.length ? `

<section class="white"><div class="wrap">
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
    ...(e.text ? { description: e.text[t.lang] } : {}),
    location: { "@type": "Place", name: e.place ? e.place[t.lang] : t.org, address: t.address.slice(1).join(", ") },
    organizer: { "@id": `${SITE_URL}/#org`, "@type": "NGO", name: t.org, url: `${SITE_URL}/` },
  }));
  const head = listed.length ? `\n<script type="application/ld+json">${JSON.stringify(listed).replace(/</g, "\\u003c")}</script>` : "";
  return layout(t, "events", { title: t.eventsPageTitle, description: t.eventsDesc, body, head });
}

function gallery(t) {
  const soon = shownMedia.length ? "" : `\n<p class="note">${esc(t.gallerySoon)}</p>`;
  const body = `${smallCover(t, t.galleryTitle, t.galleryIntro)}
<section><div class="wrap">
<h2>${esc(t.photosTitle)}</h2>${soon}
<div class="tiles">${media("photo").map((m) => tile(t, m)).join("")}</div>
</div></section>

<section class="white"><div class="wrap">
<h2>${esc(t.videosTitle)}</h2>
<div class="tiles videos">${media("video").map((m) => tile(t, m)).join("")}</div>
</div></section>`;
  return layout(t, "gallery", { title: t.galleryPageTitle, description: t.galleryDesc, body });
}

function donate(t) {
  const hi = t.lang === "hi";
  const L = t.bankLabels;
  const showBank = BANK.confirmed || PREVIEW;
  const bank = showBank
    ? `${ledger(t.bankTitle, [
        [L.name, hi ? BANK.accountNameHi : BANK.accountNameEn],
        [L.number, BANK.accountNumber, "figure"],
        [L.ifsc, BANK.ifsc, "figure"],
        [L.bank, hi ? BANK.bankHi : BANK.bankEn],
        [L.branch, hi ? BANK.branchHi : BANK.branchEn],
      ], BANK.confirmed ? "" : todo(t))}
<p class="note">${esc(t.bankAfter)} ${mail(EMAIL)}</p>`
    : `<div class="card"><h3>${esc(t.bankTitle)}</h3><p>${esc(t.bankAsk)} ${mail(EMAIL)}</p></div>`;
  const body = `${smallCover(t, t.donateTitle, t.donateIntro)}
<section><div class="wrap narrow stack">
<div class="card"><h3>${esc(t.officeTitle)}</h3><p>${esc(t.officeText)}</p><address>${t.address.map(esc).join("<br>")}</address></div>
<div>${bank}</div>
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
  const phone = PHONE.value && (PHONE.confirmed || PREVIEW)
    ? `<div class="card"><h3>${esc(t.phoneTitle)}${PHONE.confirmed ? "" : todo(t)}</h3><p><a class="email" href="tel:${esc(PHONE.value.replace(/[^+\d]/g, ""))}">${esc(PHONE.value)}</a></p></div>`
    : PREVIEW ? `<div class="card"><h3>${esc(t.phoneTitle)}${todo(t)}</h3><p>${esc(t.phoneMissing)}</p></div>` : "";
  const body = `${smallCover(t, t.contactTitle, "")}
<section><div class="wrap"><div class="grid2" style="margin-top:0">
<div class="card"><h3>${esc(t.addressTitle)}</h3><address>${t.address.map(esc).join("<br>")}</address></div>
<div class="card"><h3>${esc(t.emailTitle)}</h3><p>${mail(EMAIL)}</p></div>
${phone}
</div></div></section>

<section class="white" id="reach"><div class="wrap">
<h2>${esc(t.reachTitle)}</h2>
<figure class="map">
<iframe src="${esc(mapEmbed(t.lang))}" title="${esc(t.mapTitle)}" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>
<figcaption>${esc(t.mapHint)}</figcaption>
</figure>
<div class="reach">
<div>
<div class="prose">${t.reach.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
<p class="actions"><a class="btn neel" href="${esc(MAP.directions)}" rel="noopener">${esc(t.reachDirections)}</a><a class="btn line" href="${esc(MAP.link)}" rel="noopener">${esc(t.reachOpen)}</a></p>
</div>
<div>
${ledger(t.reachTableTitle, t.reachRows)}
<p class="note">${esc(t.reachNote)}</p>
</div>
</div>
</div></section>

${officialLinks(t, false)}`;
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
  if (EMPTY.events) console.log("  Events: none confirmed, so the pages say the date is to be announced");
  if (EMPTY.gallery) console.log("  Gallery: no confirmed photos or videos, so the pages show empty frames");
  const soon = OFFICIAL_LINKS.filter((l) => !l.url || !l.confirmed).map((l) => l.key);
  if (soon.length) console.log(`  Shown as "coming soon": ${soon.join(", ")} (link not given or not confirmed)`);
}
