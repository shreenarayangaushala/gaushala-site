import { test, after } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { MEDIA } from "../content/gallery.mjs";
import { BANK, T, UPI } from "../content/site.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const made = [];
after(() => made.forEach((d) => rmSync(d, { recursive: true, force: true })));

/** Builds the site into a throwaway folder and returns a reader for its pages. */
function build({ preview = false, fixtures = false, samples = false, site = "", date = "2027-03-01" } = {}) {
  const out = mkdtempSync(join(tmpdir(), "gaushala-site-"));
  made.push(out);
  const env = { ...process.env, SITE_OUT: out, BUILD_DATE: date };
  if (fixtures) Object.assign(env, { EVENTS_FILE: join(HERE, "fixtures/events.mjs"), GALLERY_FILE: join(HERE, "fixtures/gallery.mjs"), SITE_FILE: join(HERE, "fixtures/site.mjs") });
  if (samples) Object.assign(env, { EVENTS_FILE: join(HERE, "fixtures/events-samples.mjs"), GALLERY_FILE: join(HERE, "fixtures/gallery-samples.mjs") });
  if (site) env.SITE_FILE = join(HERE, "fixtures", site);
  execFileSync("node", ["build.mjs", ...(preview ? ["--preview"] : [])], { cwd: ROOT, env });
  return (p) => readFileSync(join(out, p), "utf8");
}
const between = (html, from, to) => html.slice(html.indexOf(from), to ? html.indexOf(to, html.indexOf(from)) : undefined);

const real = build();
const live = build({ samples: true });
const preview = build({ preview: true, samples: true, date: "2027-01-01" });
const full = build({ fixtures: true });
const bare = build({ site: "site-unconfirmed.mjs" });

test("every page links to Events and Gallery in its own language", () => {
  for (const [lang, path, pre] of [["hi", "index.html", ""], ["en", "en/index.html", "/en"], ["en", "en/donate/index.html", "/en"]]) {
    const html = live(path);
    assert.ok(html.includes(`<a href="${pre}/events/">${T[lang].nav.events}</a>`));
    assert.ok(html.includes(`<a href="${pre}/gallery/">${T[lang].nav.gallery}</a>`));
  }
});

test("with nothing confirmed, the real site says so once and shows no empty boxes or sample text", () => {
  for (const [lang, pre] of [["hi", ""], ["en", "en/"]]) {
    const t = T[lang];
    const home = live(`${pre}index.html`), ev = live(`${pre}events/index.html`), gal = live(`${pre}gallery/index.html`);
    assert.ok(ev.includes(t.eventsSoonHead) && ev.includes(t.eventsSoon));
    assert.ok(!home.includes('id="events"') && !home.includes('id="gallery"'), "the home page leaves them out");
    assert.ok(!ev.includes(`<h2>${t.pastTitle}`));
    assert.equal(gal.split(t.gallerySoon).length - 1, 1);
    for (const html of [home, gal]) assert.ok(!html.includes('class="frame'));
    for (const html of [home, ev, gal]) assert.ok(!/नमूना|Sample/.test(html), "sample text must not reach the real site");
  }
});

test("pages with nothing real on them are kept out of search engines", () => {
  assert.ok(live("events/index.html").includes('<meta name="robots" content="noindex">'));
  assert.ok(live("en/gallery/index.html").includes('<meta name="robots" content="noindex">'));
  assert.ok(!live("index.html").includes("noindex"));
  const sitemap = live("sitemap.xml");
  assert.ok(!sitemap.includes("/events/") && !sitemap.includes("/gallery/"));
});

test("the preview shows the sample entries with a to-confirm mark", () => {
  const ev = preview("en/events/index.html"), gal = preview("en/gallery/index.html"), home = preview("en/index.html");
  assert.ok(ev.includes('Sample event: the name goes here <span class="todo">To confirm</span>'));
  assert.ok(ev.includes("15 February 2027, Monday"));
  assert.ok(ev.includes("10 April to 12 April 2027"));
  assert.ok(between(ev, T.en.pastTitle).includes("Sample event: one that is over"));
  assert.ok(gal.includes("Sample: the photo") && gal.includes('<span class="todo">To confirm</span>'));
  assert.ok(home.includes("Sample event: the name goes here"));
  assert.ok(preview("events/index.html").includes("15 फ़रवरी 2027, सोमवार") || preview("events/index.html").includes("15 फरवरी 2027, सोमवार"));
});

test("the home page shows only the next confirmed event", () => {
  const section = between(full("en/index.html"), 'id="events"', "</section>");
  assert.ok(section.includes("Ends today"), "an event is still upcoming on its last day");
  for (const other of ["Next event", "Later event", "Old event", "Unconfirmed event"]) assert.ok(!section.includes(other));
  const later = between(build({ fixtures: true, date: "2027-03-02" })("en/index.html"), 'id="events"', "</section>");
  assert.ok(later.includes("Next event") && !later.includes("Ends today"));
  assert.ok(later.includes('<time datetime="2027-03-09">9 March 2027, Tuesday</time>') && later.includes("8 am") && later.includes("Gaushala grounds"));
});

test("the events page lists upcoming events soonest first, then past events latest first", () => {
  const html = full("en/events/index.html");
  const order = ["Ends today", "Next event", "Later event", T.en.pastTitle, "Old event"].map((x) => html.indexOf(x));
  assert.ok(order.every((i) => i > 0) && order.every((i, n) => n === 0 || i > order[n - 1]), String(order));
  assert.ok(!html.includes("Unconfirmed event") && !html.includes(T.en.eventsSoonHead));
  assert.ok(html.includes("Details &lt;here&gt;"));
  assert.ok(full("events/index.html").includes("अगला कार्यक्रम"));
});

