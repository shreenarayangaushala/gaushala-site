import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { MAP, T } from "../content/site.mjs";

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
    for (const [place, distance] of t.reachRows) assert.ok(html.includes(place) && html.includes(distance));
  });
}

test("search engines are told where the gaushala is", () => {
  const html = page("index.html");
  assert.ok(html.includes(`"latitude":${MAP.lat}`) && html.includes(`"longitude":${MAP.lng}`));
});
