# Dialed In

The best settings for the most popular console games, organized by goal:
**Max FPS**, **Best visuals**, **Competitive aim** and **Cinematic**.

Covers PS5, PS5 Pro, Xbox Series X|S and Switch 2. Each game page includes graphics, aiming,
vehicles, movement, camera, audio, HUD and TV/console settings. Every value links to its source
and shows when it was last checked.

## What's in this folder

| File | What it does |
|---|---|
| `index.html` | The whole site: layout, design and behavior. |
| `data/games.js` | All the content: games, settings, top-20 lists and sources. **This is the file you edit.** |

No build step and no server code. It's a plain static site.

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

After that, add the game's `id` next to its name in the `TOP` lists so its tile links to the guide.

## Putting it online for free (GitHub Pages)

1. On GitHub, open this repository, then go to **Settings → Pages**.
2. Under "Build and deployment", choose **Deploy from a branch**, then pick the `main` branch and the `/ (root)` folder.
3. Save. After a minute the site is live at `https://<your-username>.github.io/<repo-name>/`.
4. To use your own domain later, enter it on the same Pages screen.

## Not affiliated

Dialed In isn't affiliated with any game publisher or console maker. Game names belong to their owners.
