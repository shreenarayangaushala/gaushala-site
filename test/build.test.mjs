import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { EMAIL, MAP, OFFICIAL_LINKS, T, UPI } from "../content/site.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
execFileSync("node", ["build.mjs"], { cwd: ROOT });
const page = (p) => readFileSync(join(ROOT, "dist", p), "utf8");

for (const [lang, path] of [["hi", "contact/index.html"], ["en", "en/contact/index.html"]]) {
  test(`contact page (${lang}) shows the map and how to reach`, () => {
    const html = page(path), t = T[lang];
    assert.ok(html.includes(t.reachTitle));
    assert.match(html, /<iframe[^>]+src="https:\/\/www\.google\.com\/maps\/embed\?pb=[^"]+"[^>]*>/);
    assert.match(html, new RegExp(`<iframe[^>]+title="${t.mapTitle}"`));
    assert.ok(html.includes(MAP.placeId.replace(":", "%3A")), "the map shows the gaushala's own listing");
    assert.ok(html.includes(`!1s${lang}!2sin`), "the map is in the page's language");
    assert.ok(!html.includes("map.webp"), "no snapshot picture");
    assert.ok(html.includes(`href="${MAP.link}"`));
    assert.ok(html.includes(MAP.directions.replace(/&/g, "&amp;")));
    for (const [place, distance] of t.reachRows) assert.ok(html.includes(place) && distance.split(" · ").every((x) => html.includes(`<span>${x}</span>`)));
  });
}

test("search engines are told where the gaushala is", () => {
  const html = page("index.html");
  assert.ok(html.includes(`"latitude":${MAP.lat}`) && html.includes(`"longitude":${MAP.lng}`));
});

for (const [lang, path] of [["hi", "index.html"], ["hi", "donate/index.html"], ["en", "en/index.html"], ["en", "en/contact/index.html"], ["hi", "privacy/index.html"], ["hi", "404.html"]]) {
  test(`footer icons (${path}): a channel has an icon only once its link is confirmed`, () => {
    const html = page(path), t = T[lang];
    const footer = html.slice(html.indexOf("<footer"));
    for (const l of OFFICIAL_LINKS) {
      const item = footer.match(new RegExp(`<li data-link="${l.key}">(.*?)</li>`))?.[1];
      if (!l.url || !l.confirmed) { assert.ok(!item, `${l.key} is left out until confirmed`); continue; }
      assert.ok(item, `${l.key} is in the footer`);
      assert.ok(item.includes("<svg"), `${l.key} has an icon`);
      assert.ok(item.includes(`aria-label="${t.linkNames[l.key]}`), `${l.key} is named for screen readers`);
      assert.ok(item.includes(`href="${l.url}"`));
    }
    assert.ok(footer.includes(`href="mailto:${EMAIL}"`));
  });
}

test("a donate button stays in reach on every page but Donate, the policy and the 404 page", () => {
  for (const [p, href] of [["index.html", "/donate/"], ["events/index.html", "/donate/"], ["en/gallery/index.html", "/en/donate/"], ["en/contact/index.html", "/en/donate/"]])
    assert.match(page(p), new RegExp(`<div class="donatebar[^"]*"><a class="btn haldi" href="${href}">`));
  for (const p of ["donate/index.html", "en/donate/index.html", "privacy/index.html", "404.html"]) assert.ok(!page(p).includes("donatebar"));
});

test("a long email address may break only after the @", () => {
  assert.ok(page("contact/index.html").includes(`>${EMAIL.replace("@", "@<wbr>")}</a>`));
});

test("there is no official links section in the page body", () => {
  for (const p of ["index.html", "en/contact/index.html"]) assert.ok(!page(p).includes('id="links"'));
});

test("the real site carries no preview marks", () => assert.ok(!page("contact/index.html").includes('class="todo"')));

test("every page opens on its own drawing, the drawings are there and small, and the footer closes the scene", () => {
  const seen = new Set();
  for (const p of ["index.html", "donate/index.html", "contact/index.html", "events/index.html", "gallery/index.html"]) {
    const html = page(p), land = html.match(/<img class="land" src="([^"]+)"/)[1];
    assert.ok(!seen.has(land), `${p} has a drawing of its own`);
    seen.add(land);
    for (const [, src] of html.matchAll(/src="(\/art\/[^"]+)"/g)) {
      const file = join(ROOT, "static", src);
      assert.ok(existsSync(file) && statSync(file).size < 60000, src);
    }
    assert.ok(/<footer>.*night\.svg/.test(html));
  }
});

test("the home picture is described in both languages, and the account number and UPI id are never split", () => {
  for (const [lang, p] of [["hi", "index.html"], ["en", "en/index.html"]]) assert.ok(page(p).includes(`role="img" aria-label="${T[lang].artAlt}"`));
  const css = page("styles.css");
  for (const rule of [/\.upiid \{[^}]*white-space: nowrap/, /\.ledger dd\.figure \{[^}]*white-space: nowrap/]) assert.match(css, rule);
});

