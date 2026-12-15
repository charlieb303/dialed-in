/* Dialed In: page builder.
   Run:  node build.js
   Reads data/games.js and writes one real HTML page per game and per game-on-a-console,
   plus the home page, 404 page, sitemap.xml and robots.txt, all into this folder.
   For a local preview where links need ".html":  EXT=.html node build.js */
const fs = require("fs");
const path = require("path");
global.window = {};
require("./data/games.js");
const { SITE: S, GAMES: G, TOP: T, SOURCES: SRC } = window;
const EXT = process.env.EXT || "";
const R = require("./app.js")(S, G, T, SRC, EXT);
const esc = R.esc;
const out = (f, s) => fs.writeFileSync(path.join(__dirname, f), s);
const urlFor = slug => S.url + (slug ? slug : "");
const isoDate = new Date(S.verified + " 12:00").toISOString().slice(0, 10);

function page({ slug, title, desc, pageData, pickers, main, crumbs, base }) {
  const a = base || "";
  const ld = [{
    "@context": "https://schema.org", "@type": "WebPage", name: title, description: desc,
    url: urlFor(slug), dateModified: isoDate, publisher: { "@type": "Organization", name: "Dialed In" }
  }];
  if (crumbs) ld.push({
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c[0], item: urlFor(c[1]) }))
  });
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${urlFor(slug)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Dialed In">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${urlFor(slug)}">
<meta name="twitter:card" content="summary">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${a}site.css">
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>
<body>
<header class="hero">
  <div class="wrap top">
    <a class="logo" href="${a}${R.href()}" aria-label="Dialed In home">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="15" fill="none" stroke="#fff" stroke-width="3"/><circle cx="17" cy="17" r="4" fill="#fff"/><path d="M17 17 L26 8" stroke="#ff6a4d" stroke-width="4" stroke-linecap="round"/></svg>
      Dialed In
    </a>
    <nav><a href="${a}${R.href()}">Games</a><a href="${a}${R.href()}#how">How we verify</a></nav>
  </div>
  ${pickers ? `<div class="wrap" style="padding-bottom:22px">${pickers}</div>` : ""}
</header>
<main>
${main}
</main>
<footer><div class="wrap"><b>Dialed In</b> · Settings last checked ${esc(S.verified)} · Not affiliated with any game publisher or console maker. Game names belong to their owners.</div></footer>
<div class="toast" id="toast" role="status"></div>
<script>window.PAGE=${JSON.stringify(Object.assign({ ext: EXT }, pageData))};</script>
<script src="${a}data/games.js"></script>
<script src="${a}app.js"></script>
</body>
</html>
`;
}

const goalPicker = gl => `<div class="lbl">Your goal</div>
  <div class="pick" id="goals" role="group" aria-label="Goal">${R.goalButtons(gl)}</div>
  <div class="goalnote" id="goalnote">${esc(R.goal(gl).blurb)}</div>`;

const files = [];
const sitemap = [];

/* home */
{
  const p = "ps5", gl = "fps";
  const main = `<section class="home-hero">
  <div class="wrap hh">
    <div>
      <h1>The best settings for the games everyone's playing</h1>
      <p>Pick your console and what you care about. Get the exact graphics, aiming, vehicle, camera and audio settings, each one checked against its source and dated.</p>
    </div>
    <div class="panel" id="feature">${R.feature(p, gl)}</div>
  </div>
</section>
<section class="band">
  <div class="wrap">
    <div class="sh"><h2 id="listh">Top 20 on ${esc(R.pname(p))}</h2><input id="q" type="search" placeholder="Search games" aria-label="Search games"></div>
    <p class="src" id="listsrc">${esc(T.ps.note)}</p>
    <div class="grid" id="grid">${R.grid(p, "")}</div>
  </div>
</section>
<section class="band how" id="how">
  <div class="wrap">
    <h2>How we verify</h2>
    <div class="steps">
      <div><b>Sourced</b>Every value links to the guide, patch note or tech analysis it came from.</div>
      <div><b>Dated</b>Each game page shows when it was last checked. Patches change settings, so we re-check.</div>
      <div><b>Labelled</b>Where a value is our own call rather than a source's, it's tagged "our pick".</div>
      <div><b>Your console</b>Every game has its own page for each console it's on, with only the settings that console has.</div>
    </div>
  </div>
</section>`;
  const pickers = `<div class="lbl" style="margin-top:4px">Your console</div>
  <div class="pick" id="plats" role="group" aria-label="Console">${R.platButtons(p)}</div>${goalPicker(gl)}`;
  out("index.html", page({
    slug: "", title: "Dialed In: best console game settings for PS5, Xbox and Switch 2",
    desc: "The best settings for the most popular console games, by goal: max FPS, best visuals, competitive aim or cinematic. Graphics, aiming, vehicles, camera and audio, every value sourced and dated.",
    pageData: { type: "home" }, pickers, main
  }));
  files.push("index.html"); sitemap.push("");
}

/* game overview + game-on-console pages */
for (const g of G) {
  const ov = R.overview(g);
  const consoles = g.on.map(R.pname).join(", ");
  out(g.id + ".html", page({
    slug: g.id,
    title: `${g.name} best settings: ${consoles} · Dialed In`,
    desc: `How ${g.name} runs on ${consoles}, and the best graphics, aiming, vehicle, camera and audio settings for each. Checked ${S.verified}.`,
    pageData: { type: "overview", game: g.id },
    pickers: `<div class="lbl" style="margin-top:4px">Pick your console</div><div class="pick" id="plats" aria-label="Console">${R.platLinks(g, null)}</div>`,
    crumbs: [["Games", ""], [g.short, g.id]],
    main: `<div class="gh"><div class="wrap">${ov.head}</div></div><div class="band"><div class="wrap">${ov.body}</div></div>`
  }));
  files.push(g.id + ".html"); sitemap.push(g.id);

  for (const p of g.on) {
    const slug = R.href(g.id, p).replace(EXT, "");
    const n = R.rowsFor(g, p).length;
    out(slug + ".html", page({
      slug,
      title: `Best ${g.name} settings for ${R.pname(p)} (${S.verified.replace(/ \d+,/, "")}) · Dialed In`,
      desc: `${n} recommended ${g.name} settings for ${R.pname(p)}: graphics, aiming, vehicles, camera and audio, for max FPS, best visuals, competitive aim or cinematic play. Sourced and checked ${S.verified}.`,
      pageData: { type: "game", game: g.id, plat: p },
      pickers: `<div class="lbl" style="margin-top:4px">Your console</div><div class="pick" id="plats" aria-label="Console">${R.platLinks(g, p)}</div>${goalPicker("fps")}`,
      crumbs: [["Games", ""], [g.short, g.id], [R.pname(p), slug]],
      main: `<div class="gh"><div class="wrap" id="ghead">${R.gameHead(g, p)}</div></div><div class="band"><div class="wrap" id="gbody">${R.gameBody(g, p, "fps")}</div></div>`
    }));
    files.push(slug + ".html"); sitemap.push(slug);
  }
}

/* 404: served at any address, so it uses the full site address for its files */
out("404.html", page({
  slug: "404", title: "Page not found · Dialed In", desc: "This page doesn't exist on Dialed In.",
  pageData: { type: "404" }, base: S.url,
  main: `<div class="band"><div class="wrap"><h1 style="font-size:40px;margin-bottom:12px">That page isn't here</h1><p>It may have moved when we gave every game its own page.</p><a class="cta" href="${S.url}">See all games</a></div></div>`
}).replace(`href="${S.url}${R.href()}"`, `href="${S.url}"`));
files.push("404.html");

out("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map(s => `  <url><loc>${urlFor(s)}</loc><lastmod>${isoDate}</lastmod></url>`).join("\n")}
</urlset>
`);
out("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${S.url}sitemap.xml\n`);
console.log(`Built ${files.length} pages${EXT ? " (links end in " + EXT + ")" : ""}:`, files.join(", "));