test("search engines are told about confirmed upcoming events, and the pages are listed", () => {
  const html = full("en/events/index.html");
  const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  assert.deepEqual(data.map((e) => [e.name, e.startDate, e.endDate]), [["Ends today", "2027-02-27", "2027-03-01"], ["Next event", "2027-03-09", "2027-03-09"], ["Later event", "2027-05-02", "2027-05-02"]]);
  assert.ok(data.every((e) => e["@type"] === "Event" && e.location.address.includes("Rajasthan")));
  assert.ok(data.every((e) => e.description && e.image.every((i) => i.startsWith("https://shreenarayangaushala.org/media/") && existsSync(join(ROOT, "static", new URL(i).pathname)))), "Google asks for a description and a picture");
  const plain = data.find((e) => e.name.includes("Later event"));
  assert.ok(plain.description.startsWith(`${plain.name}: `) && plain.description.includes("Rajasthan"), "without a text, only the name, date and place are given");
  assert.ok(!html.includes("noindex") && !full("gallery/index.html").includes("noindex"));
  const sitemap = full("sitemap.xml");
  for (const p of ["/events/", "/en/events/", "/gallery/", "/en/gallery/"]) assert.ok(sitemap.includes(`<loc>https://shreenarayangaushala.org${p}</loc>`));
});

test("the home page leads with the gaushala, then how to help, then events and photos", () => {
  const html = full("en/index.html"), t = T.en;
  const order = [t.aboutTitle, t.workTitle, t.helpTitle, t.nextEventTitle, t.galleryTitle].map((x) => html.indexOf(`<h2>${x}</h2>`));
  assert.ok(order.every((i, n) => i > (n ? order[n - 1] : 0)), String(order));
});

test("the donate page gives directions, and UPI, bank, WhatsApp and phone only once confirmed", () => {
  for (const [lang, p] of [["hi", "donate/index.html"], ["en", "en/donate/index.html"]]) {
    const t = T[lang], now = bare(p), later = full(p);
    for (const html of [now, later]) assert.ok(html.includes("https://www.google.com/maps/dir/"));
    for (const x of [t.upiTitle, t.bankLabels.number, t.askWhatsapp, t.askCall]) assert.ok(!now.includes(x) && later.includes(x), x);
    assert.ok(now.includes(t.bankAsk) && !later.includes(t.bankAsk));
    assert.ok(later.includes("upi://pay?pa=test@upi&amp;pn=") && later.includes('src="/media/test-qr.png"'));
    assert.equal(later.split(t.bankAfter).length - 1, 1);
  }
});

test("the live donate page carries the details in content/site.mjs, and the QR picture is there", () => {
  const html = live("en/donate/index.html");
  for (const x of [BANK.accountNumber, BANK.ifsc]) assert.ok(html.includes(x), x);
  assert.equal(html.includes(UPI.id), UPI.confirmed, "the UPI id shows only while it is confirmed");
  assert.ok(existsSync(join(ROOT, "static", UPI.qr)));
  assert.ok(UPI.link.startsWith(`upi://pay?pa=${UPI.id}&`) && /&sign=[\w+/]+=*$/.test(UPI.link), "the bank's signed link");
  if (UPI.confirmed) assert.ok(html.includes(`href="${UPI.link.replaceAll("&", "&amp;")}"`), "the button opens the signed link unchanged");
  assert.equal(html.includes(`<dt>${T.en.bankLabels.name}</dt>`), Boolean(BANK.accountNameHi && BANK.accountNameEn));
});

test("the gallery shows confirmed photos and videos", () => {
  const html = full("en/gallery/index.html");
  assert.ok(html.includes('<div class="frame photo"><img src="/media/p5.jpg" width="1600" height="1200" alt="Photo 5" loading="lazy" decoding="async"><button type="button" class="open" popovertarget="photo-p5-jpg"'));
  assert.ok(html.includes('href="https://www.youtube.com/watch?v=abc123XYZ_-"') && html.includes('<img src="/media/v1.jpg" alt=""'));
  assert.ok(html.includes('<video class="frame" controls preload="none" poster="/media/v2.jpg" src="/media/v2.mp4"></video>'));
  assert.ok(!html.includes("secret.jpg") && !html.includes(T.en.photoSoon) && !html.includes(T.en.gallerySoon));
  assert.ok(full("gallery/index.html").includes("यूट्यूब वीडियो"));
  const home = between(full("en/index.html"), 'id="gallery"', "</section>");
  assert.ok(home.includes("p4.jpg") && !home.includes("p5.jpg") && !home.includes("v1.jpg"));
});

test("every real photo and video has its files, its size and a caption in both languages", () => {
  for (const m of MEDIA) {
    assert.ok(m.caption.hi && m.caption.en && m.width && m.height, m.src);
    for (const f of [m.src, m.poster].filter(Boolean)) {
      const size = statSync(join(ROOT, "static", f)).size;
      assert.ok(size < (f.endsWith(".mp4") ? 60e6 : 420e3), `${f} is too big: ${size}`);
    }
  }
  for (const p of ["gallery/index.html", "en/gallery/index.html"]) for (const m of MEDIA.filter((x) => x.confirmed)) assert.ok(real(p).includes(`src="${m.src}"`), m.src);
  assert.ok(between(real("index.html"), 'id="gallery"', "</section>").includes(MEDIA.find((m) => m.home).src));
});