test("the UPI id has a row of its own on Home and Donate, so the QR code cannot cover it", { skip: !UPI.confirmed }, () => {
  for (const p of ["index.html", "donate/index.html", "en/index.html", "en/donate/index.html"]) {
    assert.match(page(p), /<\/div>\n<p class="upiid"><span class="id">[^<]+<\/span><button type="button" hidden .*<\/p>\n<p class="actions"><a class="btn neel phone" href="upi:/, p);
  }
});

test("with less motion asked for, the home pictures still change by a fade", () => {
  const css = page("styles.css"), rules = css.slice(css.indexOf("@media (prefers-reduced-motion: reduce) { .hour")).split("\n")[0];
  assert.match(rules, /\.hour \+ \.hour \{ animation: hour [^}]*!important/);
});

test("a photo opens large over the page, with a close button, and as a link in old browsers", () => {
  for (const [lang, p] of [["hi", "index.html"], ["hi", "gallery/index.html"], ["en", "en/index.html"], ["en", "en/gallery/index.html"]]) {
    const html = page(p), ids = [...html.matchAll(/<button type="button" class="open" popovertarget="([^"]+)"/g)].map((m) => m[1]);
    assert.ok(ids.length >= 4 && new Set(ids).size === ids.length, p);
    for (const id of ids) assert.match(html, new RegExp(`id="${id}" popover [^>]*>.*?popovertarget="${id}" popovertargetaction="hide" aria-label="${T[lang].photoClose}"`), id);
    assert.equal(html.split('<a class="open" href="/media/').length - 1, ids.length);
  }
});

test("the QR code is not hidden on any screen", () => {
  assert.doesNotMatch(page("styles.css"), /(\.scan|\.qr)\s*(,[^{]*)?\{[^}]*display: none/);
});

test("the UPI id can be copied, and the script is only on the pages that show it", { skip: !UPI.confirmed }, () => {
  for (const p of ["index.html", "en/index.html", "donate/index.html", "en/donate/index.html"]) {
    const html = page(p), t = T[p.startsWith("en/") ? "en" : "hi"];
    assert.ok(html.includes(`aria-label="${t.upiCopy}"`) && html.includes(`data-done="${t.upiCopied}"`), p);
    assert.equal(html.split('<script src="/copy.js" defer>').length, 2, p);
  }
  assert.ok(existsSync(join(ROOT, "dist/copy.js")));
  assert.ok(!page("contact/index.html").includes("copy.js"));
});

test("the home page gives by UPI at the top, before the story of the gaushala, with the QR code", { skip: !UPI.confirmed }, () => {
  for (const [lang, p] of [["hi", "index.html"], ["en", "en/index.html"]]) {
    const html = page(p), at = html.indexOf('class="wrap give"');
    assert.ok(at > 0 && at < html.indexOf(T[lang].aboutTitle));
    assert.ok(html.slice(at, html.indexOf('class="quick"')).includes('class="qr"'));
  }
});

test("the UPI, bank and contact boxes have the printed border", () => {
  if (UPI.confirmed) assert.match(page("donate/index.html"), /class="panel upi framed haldi"/);
  assert.match(page("donate/index.html"), /class="ledger framed"/);
  assert.match(page("contact/index.html"), /class="panel leaf framed green-edge"/);
  for (const c of ["neel", "haldi", "green"]) assert.ok(page("styles.css").includes(`/art/frame-${c}.svg`) && existsSync(join(ROOT, "static/art", `frame-${c}.svg`)));
});

test("on phones the bar at the bottom has donate, call and WhatsApp", () => {
  const bar = page("contact/index.html").match(/<div class="donatebar">.*/)[0];
  for (const href of ["/donate/", "tel:", "https://wa.me/"]) assert.ok(bar.includes(`href="${href}`), href);
});

test("the home page's changing pictures are there, light and silent to screen readers, with no button on them", () => {
  for (const [lang, p] of [["hi", "index.html"], ["en", "en/index.html"]]) {
    for (const [, big] of page(p).matchAll(/(\/media\/hero-[a-z]+-large\.webp) 1800w/g)) assert.ok(existsSync(join(ROOT, "static", big)) && statSync(join(ROOT, "static", big)).size < 350e3, big);
    assert.equal(page(p).split("-large.webp 1800w").length - 1, 4);
    const sharp = [...page(p).matchAll(/(\/media\/hero-[a-z]+-xl\.webp) 2560w/g)].map((m) => join(ROOT, "static", m[1]));
    assert.equal(sharp.length, 4, "each picture has a copy for high-resolution screens");
    for (const file of sharp) assert.ok(existsSync(file) && statSync(file).size < 400e3, file);
    const pictures = [...page(p).matchAll(/<img src="(\/media\/hero-[^"]+)" width="\d+" height="\d+" alt=""/g)].map((m) => m[1]);
    assert.equal(pictures.length, 4);
    assert.ok(pictures.reduce((sum, src) => sum + statSync(join(ROOT, "static", src)).size, 0) < 700000);
    assert.ok(!page(p).includes('type="checkbox"'), lang);
  }
});

test("the tab icon is on every page and its files are in the build", () => {
  for (const p of ["index.html", "en/index.html", "donate/index.html", "404.html"]) {
    const icons = [...page(p).matchAll(/<link rel="(?:icon|apple-touch-icon)" href="\/([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(icons, ["favicon.ico", "icon-192.png", "apple-touch-icon.png"], p);
    for (const f of icons) assert.ok(statSync(join(ROOT, "dist", f)).size > 1000, f);
  }
});

test("the round logo is in the header and the footer of every page", () => {
  for (const p of ["index.html", "en/index.html", "donate/index.html", "404.html"]) {
    const html = page(p);
    assert.match(html, /<a class="brand"[^>]*><img src="\/logo\.webp"/, p);
    assert.match(html.split("<footer>")[1], /<img src="\/logo\.webp"/, p);
  }
  assert.ok(statSync(join(ROOT, "dist/logo.webp")).size > 1000);
});
