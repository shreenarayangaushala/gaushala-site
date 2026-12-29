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
- **No dependencies and no client-side JavaScript.** Plain HTML and one CSS file. Use CSS or native HTML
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

The idea is "Bahi-khata", the traditional ledger book, shared with the management app.

- Use the tokens in `:root` of `src/styles.css`: neel (indigo), haldi (turmeric accent), charagah
  (pasture), kagaz (paper). Do not add new colours, fonts or radii without asking.
- Tiro Devanagari Hindi for headings (weight 400 only), IBM Plex Sans Devanagari for text.
- Reuse the existing parts: `.bootee` cover, `.panel` (haldi, plain, green) in a `.pair`, `.ledger` table and
  its flat form `.strip`, `.patch`, `.event`, `.tile`, `.btn`.
- Keep it compact and full: on a desktop, facts sit side by side in coloured panels. No lone white boxes or
  narrow centred columns, and no page that is mostly empty.
- `static/art/*.svg` are drawings in the block-print style. They are decoration, never shown as photos.
- Haldi on white is only 2.2:1. Use it for decoration there, never for text or as the only focus mark.
- Devanagari needs more line height than Latin. Check both languages after any type change.

## Checking a UI change

1. Look at the rendered page, not only the code: 375, 768 and 1440 px wide, in Hindi and English.
2. Check the **live** build as well as the preview. They differ: the live one hides unconfirmed facts and
   leaves empty sections out, which is what visitors see today.
3. No sideways scrolling, tap targets at least 44 px, visible keyboard focus, text contrast 4.5:1.
4. Run `npm test`, and add a test when the build's output changes.

Chrome's headless window cannot go below about 500 px wide, so a 375 px screenshot needs device
emulation (the `chrome-devtools-mcp` plugin) or a 375 px iframe.

Useful skills when installed: `ui-design-review:ui-review` (find problems), `ui-design-review:ui-polish`
(fix them), `chrome-devtools-mcp:a11y-debugging`, and `claude-md-management:claude-md-improver` for this file.
