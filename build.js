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
const urlFor = slug => S.url + (slug || "");
const toIso = d => new Date(d + " 12:00").toISOString().slice(0, 10);
const isoDate = toIso(S.verified);
const latest = G.map(g => g.checked || S.verified).sort((x, y) => new Date(y) - new Date(x))[0];
const brandName = `Dialed In by ${S.brand}`;
const GOOGLE_VERIFY = "kNvkDKeialM50fvsV59ZfdJ_7HREt5mlOC0hmJ4PHE0"; // Google Search Console ownership (charlieb303)

/* Security: the site runs only its own files. No outside scripts, fonts, frames or forms. */
const CSP = "default-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'; manifest-src 'self'; upgrade-insecure-requests";

const socialLinks = cls => S.socials.map(s => `<a class="${cls || ""}" href="${esc(s.url)}" rel="me noopener noreferrer" aria-label="${esc(s.name)}: ${esc(s.handle)}" title="${esc(s.name)}">${R.icon(s.id)}</a>`).join("");

const SHORT = { ps5: "PS5", ps5pro: "PS5 Pro", xbox: "Xbox", switch2: "Switch 2" };
function consoleSelect(pd) {
  const g = pd.game ? G.find(x => x.id === pd.game) : null;
  const opts = (pd.type === "game" || pd.type === "overview" ? [] : [["", "All consoles"]]).concat(S.platforms.map(p => [p.id, SHORT[p.id]]));
  const head = pd.type === "overview" ? `<option value="" selected disabled>Console</option>` : "";
  return `<label class="hcon"><span class="sr">Your console</span><select id="hconsole" aria-label="Your console">${head}${opts.map(([id, n]) => {
    const off = g && id && !g.on.includes(id);
    return `<option value="${id}"${pd.plat === id ? " selected" : ""}${off ? " disabled" : ""}>${esc(n)}${off ? " (not on this game)" : ""}</option>`;
  }).join("")}</select></label>`;
}

