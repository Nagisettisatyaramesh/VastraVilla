/* Vastra Villa — Shop All / category / occasion collections with full filtering */
document.addEventListener("DOMContentLoaded", () => {
  const { P, CATS, IMG, $, $$, card, reveal, inr, catBy, closeAll } = VV;
  const url = new URLSearchParams(location.search);
  const uniq = (k) => [...new Set(P.map((p) => p[k]))].sort();
  const PMIN = 0, PMAX = Math.ceil(Math.max(...P.map((p) => p.price)) / 5000) * 5000;

  const st = {
    cat: url.getAll("cat"), occasion: url.getAll("occasion"), fabric: url.getAll("fabric"), technique: url.getAll("technique"),
    zari: url.getAll("zari"), color: url.getAll("color"), stock: url.get("stock") === "1",
    min: Number(url.get("min")) || PMIN, max: Number(url.get("max")) || PMAX,
    q: url.get("q") || "", tag: url.get("tag") || "", sort: url.get("sort") || "feat"
  };

  /* ---- page head ---- */
  const one = st.cat.length === 1 ? catBy(st.cat[0]) : null;
  const occ = st.occasion.length === 1 ? window.VV_OCCASIONS.find((o) => o.name === st.occasion[0]) : null;
  let title = "All <em>Sarees</em>", line = "Every saree in the villa — handpicked, authenticated and ready to ship across India.", img = window.VV_LOOKBOOK[3];
  if (one) { title = one.name.replace(/(\S+)$/, "<em>$1</em>"); line = `${one.region} — ${one.line}`; img = one.photo; }
  else if (occ) { title = `${occ.label || occ.name} <em>Edit</em>`; line = occ.line; img = occ.photo; }
  else if (st.tag === "new") { title = "New <em>Arrivals</em>"; line = "Fresh from the loom — the newest weaves to reach the villa this season."; img = CATS[0].photo; }
  else if (st.tag === "best") { title = "Best <em>Sellers</em>"; line = "The sarees our customers return for, season after season."; }
  else if (st.q) { title = `“${st.q.replace(/</g, "")}”`; line = "Search results"; }
  $("#phTitle").innerHTML = title; $("#phLine").textContent = line; $("#phImg").src = IMG(img, 1800);
  $("#crumbs").innerHTML = `<a href="index.html">Home</a> / <a href="shop.html">Shop</a>${one ? " / " + one.short : occ ? " / " + occ.name : ""}`;
  document.title = `${$("#phTitle").textContent} — Vastra Villa`;
  $("#catStrip").innerHTML = `<a href="shop.html" class="${!st.cat.length ? "on" : ""}">All</a>` + CATS.map((c) => `<a href="shop.html?cat=${c.slug}" class="${one && one.slug === c.slug ? "on" : ""}">${c.short}</a>`).join("");

  /* ---- filter panel ---- */
  const count = (k, v) => P.filter((p) => p[k] === v).length;
  const group = (key, label, opts, open) => `<details class="fg" ${open ? "open" : ""}><summary>${label}</summary><div class="opts">${opts.map(([v, txt]) =>
    `<label class="chk"><input type="checkbox" data-f="${key}" value="${v}" ${st[key].includes(v) ? "checked" : ""}>${txt}<small>${count(key, v)}</small></label>`).join("")}</div></details>`;
  $("#filters").innerHTML = `
    <div class="f-head"><h3>Refine</h3><button class="txt-btn" id="clearAll">Clear all</button></div>
    <details class="fg" open><summary>Price</summary><div class="opts range">
      <div class="dual"><div class="track"><i id="trk"></i></div>
        <input type="range" id="rMin" min="${PMIN}" max="${PMAX}" step="500" value="${st.min}" aria-label="Minimum price">
        <input type="range" id="rMax" min="${PMIN}" max="${PMAX}" step="500" value="${st.max}" aria-label="Maximum price"></div>
      <div class="vals"><span id="vMin"></span><span id="vMax"></span></div></div></details>
    ${group("cat", "Saree Type", CATS.map((c) => [c.slug, c.name]), true)}
    <details class="fg" open><summary>Colour</summary><div class="opts sw">${Object.entries(window.VV_COLORS).filter(([n]) => P.some((p) => p.color === n)).map(([n, c]) =>
      `<button style="background:${c}" data-color="${n}" class="${st.color.includes(n) ? "on" : ""}" title="${n}" aria-label="${n}" aria-pressed="${st.color.includes(n)}"></button>`).join("")}</div></details>
    ${group("fabric", "Fabric", uniq("fabric").map((v) => [v, v]))}
    ${group("occasion", "Occasion", window.VV_OCCASIONS.map((o) => [o.name, o.label || o.name]), !!st.occasion.length)}
    ${group("technique", "Weaving Technique", uniq("technique").map((v) => [v, v]), !!st.technique.length)}
    ${group("zari", "Zari", ["Pure Zari", "Tested Zari", "Silver Zari", "No Zari"].map((v) => [v, v]), !!st.zari.length)}
    <details class="fg" open><summary>Availability</summary><div class="opts"><label class="chk"><input type="checkbox" id="inStock" ${st.stock ? "checked" : ""}>In stock only<small>${P.filter((p) => p.stock > 0).length}</small></label></div></details>
    <button class="btn btn-wine btn-block only-m" data-close style="margin-top:24px">Show results</button>`;

  const rMin = $("#rMin"), rMax = $("#rMax");
  const paintRange = () => {
    const a = Number(rMin.value), b = Number(rMax.value);
    $("#trk").style.left = (a / PMAX) * 100 + "%"; $("#trk").style.width = ((b - a) / PMAX) * 100 + "%";
    $("#vMin").textContent = inr(a); $("#vMax").textContent = inr(b) + (b === PMAX ? "+" : "");
  };
  [rMin, rMax].forEach((r) => r.addEventListener("input", () => {
    if (Number(rMin.value) > Number(rMax.value) - 2000) { r === rMin ? (rMin.value = Number(rMax.value) - 2000) : (rMax.value = Number(rMin.value) + 2000); }
    st.min = Number(rMin.value); st.max = Number(rMax.value); paintRange(); render();
  }));
  paintRange();

  $("#filters").addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset.f) { const k = t.dataset.f; st[k] = t.checked ? [...st[k], t.value] : st[k].filter((x) => x !== t.value); }
    if (t.id === "inStock") st.stock = t.checked;
    render();
  });
  $("#filters").addEventListener("click", (e) => {
    const c = e.target.closest("[data-color]"); if (!c) return;
    const n = c.dataset.color; st.color = st.color.includes(n) ? st.color.filter((x) => x !== n) : [...st.color, n];
    c.classList.toggle("on"); c.setAttribute("aria-pressed", st.color.includes(n)); render();
  });
  $("#clearAll").onclick = () => { location.href = "shop.html"; };
  $("#sort").value = st.sort;
  $("#sort").onchange = (e) => { st.sort = e.target.value; render(); };

  /* ---- chips ---- */
  $("#chips").addEventListener("click", (e) => {
    const c = e.target.closest(".chip"); if (!c) return;
    const { k, v } = c.dataset;
    if (k === "price") { st.min = PMIN; st.max = PMAX; rMin.value = PMIN; rMax.value = PMAX; paintRange(); }
    else if (k === "stock") { st.stock = false; $("#inStock").checked = false; }
    else if (k === "q" || k === "tag") st[k] = "";
    else {
      st[k] = st[k].filter((x) => x !== v);
      const box = $(`[data-f="${k}"][value="${CSS.escape(v)}"]`); if (box) box.checked = false;
      const sw = $(`[data-color="${CSS.escape(v)}"]`); if (k === "color" && sw) sw.classList.remove("on");
    }
    render();
  });

  /* ---- render ---- */
  function syncUrl() {
    const u = new URLSearchParams();
    ["cat", "occasion", "fabric", "technique", "zari", "color"].forEach((k) => st[k].forEach((v) => u.append(k, v)));
    if (st.stock) u.set("stock", 1); if (st.min > PMIN) u.set("min", st.min); if (st.max < PMAX) u.set("max", st.max);
    if (st.q) u.set("q", st.q); if (st.tag) u.set("tag", st.tag); if (st.sort !== "feat") u.set("sort", st.sort);
    history.replaceState(null, "", "shop.html" + (u.toString() ? "?" + u : ""));
  }
  function render() {
    const q = st.q.toLowerCase();
    let list = P.filter((p) =>
      (!st.cat.length || st.cat.includes(p.cat)) && (!st.occasion.length || st.occasion.includes(p.occasion)) &&
      (!st.fabric.length || st.fabric.includes(p.fabric)) && (!st.technique.length || st.technique.includes(p.technique)) &&
      (!st.zari.length || st.zari.includes(p.zari)) && (!st.color.length || st.color.includes(p.color)) &&
      (!st.stock || p.stock > 0) && p.price >= st.min && (st.max >= PMAX || p.price <= st.max) &&
      (!st.tag || p.tags.includes(st.tag)) &&
      (!q || [p.name, p.category, p.fabric, p.technique, p.zari, p.occasion, p.color, p.origin].join(" ").toLowerCase().includes(q)));
    const s = { new: (a, b) => b.tags.includes("new") - a.tags.includes("new") || b.id - a.id, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, disc: (a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp };
    if (s[st.sort]) list = [...list].sort(s[st.sort]);
    list = [...list.filter((p) => p.stock > 0), ...list.filter((p) => p.stock < 1)];

    const chips = [];
    const nameOf = { cat: (v) => (catBy(v) || {}).name || v };
    ["cat", "occasion", "fabric", "technique", "zari", "color"].forEach((k) => st[k].forEach((v) => chips.push([k, v, (nameOf[k] || String)(v)])));
    if (st.min > PMIN || st.max < PMAX) chips.push(["price", "", `${inr(st.min)} – ${inr(st.max)}${st.max >= PMAX ? "+" : ""}`]);
    if (st.stock) chips.push(["stock", "", "In stock"]);
    if (st.q) chips.push(["q", "", `Search: ${st.q}`]);
    if (st.tag) chips.push(["tag", "", st.tag === "new" ? "New arrivals" : "Best sellers"]);
    $("#chips").innerHTML = chips.map(([k, v, t]) => `<button class="chip x" data-k="${k}" data-v="${v}">${t.replace(/</g, "&lt;")}</button>`).join("");
    $("#chips").style.display = chips.length ? "" : "none";

    $("#cnt").textContent = `${list.length} saree${list.length === 1 ? "" : "s"}`;
    $("#grid").innerHTML = list.length ? list.map((p, i) => card(p).replace('class="pc', `style="--d:${(i % 3) * .07}s" class="rv pc`)).join("")
      : `<div class="none"><h3>No sarees match these filters</h3><p class="muted">Try removing a filter, or <a class="txt-btn" href="shop.html">view the full collection</a>.</p></div>`;
    syncUrl();
    if (document.documentElement.classList.contains("loaded")) reveal($("#grid"));
  }
  render();
  document.addEventListener("vv:ready", () => reveal($("#grid")));
});
