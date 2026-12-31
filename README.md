# Public website of Shree Narayan Gaushala Sansthan

The welcome site at https://shreenarayangaushala.org, in Hindi (`/`) and English (`/en/`).
The management system is a separate project (`gaushala-web`) on its own address.

Plain HTML and one CSS file. One tiny script (`static/copy.js`, copies the UPI id), no database, nothing to install except Node.

## Change the words or facts

Everything is in `content/site.mjs`. The privacy policy is in `content/privacy.mjs` and must say
the same as the one in the management app.

Write only what is true and checked. A fact marked `confirmed: false` (bank details, mobile number)
is shown in the preview with a "to confirm" mark and is left out of the real site.

## The drawn scenes

Every page opens on a drawing of the Thar at its own time of day and ends on the same land at night.
The drawings are in `static/art/`: `home` (evening), `dawn` (Donate), `day` (Gallery), `road` (Contact),
`fair` (Events), `quiet` (privacy policy and 404) and `night` (footer). The cow and calf are written into
the home page so that `src/styles.css` can move their tails and ears; this stops for people who ask their
device for less motion. The skies, suns and stars are in `src/styles.css`. They are drawings, never shown as photos.
On the home page four real pictures (`static/media/hero-*.webp` for phones, `hero-*-large.webp` for wide screens, `hero-*-xl.webp` for high-resolution ones: dawn, day, afternoon, dusk) change slowly behind the
drawn sand of `home-stage`, by CSS only. There is no pause button: the owner asked for it to go. For people who ask for less motion
(battery saver on many Android phones does too) they only fade, without the slow zoom. Three are stills from the drone film. All four
were cleaned and enlarged with an upscaler (Real-ESRGAN) from the originals; nothing was drawn in. The dusk picture is
the film at 3.2 s, coloured after the sunset at 2 s of the same shot, because the sunset itself is too dark to be sharp.
`static/og.png`, the picture shown when a link is shared, is the home scene at 1200 by 630.

## The tab icon

It is the cow of the home page's dawn picture (`hero-dawn`), cut out and set on a yellow disc with a cream and green ring,
after the gaushala's round emblem. `favicon.ico` and `icon-192.png` show only the head, because the whole cow is a smudge in a
browser tab; `apple-touch-icon.png` (phone home screens, and the logo given to search engines) shows the cow and calf.
The management app uses the same three pictures: change both together.

`static/logo.webp` is the round logo: the same cow and calf with the name around them in Hindi and English. It is in the header and
footer of every page, and in the management app (`src/assets/logo.webp`). It has no phone numbers, because those change.

## Events

Events are in `content/events.mjs`: one entry per event with its date, name, place and a few lines,
in both languages. The next event is shown on the home page and all of them on the Events page. The
site is rebuilt every night, so an event moves to "past events" by itself the day after it ends.

While no event is confirmed, the Events page says the date is to be
announced and the home page leaves events out. The sample entries in
the file are shown only in the preview.

## Photos and videos

Put photo files in `static/media/` and list them in `content/gallery.mjs` with a caption in both
languages. A photo opens large over the page (`popover`, no script). A video is either a YouTube video (give its id and a still picture) or a short file in
`static/media/`. The first few photos are also
shown on the home page, beside the video marked `home: true`. Keep each photo under about
400 KB; use only pictures the gaushala took or may show.

While there are no confirmed photos or videos, the Gallery page says they are coming and the home
page leaves them out. Until a page has something real on it, search engines are asked not to list it.

## Social media icons in the footer

The footer of every page has icons for Facebook, WhatsApp, Instagram, YouTube and email. The list is
`OFFICIAL_LINKS` in `content/site.mjs`. A channel with no address, or one not yet confirmed, is
left out of the real site. To put one live, paste its address in `url` and set `confirmed: true`.

## UPI, bank and WhatsApp

The home page and the Donate page show each of these once it is confirmed in `content/site.mjs`: `UPI` (the id and the
QR picture), `BANK`, `PHONE`, and a `https://wa.me/` WhatsApp link in `OFFICIAL_LINKS`. Until then it
gives directions to the office and the email address. On the home page the UPI box comes right after the pictures.

## Map and how to reach

The contact page shows the gaushala's Google Maps listing as a live map (Google's own embed, no key
and no cost) with the road distances below it. The place, the links and the distances are in
`content/site.mjs` (`MAP`, `reachRows`). The pin and its name come from the Google listing: to change
the name on the map, correct the listing on Google Maps. The distances are Google Maps driving
routes; check them again if a road changes.

## See it on this computer

    npm run preview

Then open http://127.0.0.1:4321. Stop it with Ctrl+C.

## Build the real site

    npm run build

The finished site is the `dist/` folder. Upload everything inside it to the web host.

## Look and feel

Colours and fonts are the same as the management app: indigo (neel), turmeric (haldi), paper
(kagaz); Tiro Devanagari Hindi for headings and IBM Plex Sans Devanagari for text. Both fonts are
under the Open Font License and are kept in `static/fonts`.

The printed borders around the fact boxes are `static/art/frame-*.svg`, after the ajrakh cloth of Barmer. The
reasons behind the design are in `CLAUDE.md`.

## How it goes live

The site is hosted on GitHub Pages. Every push to `main` builds it and puts it live in about a
minute (`.github/workflows/deploy.yml`). The domain's DNS at GoDaddy points to GitHub: four `A`
records on `@` and a `CNAME` on `www`. The email records (MX, TXT) are separate; do not touch them.

## Google

The site is registered in Google Search Console. `static/google148c89b340f68e2a.html` proves
ownership to Google: do not delete it. The sitemap Google reads is `/sitemap.xml`, made by the build.
