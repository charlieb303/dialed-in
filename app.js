/* Dialed In: shared page logic.
   The build script (build.js) uses the same functions to write every page as real HTML,
   and the browser uses them again when you switch console or goal. */
(function () {
  function make(S, G, T, SRC, ext) {
    ext = ext || "";
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const plat = id => S.platforms.find(p => p.id === id);
    const pname = id => plat(id).name;
    const goal = id => S.goals.find(g => g.id === id);
    const game = id => G.find(g => g.id === id);
    const listKey = p => (p === "ps5" || p === "ps5pro") ? "ps" : p;
    const val = (r, g) => typeof r.v === "string" ? r.v : r.v[g];
    const rowsFor = (g, p) => g.rows.filter(r => !r.plat || r.plat.includes(p));
    const isPick = (r, g) => r.pick || (r.pickFor || []).includes(g);
    const href = (gid, pid) => !gid ? (ext ? "index" + ext : "./") : gid + (pid ? "-" + plat(pid).slug : "") + ext;
    const goalHash = { fps: "max-fps", vis: "best-visuals", comp: "competitive-aim", cine: "cinematic" };

    function feature(p, gl) {
      const first = T[listKey(p)].list.find(x => x[1]);
      const g = game(first[1]), perf = g.perf[p];
      const all = rowsFor(g, p);
      const rows = all.filter(r => r.d === undefined || val(r, gl) !== r.d).slice(0, 5);
      return `<div class="ph"><h2>${esc(g.name)}</h2><span>${esc(pname(p))} · ${esc(goal(gl).name)}</span></div>
        ${perf ? `<div class="big">${esc(perf[0])}</div>` : ""}
        ${rows.map(r => `<div class="prow"><b>${esc(r.n)}</b><span class="pill">${esc(val(r, gl))}</span></div>`).join("")}
        <a class="cta" href="${href(g.id, p)}">See all ${all.length} settings</a>`;
    }

    function grid(p, q) {
      q = (q || "").trim().toLowerCase();
      const items = T[listKey(p)].list.filter(x => x[0].toLowerCase().includes(q));
      if (!items.length) return `<p class="empty">No game in this list matches "${esc(q)}".</p>`;
      return items.map(([name, id]) => {
        const g = id && game(id);
        return g
          ? `<a class="tile ready" href="${href(g.id, p)}"><span class="t">${esc(name)}</span><span class="st"><span class="dot" style="background:${g.color}"></span>Full guide · ${rowsFor(g, p).length} settings</span></a>`
          : `<div class="tile"><span class="t">${esc(name)}</span><span class="st">Guide coming soon</span></div>`;
      }).join("");
    }

    function platButtons(cur) {
      return S.platforms.map(p => `<button type="button" id="p-${p.id}" data-p="${p.id}" aria-pressed="${p.id === cur}">${esc(p.name)}</button>`).join("");
    }
    function platLinks(g, cur) {
      return g.on.map(pid => `<a href="${href(g.id, pid)}" id="p-${pid}" ${pid === cur ? 'aria-current="page"' : ""}>${esc(pname(pid))}</a>`).join("");
    }
    function goalButtons(cur) {
      return S.goals.map(x => `<button type="button" id="g-${x.id}" data-g="${x.id}" aria-pressed="${x.id === cur}">${esc(x.name)}</button>`).join("");
    }

    function numbering(g, p) {
      const used = [...new Set([...g.perf[p][2], ...rowsFor(g, p).flatMap(r => r.s)])];
      return { used, nums: Object.fromEntries(used.map((u, i) => [u, i + 1])) };
    }
    const refs = (ids, nums) => `<sup>${ids.map(id => `<a href="#src-${id}" title="${esc(SRC[id][0])}">${nums[id]}</a>`).join(",")}</sup>`;

    function gameHead(g, p) {
      const { nums } = numbering(g, p), perf = g.perf[p];
      return `<p class="crumbs"><a href="${href()}">Games</a> / <a href="${href(g.id)}">${esc(g.short)}</a> / ${esc(pname(p))}</p>
        <h1>Best ${esc(g.name)} settings for ${esc(pname(p))}</h1>
        <div class="perf"><div class="big" style="margin:0">${esc(perf[0])}</div><p>${esc(perf[1])}${refs(perf[2], nums)}</p></div>`;
    }

    function gameBody(g, p, gl) {
      const { used, nums } = numbering(g, p);
      const rows = rowsFor(g, p);
      const cats = S.cats.map((c, ci) => {
        const rs = rows.filter(r => r.c === ci);
        if (!rs.length) return "";
        return `<section class="cat"><h2>${esc(c)}</h2><table class="stack"><thead><tr><th>Setting</th><th>Set to</th><th>Default</th><th>Why</th></tr></thead><tbody>${rs.map(r => {
          const v = val(r, gl), changed = r.d !== undefined && v !== r.d;
          return `<tr><td data-l="Setting">${esc(r.n)}${r.p ? `<span class="path">${esc(r.p)}</span>` : ""}</td><td class="v" data-l="Set to"><span class="${changed ? "chg" : ""}">${esc(v)}</span>${isPick(r, gl) ? `<span class="tag">our pick</span>` : ""}${refs(r.s, nums)}</td><td data-l="Default">${r.d !== undefined ? esc(r.d) : ""}</td><td class="why" data-l="Why">${r.w ? esc(r.w) : ""}</td></tr>`;
        }).join("")}</tbody></table></section>`;
      }).join("");
      const missing = S.cats.filter((c, ci) => !rows.some(r => r.c === ci));
      const others = g.on.filter(x => x !== p);
      return `${g.note ? `<p class="gnote">${esc(g.note)}</p>` : ""}
        <div class="tools"><button type="button" class="btn solid" id="copy">Copy these settings</button><span class="src" style="margin:0" id="ctx">${esc(pname(p))} · ${esc(goal(gl).name)} · checked ${esc(S.verified)} · values in <b style="color:var(--acc)">orange</b> differ from the default</span></div>
        ${cats}
        ${missing.length ? `<p class="empty" style="margin-top:24px">Not verified yet for this game: ${missing.map(esc).join(", ")}.</p>` : ""}
        ${others.length ? `<nav class="others" aria-label="Other consoles">${others.map(o => `<a href="${href(g.id, o)}">${esc(g.short)} on ${esc(pname(o))}</a>`).join("")}</nav>` : ""}
        <div class="srcs"><h2>Sources</h2><ol>${used.map(u => `<li id="src-${u}"><a href="${esc(SRC[u][1])}" rel="noopener">${esc(SRC[u][0])}</a></li>`).join("")}</ol></div>`;
    }

    function overview(g) {
      const ids = [...new Set(g.on.flatMap(p => g.perf[p][2]))];
      const nums = Object.fromEntries(ids.map((u, i) => [u, i + 1]));
      const missing = S.platforms.filter(p => !g.on.includes(p.id)).map(p => p.name);
      return {
        head: `<p class="crumbs"><a href="${href()}">Games</a> / ${esc(g.short)}</p>
          <h1>${esc(g.name)}: best settings on every console</h1>
          <p style="max-width:40em;font-size:17px;margin:0">How ${esc(g.short)} runs on each console, then the exact graphics, aiming, vehicle, camera and audio settings for yours.${missing.length ? ` Not available on ${esc(missing.join(", "))}.` : ""}</p>`,
        body: `${g.note ? `<p class="gnote">${esc(g.note)}</p>` : ""}
          <div class="cards">${g.on.map(p => {
            const perf = g.perf[p];
            return `<article class="card"><h2>${esc(pname(p))}</h2><div class="big">${esc(perf[0])}</div><p>${esc(perf[1])}${refs(perf[2], nums)}</p><a class="cta" href="${href(g.id, p)}">${rowsFor(g, p).length} settings for ${esc(pname(p))}</a></article>`;
          }).join("")}</div>
          <div class="srcs"><h2>Sources</h2><ol>${ids.map(u => `<li id="src-${u}"><a href="${esc(SRC[u][1])}" rel="noopener">${esc(SRC[u][0])}</a></li>`).join("")}</ol></div>`
      };
    }

    function copyText(g, p, gl) {
      const rows = rowsFor(g, p);
      return [`${g.name}: ${pname(p)}, ${goal(gl).name} (Dialed In, checked ${S.verified})`, ""]
        .concat(S.cats.flatMap((c, ci) => { const rs = rows.filter(r => r.c === ci); return rs.length ? [c.toUpperCase(), ...rs.map(r => `- ${r.n}: ${val(r, gl)}`), ""] : []; }))
        .join("\n");
    }

    return { esc, pname, goal, game, rowsFor, href, goalHash, feature, grid, platButtons, platLinks, goalButtons, gameHead, gameBody, overview, copyText };
  }

  if (typeof module !== "undefined") { module.exports = make; return; }

  /* ---------- browser ---------- */
  const PAGE = window.PAGE || { type: "home" };
  const R = make(window.SITE, window.GAMES, window.TOP, window.SOURCES, PAGE.ext);
  const $ = id => document.getElementById(id);
  let st = { plat: "ps5", goal: "fps" };
  try { Object.assign(st, JSON.parse(localStorage.getItem("dialedin") || "{}")); } catch (e) {}
  if (PAGE.plat) st.plat = PAGE.plat;
  const fromHash = Object.entries(R.goalHash).find(([, h]) => h === location.hash.slice(1));
  if (fromHash) st.goal = fromHash[0];
  const save = () => { try { localStorage.setItem("dialedin", JSON.stringify(st)); } catch (e) {} };

  // old links like #gta-6 from the first version
  if (PAGE.type === "home") {
    const old = { "gta-6": "gta-6", "mw4": "modern-warfare-4", "fortnite": "fortnite" }[location.hash.slice(1)];
    if (old) { location.replace(R.href(old)); return; }
  }

  function toast(msg) { const t = $("toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("on"), 1800); }

  function paint() {
    if ($("goals")) { $("goals").innerHTML = R.goalButtons(st.goal); $("goalnote").textContent = R.goal(st.goal).blurb; }
    if (PAGE.type === "home") {
      $("plats").innerHTML = R.platButtons(st.plat);
      $("feature").innerHTML = R.feature(st.plat, st.goal);
      $("listh").textContent = `Top 20 on ${R.pname(st.plat)}`;
      $("listsrc").textContent = window.TOP[(st.plat === "ps5" || st.plat === "ps5pro") ? "ps" : st.plat].note;
      $("grid").innerHTML = R.grid(st.plat, $("q").value);
    }
    if (PAGE.type === "game") {
      const g = R.game(PAGE.game);
      $("gbody").innerHTML = R.gameBody(g, PAGE.plat, st.goal);
      $("copy").onclick = () => navigator.clipboard.writeText(R.copyText(g, PAGE.plat, st.goal)).then(() => toast("Copied"), () => toast("Couldn't copy here"));
    }
  }

  const plats = $("plats");
  if (plats && PAGE.type === "home") plats.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; st.plat = b.dataset.p; save(); paint(); });
  if ($("goals")) $("goals").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    st.goal = b.dataset.g; save(); paint();
    if (PAGE.type === "game") history.replaceState(null, "", "#" + R.goalHash[st.goal]);
  });
  if ($("q")) $("q").addEventListener("input", () => { $("grid").innerHTML = R.grid(st.plat, $("q").value); });
  save();
  paint();
})();
