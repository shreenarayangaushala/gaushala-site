# Shree Narayan Gaushala public site

Static bilingual site (Hindi `/`, English `/en/`) for a registered cow shelter in rural Rajasthan.
Live at https://shreenarayangaushala.org. `README.md` explains how each part works; read it before
changing content, events, the gallery, the map or the social icons.

## Commands

    npm test            # node's own test runner, about a second
    npm run build       # the real site, into dist/
    npm run preview     # preview build on http://127.0.0.1:4321, unconfirmed facts marked

There is nothing to install. The live build prints what it left out and why.

## Rules

- **Pushing or merging to `main` publishes the site.** Work on a branch and open a pull request.
- **Never invent facts**: no cattle counts, donor numbers, testimonials, dates or phone numbers. Unchecked
  facts stay `confirmed: false`. Only the gaushala can confirm one; never flip the flag on your own.
- **No stock or AI-generated photos** presented as the gaushala. Only pictures it took or may show.
- **The GitHub repository is public.** `confirmed: false` hides a fact from the site, not from the repo.
- **No dependencies, and no client-side JavaScript but `static/copy.js`** (copies the UPI id; the owner asked for it, and
  the page works without it). Plain HTML and one CSS file. Use CSS or native HTML
  (`<details>`, `popover`) first; ask before adding a script.
- **Every word exists in both languages.** Add it to `T.hi` and `T.en` in `content/site.mjs`, never in
  `build.mjs`. Use plain, everyday Hindi.
- `content/privacy.mjs` must match the policy in the management app (`gaushala-web`, a separate project).
- Do not delete `static/google148c89b340f68e2a.html` (Google Search Console ownership).

## Where things are

- `content/`: all words and facts. `build.mjs`: all page templates. `src/styles.css`: all styles.
- `static/`: copied as is into `dist/`. `dist/` is generated and not committed; never edit it.
- `test/`: runs the build with `SITE_OUT`, `BUILD_DATE`, `EVENTS_FILE`, `GALLERY_FILE` and `SITE_FILE` overrides.

## Design

One landscape of the Thar runs through the site. Every page opens on a drawn scene at its own time of day
(home: evening, Donate: dawn, Gallery: day, Contact: afternoon, Events: night) and the footer is the same
land at night. Below the scene the information stays compact and calm.

- Use the tokens in `:root` of `src/styles.css`: neel (indigo), haldi (turmeric), charagah (pasture), kagaz
  (paper), and the sand and dusk colours mixed from them. Do not add new colours, fonts or radii without asking.
- In the information, each colour has one job: haldi for giving, green for visiting, indigo for records.
- Tiro Devanagari Hindi for headings (weight 400 only), IBM Plex Sans Devanagari for text.
- Reuse the existing parts: `.scene` with `.hero` or `.cover`, `.quick`, `.work`, `.panel` in a `.pair`, `upiPanel()`,
  `.framed` (the ajrakh printed border: haldi for giving, indigo for records, green for visiting),
  `.ledger` table and its flat form `.strip`, `.notyet`, `.event`, `.tile`, `.btn`.
- The UPI id and the account number must always be readable in full: never beside something that can cover them.
- Keep it compact and full: on a desktop, facts sit side by side. No page that is mostly empty.
- `static/art/*.svg` are drawings. They are decoration, never shown as photos. Movement is CSS only, gentle, and
  stops under `prefers-reduced-motion`. Only the home pictures still change there, by a plain fade: phones in battery
  saver ask for less motion too, and the owner saw them stand still. They
  have no pause button: the owner found it unprofessional.
- Haldi on white is only 2.2:1. Use it for decoration there, never for text or as the only focus mark.
- Devanagari needs more line height than Latin. Check both languages after any type change.

## Before settling on a design

The owner asked for this (December 2026): never go with the first idea. For every visible change, think of two or three
real solutions, and render the ones that are close, on a phone and on a desktop. Choose the one that is the most
professional, the easiest to use and the best looking, in that order when they disagree. Then tell the owner in a line or
two which ones there were and why this one won.