function page({ slug, title, desc, pageData, main, crumbs, base, mod }) {
  const a = base || "";
  const ld = [{
    "@context": "https://schema.org", "@type": "WebPage", name: title, description: desc, url: urlFor(slug), dateModified: mod || isoDate,
    publisher: { "@type": "Organization", name: brandName, url: S.url, sameAs: S.socials.map(s => s.url) }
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
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">${slug === "" ? `\n<meta name="google-site-verification" content="${GOOGLE_VERIFY}">` : ""}
<meta name="author" content="${esc(S.brand)}">
<meta name="theme-color" content="#4f2683">
<link rel="canonical" href="${urlFor(slug)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(brandName)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${urlFor(slug)}">
<meta name="twitter:card" content="summary">
<link rel="icon" href="${a}favicon.svg" type="image/svg+xml">
<link rel="preload" href="${a}chakra-petch-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${a}site.css">
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld).replace(/</g, "\\u003c")}</script>
</head>
<body data-page="${esc(JSON.stringify(Object.assign({ ext: EXT }, pageData)))}">
<header class="bar">
  <div class="wrap">
    <a class="logo" href="${a}${R.href()}" aria-label="${esc(brandName)}, home">
      <svg width="36" height="36" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="15" fill="#4f2683" stroke="#ffc62f" stroke-width="3"/><circle cx="17" cy="17" r="4" fill="#fff"/><path d="M17 17 L26 8" stroke="#ffc62f" stroke-width="4" stroke-linecap="round"/></svg>
      <span><b>Dialed In</b><small>by ${esc(S.brand)}</small></span>
    </a>
    ${pageData.type === "404" ? "" : consoleSelect(pageData)}
    <nav aria-label="Main">
      <a class="hide-s" href="${a}${R.href("games")}">Guides</a>
      <a class="hide-s" href="${a}${R.href()}#popular">Popular</a>
      <a class="hide-s" href="${a}${R.href()}#creator">Follow</a>
      <button type="button" class="iconbtn" data-search aria-label="Search games">${R.icon("search", 20)} <span class="hide-s">Search</span> <kbd class="hide-s">/</kbd></button>
      <span class="soc">${socialLinks("iconbtn")}</span>
      <details class="mnav"><summary class="iconbtn" aria-label="Menu"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></summary>
        <div class="mpanel">
          <a href="${a}${R.href()}">Home</a>
          <a href="${a}${R.href("games")}">All guides</a>
          <a href="${a}${R.href()}#popular">Popular by console</a>
          <a href="${a}${R.href()}#how">How we verify</a>
          <b>Follow ${esc(S.brand)}</b>
          ${S.socials.map(s => `<a href="${esc(s.url)}" rel="me noopener noreferrer">${R.icon(s.id, 18)} ${esc(s.name)}</a>`).join("")}
        </div>
      </details>
    </nav>
  </div>
</header>
<main>
${main}
</main>
<footer><div class="wrap fg">
  <div><b>${esc(brandName)}</b><p>The best settings for the games everyone's playing, by goal, for PS5, PS5 Pro, Xbox Series X|S and Switch 2. Every value is sourced and dated. Last checked ${esc(latest)}.</p><p>Not affiliated with any game publisher, console maker or sports team. Game names belong to their owners.</p></div>
  <div><b>Follow</b><ul>${S.socials.map(s => `<li><a href="${esc(s.url)}" rel="me noopener noreferrer">${esc(s.name)} · ${esc(s.handle)}</a></li>`).join("")}</ul></div>
  <div><b>Site</b><ul><li><a href="${a}${R.href("games")}">All guides</a></li><li><a href="${a}${R.href()}#popular">Popular by console</a></li><li><a href="${a}${R.href()}#how">How we verify</a></li><li><a href="${esc(S.repo)}/issues/new" rel="noopener noreferrer">Report a problem</a></li><li><a href="${a}sitemap.xml">Sitemap</a></li></ul></div>
</div></footer>
<dialog id="search" aria-label="Search games">
  <div class="sbox"><label class="sr" for="sq">Search games</label><input id="sq" type="search" placeholder="Search games" autocomplete="off"><button type="button" class="btn" id="sclose">Close</button></div>
  <ul class="res" id="res"></ul>
</dialog>
<div class="toast" id="toast" role="status"></div>
<script src="${a}data/games.js"></script>
<script src="${a}app.js"></script>
</body>
</html>
`;
}

const files = [], sitemap = [], lastmod = {};

/* home */
{
  const p = "ps5", gl = "fps";
  const main = `<section class="hero"><div class="wrap hh">
  <div>
    <h1>The best settings for the games everyone's playing</h1>
    <p class="lede">Pick your console and what you care about. Get the exact graphics, aiming, vehicle, camera and audio settings, every one sourced and dated.</p>
    <button type="button" class="hsearch" data-search>${R.icon("search", 22)}<span>Search ${G.length} guides and popular games</span><kbd>/</kbd></button>
    <div class="lbl">Your console</div>
    <div class="seg" id="plats" role="group" aria-label="Console">${R.platButtons(null)}</div>
    <p class="goalnote" id="plathint">Pick one to tailor the guides below.</p>
    <div class="stats"><div><b>${G.length}</b>full guides</div><div><b>${R.totalRows()}</b>settings</div><div><b>4</b>consoles</div><div><b>${esc(latest.replace(/, \d+$/, ""))}</b>last checked</div></div>
  </div>
  <div class="panel" id="feature">${R.feature(p, gl)}</div>
</div></section>
<section class="band" id="guides"><div class="wrap">
  <div class="sh"><h2 id="homeh">All guides</h2><a class="btn" href="${R.href("games")}">Guides page →</a></div>
  <p class="src">Pick a game for its full settings guide.</p>
  <div class="grid" id="homeguides">${R.allGuides(null)}</div>
</div></section>
<section class="band popb" id="popular"><div class="wrap">
  <div class="sh"><h2 id="listh">Popular on ${esc(R.pname(p))} right now</h2></div>
  <div class="seg poptabs" id="poptabs" role="group" aria-label="Popular on which console">${R.popTabs(p)}</div>
  <p class="src" id="listsrc">${esc(T.ps.note)}</p>
  <div id="grid">${R.grid(p, "", false)}</div>
</div></section>
<section class="band creator" id="creator"><div class="wrap">
  <h2>Made by ${esc(S.brand)}</h2>
  <p>Dialed In is built and checked by ${esc(S.brand)}. Watch the breakdowns, catch the streams, ask about settings in the Discord, and shop Rebel Trading Cards.</p>
  <div class="links">${S.socials.map(s => `<a href="${esc(s.url)}" rel="me noopener noreferrer"><span class="ic">${R.icon(s.id, 24)}</span><span><b>${esc(s.name)}</b><span>${esc(s.blurb)} · ${esc(s.handle)}</span></span></a>`).join("")}</div>
</div></section>
<section class="band how" id="how"><div class="wrap">
  <h2>How we verify</h2>
  <div class="steps">
    <div><b>Sourced</b>Every value links to the guide, patch note or tech analysis it came from.</div>
    <div><b>Dated</b>Each page shows when it was last checked. Patches change settings, so we re-check.</div>
    <div><b>Labelled</b>Where a value is our own call rather than a source's, it's tagged "our pick".</div>
    <div><b>Fixable</b>Spot something out of date? Every guide has a "Report outdated setting" button.</div>
  </div>
</div></section>`;
  out("index.html", page({
    slug: "", title: `${brandName}: best console game settings for PS5, Xbox and Switch 2`,
    desc: `The best settings for ${G.length} of the most popular console games, by goal: max FPS, best visuals, competitive aim or cinematic. Graphics, aiming, vehicles, camera and audio, every value sourced and dated.`,
    pageData: { type: "home" }, main
  }));
  files.push("index.html"); sitemap.push("");
}

/* all guides page */
{
  const filters = [["", "All consoles"], ...S.platforms.map(p => [p.id, p.name])];
  out("games.html", page({
    slug: "games",
    title: `All game settings guides: PS5, Xbox and Switch 2 · Dialed In`,
    desc: `Every full settings guide on Dialed In by ${S.brand}: ${G.map(g => g.short).join(", ")}. Filter by PS5, PS5 Pro, Xbox Series X|S or Switch 2.`,
    pageData: { type: "games" },
    crumbs: [["Games", ""], ["All guides", "games"]],
    main: `<section class="hero"><div class="wrap hh1">
  <p class="crumbs"><a href="${R.href()}">Games</a> / All guides</p>
  <h1>All guides</h1>
  <p class="lede">Every game with a full settings guide. Filter by your console, then pick a game.</p>
  <div class="lbl">Filter by console</div>
  <div class="seg" id="gfilter" role="group" aria-label="Filter by console">${filters.map(([id, n]) => `<button type="button" data-f="${id}" aria-pressed="${id === ""}">${esc(n)}</button>`).join("")}</div>
</div></section>
<section class="band"><div class="wrap">
  <p class="src" id="gcount">${G.length} full guides</p>
  <div class="grid" id="allgrid">${R.allGuides(null)}</div>
  <p class="empty">More guides are on the way. Missing a game? <a href="${esc(S.repo)}/issues/new?title=${encodeURIComponent("Guide request: ")}" rel="noopener noreferrer">Request it</a>.</p>
</div></section>`
  }));
  files.push("games.html"); sitemap.push("games");
}

/* game overview + game-on-console pages */
for (const g of G) {
  const ov = R.overview(g);
  const consoles = g.on.map(R.pname).join(", ");
  const chk = g.checked || S.verified, mod = toIso(chk);
  out(g.id + ".html", page({
    slug: g.id,
    title: `${g.name} best settings: ${consoles} · Dialed In`,
    desc: `How ${g.name} runs on ${consoles}, and the best graphics, aiming, vehicle, camera and audio settings for each. Checked ${chk}.`,
    pageData: { type: "overview", game: g.id }, mod,
    crumbs: [["Games", ""], [g.short, g.id]],
    main: `<section class="hero gh"><div class="wrap">${ov.head}</div></section><div class="band"><div class="wrap">${ov.body}</div></div>`
  }));
  files.push(g.id + ".html"); sitemap.push(g.id); lastmod[g.id] = mod;

  for (const p of g.on) {
    const slug = R.href(g.id, p).replace(EXT, "");
    const n = R.rowsFor(g, p).length;
    out(slug + ".html", page({
      slug,
      title: `Best ${g.name} settings for ${R.pname(p)} (${chk.replace(/ \d+,/, "")}) · Dialed In`,
      desc: `${n} recommended ${g.name} settings for ${R.pname(p)}: graphics, aiming, vehicles, camera and audio, for max FPS, best visuals, competitive aim or cinematic play. Sourced and checked ${chk}.`,
      pageData: { type: "game", game: g.id, plat: p }, mod,
      crumbs: [["Games", ""], [g.short, g.id], [R.pname(p), slug]],
      main: `<section class="hero gh"><div class="wrap" id="ghead">${R.gameHero(g, p)}</div></section><div class="band"><div class="wrap" id="gbody">${R.gameBody(g, p, "fps", false)}</div></div>`
    }));
    files.push(slug + ".html"); sitemap.push(slug); lastmod[slug] = mod;
  }
}

/* 404: can be served at any address, so it uses the full site address for its files */
out("404.html", page({
  slug: "404", title: `Page not found · ${brandName}`, desc: "This page doesn't exist on Dialed In.",
  pageData: { type: "404", ext: "" }, base: S.url,
  main: `<section class="hero"><div class="wrap hh"><div><h1>That page isn't here</h1><p class="lede">It may have moved when every game got its own page.</p><p><a class="cta" href="${S.url}">See all games</a></p></div></div></section>`
}).split(`href="${S.url}./`).join(`href="${S.url}`));
files.push("404.html");

out("favicon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 34"><circle cx="17" cy="17" r="15" fill="#4f2683" stroke="#ffc62f" stroke-width="3"/><circle cx="17" cy="17" r="4" fill="#fff"/><path d="M17 17 L26 8" stroke="#ffc62f" stroke-width="4" stroke-linecap="round"/></svg>\n`);
out("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map(s => `  <url><loc>${urlFor(s)}</loc><lastmod>${lastmod[s] || isoDate}</lastmod></url>`).join("\n")}
</urlset>
`);
out("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${S.url}sitemap.xml\n`);
console.log(`Built ${files.length} pages${EXT ? " (links end in " + EXT + ")" : ""}.`);
