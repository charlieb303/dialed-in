# Dialed In by charlieb303

The best settings for the most popular console games, organized by goal:
**Max FPS**, **Best visuals**, **Competitive aim** and **Cinematic**.

Covers PS5, PS5 Pro, Xbox Series X|S and Switch 2. Each game page includes graphics, aiming,
vehicles, movement, camera, audio, HUD and TV/console settings. Every value links to its source
and shows when it was last checked.

## What's in this folder

| File | What it does |
|---|---|
| `data/games.js` | All the content: games, settings, top-20 lists and sources. **This is the file you edit.** |
| `build.js` | Writes every page from the data file. Run `node build.js` after editing the data. |
| `app.js` | Shared page logic: used by the build and by the browser when you switch console or goal. |
| `site.css` | The design (Vikings purple and gold, dark-first). |
| `*.woff2`, `FONTS-LICENSE.txt` | Self-hosted fonts (Inter, Chakra Petch) and their open-font license. |
| `favicon.svg` | The tab icon. |
| `index.html`, `gta-6.html`, `gta-6-ps5.html`… | Generated pages. Don't edit these by hand; rebuild instead. |
| `sitemap.xml`, `robots.txt`, `404.html` | Generated for search engines and missing pages. |

## Pages

Every game gets an overview page (`/gta-6`) comparing how it runs on each console, plus one page
per console (`/gta-6-ps5`, `/gta-6-xbox`…) with its own title and description, so search engines
can list each one. The goal (Max FPS, Best visuals, Competitive aim, Cinematic) switches on the page,
and links can point to one with `#max-fps`, `#best-visuals`, `#competitive-aim` or `#cinematic`.

## Status (December 14, 2026)

- Full guides: **Grand Theft Auto VI**, **Call of Duty: Modern Warfare 4**, **Fortnite**
- Top 20 lists for PlayStation, Xbox and Switch 2, taken from the November/December 2026 store charts
- Every other game in the top 20 lists shows "Guide coming soon"

## Adding a game

Copy one of the game blocks in `data/games.js` (for example, the `fortnite` one), then change:

- `id`: short name used in the link, like `rocket-league`
- `on`: the platforms it's on
- `perf`: what each console does (frame rate, resolution, modes) plus its sources
- `rows`: one line per setting. `c` is the category number (0 = Graphics & display, 1 = Aiming,
  2 = Vehicles, 3 = Movement & controls, 4 = Camera, 5 = Audio, 6 = HUD, 7 = TV & console)

After that, add the game's `id` next to its name in the `TOP` lists so its tile links to the guide,
then run `node build.js` and upload the changed files.

## Security

- The site is static: no logins, forms, database or server code, so there is nothing to break into.
- Every page sets a strict Content Security Policy: it runs only its own scripts, styles and fonts and loads nothing from other sites. No trackers, no ads, no outside fonts.
- Links to other sites open with `noopener noreferrer`; the referrer policy is `strict-origin-when-cross-origin`.
- GitHub Pages serves the site over HTTPS only.
- Keep two-factor authentication on for the GitHub account, since anyone who can push to this repo can change the site.

## Search engines

After publishing, add the site to [Google Search Console](https://search.google.com/search-console)
and submit `sitemap.xml`. If the site moves to its own domain, change `url` at the top of
`data/games.js` and rebuild, so every page's address and the sitemap match.

## Putting it online for free (GitHub Pages)

1. On GitHub, open this repository, then go to **Settings → Pages**.
2. Under "Build and deployment", choose **Deploy from a branch**, then pick the `main` branch and the `/ (root)` folder.
3. Save. After a minute the site is live at `https://<your-username>.github.io/<repo-name>/`.
4. To use your own domain later, enter it on the same Pages screen.

## Not affiliated

Dialed In isn't affiliated with any game publisher or console maker. Game names belong to their owners.
