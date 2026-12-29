# Public website of Shree Narayan Gaushala Sansthan

The welcome site at https://shreenarayangaushala.org, in Hindi (`/`) and English (`/en/`).
The management system is a separate project (`gaushala-web`) on its own address.

Plain HTML and one CSS file. No JavaScript, no database, nothing to install except Node.

## Change the words or facts

Everything is in `content/site.mjs`. The privacy policy is in `content/privacy.mjs` and must say
the same as the one in the management app.

Write only what is true and checked. A fact marked `confirmed: false` (bank details, mobile number)
is shown in the preview with a "to confirm" mark and is left out of the real site.

## Official links (Facebook, WhatsApp, Instagram, YouTube, email)

The home and contact pages end with an "Official links" section. The list is `OFFICIAL_LINKS` in
`content/site.mjs`. A channel with no address, or one not yet confirmed, shows "coming soon" on the
real site. To put one live, paste its address in `url` and set `confirmed: true`.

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

## How it goes live

The site is hosted on GitHub Pages. Every push to `main` builds it and puts it live in about a
minute (`.github/workflows/deploy.yml`). The domain's DNS at GoDaddy points to GitHub: four `A`
records on `@` and a `CNAME` on `www`. The email records (MX, TXT) are separate; do not touch them.

## Google

The site is registered in Google Search Console. `static/google148c89b340f68e2a.html` proves
ownership to Google: do not delete it. The sitemap Google reads is `/sitemap.xml`, made by the build.