Example: a photo opened large. A blank dark page with the X in the corner of the screen felt empty and far away; the photo
on a paper card, with the X on its own corner and the page still visible behind, won over a bare photo and a white card.

## Design decisions, and why (December 2026)

The owner rejected two plainer versions ("white and empty on the desktop", "boxes are not arranged") and then
chose this one from three full designs. Keep what they asked for:

- **The desert scene is the base.** It is memorable, belongs to the place, and its warm sand page replaced the white.
- **The UPI box with the QR code comes right after the scene on the home page**, as a low band on the edge of the sand. It
  stood in the sky until real pictures came there and it covered them. On phones it also has a button that opens the UPI app,
  because a phone cannot scan its own screen; the owner still wants the QR code there, to show or to save.
- **The printed borders** go around boxes of facts (UPI, bank, registration, contact, visit) and nowhere else. In the
  version that also had them down the sides of the page they felt heavy.
- **Donate, Call and WhatsApp stay at the bottom of a phone screen** on Home, Events, Gallery and Contact.
- **Each page has a drawing of its own.** The same cow on every page looked like a template.
- **Nothing to show yet?** One short notice beside something useful (how to visit), never a big "coming soon" box.
- **The header has the short name.** The full name is the home title and is in the footer; in the header it took two
  lines on an English phone.

Not chosen, but open to borrowing from: a full ajrakh cloth look (toran, printed fields) and a modern one of large
colour tiles. They are only in the local branches `design-b` and `design-c`, on the owner's computer.

## Lessons

- **Screenshots miss things and so do measurements: do both.** One design passed its own overflow check while the QR
  code covered the end of the UPI id. Measure text against other elements and against the *inside* of a border.
- When a checking script says all is well, run it once on a version known to be broken, to see that it can fail.
- The widths where things broke: 320, 360 and 375, and just around the layout changes at 880, 960, 1100 and 1240.
  English and Hindi break at different widths.
- `.framed` takes up to 1.5rem on each side. Recheck the account number and the UPI id in any box that gets it.
- `.framed` is written as `:is(.panel, .ledger).framed` so that a later `border` rule does not remove the print.
- White text over the home pictures needs the hour's `--tone` behind it: measure it at several moments of the change, in
  both languages.
- Home has two forms, with and without a confirmed UPI id (`.gives`). Check both, using
  `SITE_FILE=$PWD/test/fixtures/site-unconfirmed.mjs`.
- The Google map is often blank grey in headless screenshots. That is not a fault; look at it in a real browser.
- After a merge, wait for the "Deploy site" run, then compare the live pages with a fresh build.

## Checking a UI change

**Every change is checked on every kind of device before it is shown to the owner or published** (the owner asked for
this in December 2026): small phone (320), phone (375 and 414), phone held sideways (667 x 375), tablet (768), laptop
(1240) and desktop (1440 and 1920), in Hindi and English. Look at each one, and use what you changed there: tap it, open
it, close it. Whatever is on one device must be on the others too. If something is left out on one of them on purpose,
tell the owner before publishing; the QR code was once missing on phones and they found out by themselves.

1. Look at the rendered page, not only the code: every size above, in both languages.
2. Check the **live** build as well as the preview. They differ: the live one hides unconfirmed facts and
   leaves empty sections out, which is what visitors see today.
3. No sideways scrolling, tap targets at least 44 px, visible keyboard focus, text contrast 4.5:1.
4. Run `npm test`, and add a test when the build's output changes.

Chrome's headless window cannot go below about 500 px wide, so a 375 px screenshot needs device
emulation (the `chrome-devtools-mcp` plugin) or a 375 px iframe.

Useful skills when installed: `ui-design-review:ui-review` (find problems), `ui-design-review:ui-polish`
(fix them), `chrome-devtools-mcp:a11y-debugging`, and `claude-md-management:claude-md-improver` for this file.
