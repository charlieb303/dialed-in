/* Dialed In: shared page logic.
   build.js uses these functions to write every page as real HTML, and the browser
   reuses them when you switch console, goal or view. No outside scripts, no tracking. */
(function () {
  function make(S, G, T, SRC, ext) {
    ext = ext || "";
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const ext_ = 'rel="noopener noreferrer"';
    const plat = id => S.platforms.find(p => p.id === id);
    const pname = id => plat(id).name;
    const goal = id => S.goals.find(g => g.id === id);
    const game = id => G.find(g => g.id === id);
    const listKey = p => (p === "ps5" || p === "ps5pro") ? "ps" : p;
    const val = (r, g) => typeof r.v === "string" ? r.v : r.v[g];
    const rowsFor = (g, p) => g.rows.filter(r => !r.plat || r.plat.includes(p));
    const isPick = (r, g) => r.pick || (r.pickFor || []).includes(g);
    const changed = (r, g) => r.d !== undefined && val(r, g) !== r.d;
    const href = (gid, pid) => !gid ? (ext ? "index" + ext : "./") : gid + (pid ? "-" + plat(pid).slug : "") + ext;
    const goalHash = { fps: "max-fps", vis: "best-visuals", comp: "competitive-aim", cine: "cinematic" };
    const totalRows = () => G.reduce((n, g) => n + g.rows.length, 0);

    /* simple generic icons (not platform logos) */
    const ICON = {
      youtube: '<path d="M8 6l10 6-10 6z" fill="currentColor"/>',
      twitch: '<path d="M4 5h16v10l-4 4h-4l-3 3v-3H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M11 9v4M15 9v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
      instagram: '<rect x="4" y="4" width="16" height="16" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="16.8" cy="7.2" r="1.2" fill="currentColor"/>',
      ebay: '<path d="M3 11l8-8h9v9l-8 8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="15.5" cy="8.5" r="1.6" fill="currentColor"/>',
      discord: '<path d="M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M19 9h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-1v3l-4-3h-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>',
      search: '<circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
      flag: '<path d="M6 21V4M6 4h11l-2 4 2 4H6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>',
      copy: '<rect x="8" y="8" width="12" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" fill="none" stroke="currentColor" stroke-width="2"/>'
    };
    const icon = (id, size) => `<svg width="${size || 22}" height="${size || 22}" viewBox="0 0 24 24" aria-hidden="true">${ICON[id]}</svg>`;

    /* original cover art: game colour, brand purple, dial rings, short title */
    let cvN = 0;
    function cover(name, color, label) {
      const id = "cv" + (++cvN);
      const t = esc(label || name);
      const fs = t.length > 12 ? 30 : t.length > 8 ? 38 : 46;
      return `<div class="cover"><svg viewBox="0 0 320 180" role="img" aria-label="${esc(name)}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${color}"/><stop offset=".62" stop-color="#4f2683"/><stop offset="1" stop-color="#1a0d2e"/></linearGradient></defs><rect width="320" height="180" fill="url(#${id})"/><circle cx="266" cy="46" r="92" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="20"/><circle cx="266" cy="46" r="48" fill="none" stroke="#ffc62f" stroke-opacity=".35" stroke-width="8"/><path d="M266 46 L314 8" stroke="#ffc62f" stroke-width="8" stroke-linecap="round" stroke-opacity=".8"/><path d="M0 138 L320 96 L320 180 L0 180Z" fill="#0f0819" fill-opacity=".45"/><text x="18" y="160" font-family="Chakra Petch, Inter, sans-serif" font-weight="700" font-size="${fs}" fill="#fff">${t}</text></svg></div>`;
    }
    const gcover = g => cover(g.name, g.color, g.short);

    function feature(p, gl) {
      const first = T[listKey(p)].list.find(x => x[1]);
      const g = game(first[1]), perf = g.perf[p];
      const all = rowsFor(g, p);
      const rows = all.filter(r => r.d === undefined || changed(r, gl)).slice(0, 4);
      return `${gcover(g)}<div class="ph"><h2>${esc(g.name)}</h2><span>${esc(pname(p))} · ${esc(goal(gl).name)}</span></div>
        ${perf ? `<div class="big">${esc(perf[0])}</div>` : ""}
        ${rows.map(r => `<div class="prow"><b>${esc(r.n)}</b><span class="pill">${esc(val(r, gl))}</span></div>`).join("")}
        <a class="cta" href="${href(g.id, p)}">All ${all.length} settings →</a>`;
    }

    function grid(p, q, onlyReady) {
      q = (q || "").trim().toLowerCase();
      const items = T[listKey(p)].list.map((x, i) => [i + 1, ...x]).filter(x => x[1].toLowerCase().includes(q) && (!onlyReady || x[2]));
      if (!items.length) return `<p class="empty">No game in this list matches${q ? ` "${esc(q)}"` : ""}.</p>`;
      return `<ol class="pop">${items.map(([n, name, id]) => {
        const g = id && game(id), ready = g && g.on.includes(p);
        const inner = `<span class="rk">${n}</span><span class="nm">${esc(name)}</span><span class="${ready ? "ok" : "soon"}">${ready ? `${rowsFor(g, p).length} settings →` : "Coming soon"}</span>`;
        return `<li>${ready ? `<a href="${href(g.id, p)}">${inner}</a>` : `<div>${inner}</div>`}</li>`;
      }).join("")}</ol>`;
    }

    const popTabs = cur => S.platforms.map(p => `<button type="button" data-pop="${p.id}" aria-pressed="${p.id === cur}">${esc(p.name)}</button>`).join("");
    const platButtons = cur => S.platforms.map(p => `<button type="button" id="p-${p.id}" data-p="${p.id}" aria-pressed="${p.id === cur}">${esc(p.name)}</button>`).join("");
    const platLinks = (g, cur) => g.on.map(pid => `<a href="${href(g.id, pid)}" id="p-${pid}" ${pid === cur ? 'aria-current="page"' : ""}>${esc(pname(pid))}</a>`).join("");
    const goalButtons = (cur, pre) => S.goals.map(x => `<button type="button" id="${pre || "g"}-${x.id}" data-g="${x.id}" aria-pressed="${x.id === cur}">${esc(x.name)}</button>`).join("");
    const goalPicker = gl => `<div class="lbl">Your goal</div><div class="seg" id="goals" role="group" aria-label="Goal">${goalButtons(gl)}</div><div class="goalnote" id="goalnote">${esc(goal(gl).blurb)}</div>`;

    function numbering(g, p) {
      const used = [...new Set([...g.perf[p][2], ...(g.noteSrc || []), ...rowsFor(g, p).flatMap(r => r.s)])];
      return { used, nums: Object.fromEntries(used.map((u, i) => [u, i + 1])) };
    }
    const refs = (ids, nums) => ids && ids.length ? `<sup>${ids.map(id => `<a href="#src-${id}" title="${esc(SRC[id][0])}">${nums[id]}</a>`).join(",")}</sup>` : "";
    const srcList = (ids) => `<div class="srcs" id="srcs"><h2>Sources</h2><ol>${ids.map(u => `<li id="src-${u}"><a href="${esc(SRC[u][1])}" ${ext_}>${esc(SRC[u][0])}</a></li>`).join("")}</ol></div>`;

    function gameHero(g, p) {
      const { nums } = numbering(g, p), perf = g.perf[p];
      return `<div class="hh"><div>
        <p class="crumbs"><a href="${href()}">Home</a> / <a href="${href("games")}">Guides</a> / <a href="${href(g.id)}">${esc(g.short)}</a> / ${esc(pname(p))}</p>
        <h1>Best ${esc(g.name)} settings for ${esc(pname(p))}</h1>
        <div class="perf"><div class="big">${esc(perf[0])}</div><p>${esc(perf[1])}${refs(perf[2], nums)}</p></div>
      </div>${gcover(g)}</div>`;
    }

    function reportUrl(g, p) {
      const t = `Outdated setting: ${g.name} (${pname(p)})`;
      const b = `Page: ${S.url}${href(g.id, p).replace(ext, "")}\n\nWhich setting is wrong or changed?\n\nWhat should it be now (and a link if you have one)?\n`;
      return `${S.repo}/issues/new?title=${encodeURIComponent(t)}&body=${encodeURIComponent(b)}`;
    }

    function gameBody(g, p, gl, compare) {
      const { used, nums } = numbering(g, p);
      const rows = rowsFor(g, p);
      const cats = S.cats.map((c, ci) => {
        const rs = rows.filter(r => r.c === ci);
        if (!rs.length) return "";
        const head = compare
          ? `<tr><th>Setting</th>${S.goals.map(x => `<th class="${x.id === gl ? "on" : ""}">${esc(x.name)}</th>`).join("")}</tr>`
          : `<tr><th>Setting</th><th>Set to</th><th>Default</th><th>Why</th></tr>`;
        const body = rs.map(r => {
          const name = `<td data-l="Setting">${esc(r.n)}${r.p ? `<span class="path">${esc(r.p)}</span>` : ""}</td>`;
          if (compare) return `<tr>${name}${S.goals.map(x => `<td class="v" data-l="${esc(x.name)}"><span class="${changed(r, x.id) ? "chg" : ""}">${esc(val(r, x.id))}</span>${isPick(r, x.id) ? `<span class="tag">our pick</span>` : ""}</td>`).join("")}</tr>`;
          return `<tr>${name}<td class="v" data-l="Set to"><span class="${changed(r, gl) ? "chg" : ""}">${esc(val(r, gl))}</span>${isPick(r, gl) ? `<span class="tag">our pick</span>` : ""}${refs(r.s, nums)}</td><td data-l="Default">${r.d !== undefined ? esc(r.d) : ""}</td><td class="why" data-l="Why">${r.w ? esc(r.w) : ""}</td></tr>`;
        }).join("");
        return `<section class="cat" id="c-${ci}"><h2>${esc(c)}</h2><div class="tw"><table class="stack"><thead>${head}</thead><tbody>${body}</tbody></table></div></section>`;
      }).join("");
      const missing = S.cats.filter((c, ci) => !rows.some(r => r.c === ci));
      const others = g.on.filter(x => x !== p);
      const nCats = S.cats.filter((c, ci) => rows.some(r => r.c === ci)).length;
      const jumps = S.cats.map((c, ci) => rows.some(r => r.c === ci) ? `<a href="#c-${ci}">${esc(c.replace(" & display", "").replace("Movement & controls", "Controls").replace("TV & console", "TV"))}</a>` : "").join("");
      const sel = (id, label, opts) => `<label class="gsel"><span class="sl">${label}</span><select id="${id}">${opts}</select></label>`;
      return `<div class="gbar" id="gbar">
          <div class="ctl">
            <div class="grp"><span class="gl">Goal</span><div class="seg seg-s" id="goals2" role="group" aria-label="Goal">${goalButtons(gl, "g2")}</div>
              ${sel("goalsel", "Goal", S.goals.map(x => `<option value="${x.id}"${x.id === gl ? " selected" : ""}>${esc(x.name)}</option>`).join(""))}</div>
          </div>
          <nav class="jump" aria-label="Jump to section">${jumps}<a href="#srcs">Sources</a></nav>
        </div>
        <p class="info"><b>${rows.length} settings</b> · ${nCats} of ${S.cats.length} categories · ${used.length} sources · checked ${esc(g.checked || S.verified)} · <span class="chg">gold</span> = change from default</p>
        ${g.note ? `<p class="gnote">${esc(g.note)}${refs(g.noteSrc, nums)}</p>` : ""}
        <div class="tools">
          <button type="button" class="btn solid" id="copy">${icon("copy", 18)} Copy settings</button>
          <button type="button" class="btn" id="compare" aria-pressed="${!!compare}">Compare all goals</button>
          <a class="btn" href="${esc(reportUrl(g, p))}" ${ext_}>${icon("flag", 18)} Report outdated setting</a>
        </div>
        ${compare ? `<p class="ctx" id="ctx">All four goals side by side</p>` : ""}
        ${cats}
        ${missing.length ? `<p class="empty">Not verified yet for this game: ${missing.map(esc).join(", ")}.</p>` : ""}
        ${others.length ? `<nav class="others" aria-label="Other consoles">${others.map(o => `<a class="btn" href="${href(g.id, o)}">${esc(g.short)} on ${esc(pname(o))}</a>`).join("")}</nav>` : ""}
        ${discordAsk(g)}
        ${moreGuides(g, p)}
        ${srcList(used)}`;
    }

    function discordAsk(g) {
      const d = (S.socials || []).find(x => x.id === "discord");
      if (!d) return "";
      return `<aside class="ask"><span class="ic">${icon("discord", 26)}</span><div><b>Questions about these ${esc(g.short)} settings?</b><span>Ask in the ${esc(S.brand)} Discord: settings help, patch changes and people to squad up with.</span></div><a class="cta" href="${esc(d.url)}" rel="me noopener noreferrer">Join the Discord</a></aside>`;
    }

    /* tile for a finished guide; p = console page to link to, or none for the overview page */
    const guideTile = (g, p) => `<a class="tile ready" href="${href(g.id, p)}" data-on="${g.on.join(" ")}">${gcover(g)}<span class="meta"><span class="t">${esc(g.name)}</span><span class="st">${p ? `${rowsFor(g, p).length} settings for ${esc(pname(p))}` : esc(g.on.map(pname).join(" · "))}</span></span></a>`;
    const allGuides = p => G.filter(g => !p || g.on.includes(p)).map(g => guideTile(g, p)).join("");

    function moreGuides(g, p) {
      const pool = G.filter(x => x.id !== g.id && (!p || x.on.includes(p)));
      if (!pool.length) return "";
      const start = G.indexOf(g) % pool.length;
      const pick = pool.slice(start).concat(pool.slice(0, start)).slice(0, 4);
      return `<section class="more"><div class="sh"><h2>More guides${p ? ` for ${esc(pname(p))}` : ""}</h2><a class="btn" href="${href("games")}">All guides →</a></div><div class="grid">${pick.map(x => guideTile(x, p)).join("")}</div></section>`;
    }

    function overview(g) {
      const ids = [...new Set([...g.on.flatMap(p => g.perf[p][2]), ...(g.noteSrc || [])])];
      const nums = Object.fromEntries(ids.map((u, i) => [u, i + 1]));
      const missing = S.platforms.filter(p => !g.on.includes(p.id)).map(p => p.name);
      return {
        head: `<div class="hh"><div><p class="crumbs"><a href="${href()}">Games</a> / ${esc(g.short)}</p>
          <h1>${esc(g.name)}: best settings on every console</h1>
          <p class="lede">How ${esc(g.short)} runs on each console, then the exact settings for yours.${missing.length ? ` Not on ${esc(missing.join(", "))}.` : ""}</p>
          <div class="lbl">Pick your console</div><div class="seg" id="plats" aria-label="Console">${platLinks(g, null)}</div></div>${gcover(g)}</div>`,
        body: `${g.note ? `<p class="gnote">${esc(g.note)}${refs(g.noteSrc, nums)}</p>` : ""}
          <div class="cards">${g.on.map(p => {
            const perf = g.perf[p];
            return `<article class="card"><h2>${esc(pname(p))}</h2><div class="big">${esc(perf[0])}</div><p>${esc(perf[1])}${refs(perf[2], nums)}</p><a class="cta" href="${href(g.id, p)}">${rowsFor(g, p).length} settings →</a></article>`;
          }).join("")}</div>${moreGuides(g, null)}${ids.length ? srcList(ids) : ""}`
      };
    }

    function searchItems() {
      const seen = new Map();
      G.forEach(g => seen.set(g.name, { name: g.name, url: href(g.id), note: g.on.map(pname).join(" · ") }));
      Object.values(T).forEach(l => l.list.forEach(([n]) => { if (!seen.has(n) && !G.some(g => g.name.toLowerCase() === n.toLowerCase())) seen.set(n, { name: n, url: "", note: "Guide coming soon" }); }));
      return [...seen.values()];
    }

    function copyText(g, p, gl) {
      const rows = rowsFor(g, p);
      return [`${g.name}: ${pname(p)}, ${goal(gl).name} (Dialed In by ${S.brand}, checked ${g.checked || S.verified})`, ""]
        .concat(S.cats.flatMap((c, ci) => { const rs = rows.filter(r => r.c === ci); return rs.length ? [c.toUpperCase(), ...rs.map(r => `- ${r.n}: ${val(r, gl)}`), ""] : []; }))
        .concat([`${S.url}${href(g.id, p).replace(ext, "")}`]).join("\n");
    }

    return { popTabs, allGuides, guideTile, moreGuides, esc, ext_, pname, goal, game, rowsFor, href, goalHash, totalRows, icon, cover, gcover, feature, grid, platButtons, platLinks, goalButtons, goalPicker, gameHero, gameBody, overview, searchItems, copyText };
  }

  if (typeof module !== "undefined") { module.exports = make; return; }

  /* ---------- browser ---------- */
  let PAGE = { type: "home" };
  try { PAGE = JSON.parse(document.body.dataset.page || "{}"); } catch (e) {}
  const R = make(window.SITE, window.GAMES, window.TOP, window.SOURCES, PAGE.ext);
  const $ = id => document.getElementById(id);
  let st = { plat: null, goal: "fps", compare: false, pop: "ps5" };
  try { Object.assign(st, JSON.parse(localStorage.getItem("dialedin") || "{}")); } catch (e) {}
  if (PAGE.plat) st.plat = PAGE.plat;
  const fromHash = Object.entries(R.goalHash).find(([, h]) => h === location.hash.slice(1));
  if (fromHash) st.goal = fromHash[0];
  const save = () => { try { localStorage.setItem("dialedin", JSON.stringify(st)); } catch (e) {} };

  if (PAGE.type === "home") {
    const old = { "gta-6": "gta-6", "mw4": "modern-warfare-4", "fortnite": "fortnite" }[location.hash.slice(1)];
    if (old) { location.replace(R.href(old)); return; }
  }

  function toast(msg) { const t = $("toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("on"), 1800); }

  function paint() {
    if ($("goals")) { $("goals").innerHTML = R.goalButtons(st.goal); $("goalnote").textContent = R.goal(st.goal).blurb; }
    if (PAGE.type === "games") {
      const f = st.gfilter || "";
      $("gfilter").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.f === f)));
      $("allgrid").innerHTML = R.allGuides(f || null);
      $("gcount").textContent = `${$("allgrid").children.length} full guides${f ? " on " + R.pname(f) : ""}`;
    }
    const hc = $("hconsole");
    if (hc && PAGE.type !== "game" && PAGE.type !== "overview") hc.value = (PAGE.type === "games" ? (st.gfilter || "") : (st.plat || ""));
    if (PAGE.type === "home") {
      const pp = st.plat || "ps5", pop = st.plat || st.pop || "ps5";
      $("plats").innerHTML = R.platButtons(st.plat);
      $("plathint").textContent = st.plat ? `Showing guides for ${R.pname(st.plat)}.` : "Pick one to tailor the guides below.";
      $("feature").innerHTML = R.feature(pp, st.goal);
      $("homeh").textContent = st.plat ? `Guides for ${R.pname(st.plat)}` : "All guides";
      $("homeguides").innerHTML = R.allGuides(st.plat);
      $("listh").textContent = `Popular on ${R.pname(pop)} right now`;
      $("poptabs").innerHTML = R.popTabs(pop);
      $("listsrc").textContent = window.TOP[(pop === "ps5" || pop === "ps5pro") ? "ps" : pop].note;
      $("grid").innerHTML = R.grid(pop, "", false);
    }
    if (PAGE.type === "game") {
      const g = R.game(PAGE.game);
      $("gbody").innerHTML = R.gameBody(g, PAGE.plat, st.goal, st.compare);
      $("copy").onclick = () => navigator.clipboard.writeText(R.copyText(g, PAGE.plat, st.goal)).then(() => toast("Copied"), () => toast("Couldn't copy here"));
      $("compare").onclick = () => { st.compare = !st.compare; save(); paint(); };
    }
  }

  if (PAGE.type === "home") {
    $("plats").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; st.plat = b.dataset.p; st.pop = b.dataset.p; save(); paint(); });
    $("poptabs").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; st.pop = b.dataset.pop; if (st.plat) st.plat = b.dataset.pop; save(); paint(); });
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-g]"); if (!b) return;
    st.goal = b.dataset.g; save();
    const y = window.scrollY; paint(); window.scrollTo(0, y);
    if (PAGE.type === "game") history.replaceState(null, "", "#" + R.goalHash[st.goal]);
  });
  document.addEventListener("change", e => {
    if (e.target.id === "hconsole") {
      const v = e.target.value || null;
      if (PAGE.type === "game" || PAGE.type === "overview") { if (v) { st.plat = v; save(); const gh = Object.values(R.goalHash).includes(location.hash.slice(1)) ? location.hash : ""; location.href = R.href(PAGE.game, v) + (PAGE.type === "game" ? gh : ""); } return; }
      st.plat = v; if (v) st.pop = v;
      if (PAGE.type === "games") st.gfilter = v || "";
      save(); paint(); return;
    }
    if (e.target.id !== "goalsel") return;
    st.goal = e.target.value; save();
    const y = window.scrollY; paint(); window.scrollTo(0, y);
    history.replaceState(null, "", "#" + R.goalHash[st.goal]);
  });
  const menu = document.querySelector(".mnav");
  if (menu) {
    document.addEventListener("click", e => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
    menu.addEventListener("click", e => { if (e.target.closest(".mpanel a")) menu.open = false; });
  }
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (menu && menu.open) { menu.open = false; menu.querySelector("summary").focus(); }
    const d = $("search"); if (d && d.open) d.close();
  });
  if (PAGE.type === "games") $("gfilter").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; st.gfilter = b.dataset.f; if (b.dataset.f) st.plat = b.dataset.f; save(); paint(); });

  /* quick search */
  const dlg = $("search"), sq = $("sq"), res = $("res");
  const items = R.searchItems();
  function list() {
    const q = sq.value.trim().toLowerCase();
    const hits = items.filter(i => i.name.toLowerCase().includes(q)).sort((a, b) => (b.url ? 1 : 0) - (a.url ? 1 : 0));
    res.innerHTML = hits.length ? hits.map(i => i.url
      ? `<li><a href="${R.esc(i.url)}"><b>${R.esc(i.name)}</b><span>${R.esc(i.note)}</span></a></li>`
      : `<li><a aria-disabled="true"><b>${R.esc(i.name)}</b><span>${R.esc(i.note)}</span></a></li>`).join("")
      : `<li class="empty">No match yet. Tell ${R.esc(window.SITE.brand)} which game to add next.</li>`;
  }
  function openSearch() { if (!dlg) return; sq.value = ""; list(); if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); sq.focus(); }
  if (dlg) {
    document.querySelectorAll("[data-search]").forEach(b => b.addEventListener("click", openSearch));
    sq.addEventListener("input", list);
    $("sclose").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
    document.addEventListener("keydown", e => {
      if (e.key === "/" && !/input|textarea/i.test(document.activeElement.tagName) && !dlg.open) { e.preventDefault(); openSearch(); }
    });
  }

  save();
  paint();
})();
