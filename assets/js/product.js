/* Vastra Villa — product detail page */
document.addEventListener("DOMContentLoaded", () => {
  const { P, IMG, $, $$, inr, byId, catBy, off, photo, avail, bag, wish, card, toast, whenVV3D, I } = VV;
  const p = byId(new URLSearchParams(location.search).get("id")) || P[0];
  const c = catBy(p.cat), a = avail(p), sale = p.mrp > p.price;
  document.title = `${p.name} — ${p.category} Saree — Vastra Villa`;
  $("#crumbs").innerHTML = `<a href="index.html">Home</a> / <a href="shop.html">Shop</a> / <a href="shop.html?cat=${p.cat}">${c.short}</a> / ${p.name}`;

  const views = [
    { label: "Draped", html: `<img src="${photo(p, 1300)}" alt="${p.name} draped on a model" style="object-position:${p.focus.split(" ")[0]} 20%">` },
    { label: "Full saree", html: SareeArt.svg(p, "full") },
    { label: "Pallu close-up", html: `<img src="${photo(p, 1600)}" alt="${p.name} pallu close-up" style="object-position:${p.focus};transform:scale(1.9);transform-origin:${p.focus}">`, fixed: true },
    { label: "Border detail", html: SareeArt.svg(p, "border") },
    { label: "Fabric texture", html: `<img src="${IMG(window.VV_TEX[p.tex], 1200)}" alt="${p.fabric} texture close-up">` }
  ];
  const zari = { "Pure Zari": "Pure zari — silver thread electroplated in gold", "Tested Zari": "Tested zari — copper core, silver & gold plated", "Silver Zari": "Silver zari", "No Zari": "No zari — thread-work only" }[p.zari];
  const eta = (d) => { const x = new Date(); x.setDate(x.getDate() + d); return x.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }); };

  $("#pdp").innerHTML = `
    <div class="gal">
      <div class="thumbs">${views.map((v, i) => `<button class="th ${i ? "" : "on"}" data-v="${i}" aria-label="${v.label}">${v.html.replace(/transform:[^;"]+;?/, "")}</button>`).join("")}
        <button class="th t3d" data-v="3d" aria-label="View in 3D">3D</button></div>
      <div class="stage" id="stage">
        ${views.map((v, i) => `<div class="v ${i ? "" : "on"} ${v.fixed ? "fixed" : ""}">${v.html}</div>`).join("")}
        <span class="vlabel" id="vlabel">${views[0].label}</span><span class="zhint">Hover to zoom</span>
        <div class="v3d" id="v3d"><span class="hint">Drag to rotate · scroll to zoom</span></div>
      </div>
    </div>
    <div class="pi">
      <a class="cat-n" href="shop.html?cat=${p.cat}">${p.category} · ${p.origin}</a>
      <h1>${p.name}</h1>
      <div class="price">${inr(p.price)}${sale ? `<s>${inr(p.mrp)}</s><span class="off">${off(p)}% OFF</span>` : ""}</div>
      <p class="tax">MRP inclusive of all taxes</p>
      <p class="avail ${a.cls}">${a.txt}</p>
      <div class="spec-grid"><div><span>Fabric</span><b>${p.fabric}</b></div><div><span>Weave</span><b>${p.technique}</b></div><div><span>Zari</span><b>${p.zari}</b></div></div>
      <div class="buy">
        <div class="qty"><button id="qm" aria-label="Decrease quantity">−</button><input id="qty" value="1" readonly aria-label="Quantity"><button id="qp" aria-label="Increase quantity">+</button></div>
        <button class="btn btn-line" id="addBag" ${p.stock < 1 ? "disabled" : ""}>${p.stock < 1 ? "Sold out" : "Add to bag"}</button>
        <button class="wish-btn ${wish.has(p.id) ? "on" : ""}" data-wish="${p.id}" aria-label="Save to wishlist">${I.heart}</button>
      </div>
      <button class="btn btn-wine btn-block" id="buyNow" ${p.stock < 1 ? "disabled" : ""}>Buy it now</button>
      <form class="pin" id="pin"><input id="pinIn" inputmode="numeric" maxlength="6" placeholder="Enter PIN code for delivery estimate" aria-label="PIN code"><button>Check</button></form>
      <p class="pin-msg" id="pinMsg">Free shipping above ${inr(VV.FREE_SHIP)} · Cash on Delivery available</p>
      <p class="desc">${p.blurb} This ${p.color.toLowerCase()} ${p.category.toLowerCase()} saree is finished with ${p.zari === "No Zari" ? "a woven thread border" : p.zari.toLowerCase() + " work"} and comes with an unstitched blouse piece.</p>
      <details class="acc" open><summary>Fabric & weaving</summary><div class="body"><table class="kv">
        <tr><td>Saree type</td><td>${p.category}</td></tr><tr><td>Fabric</td><td>${p.fabric}</td></tr><tr><td>Weaving technique</td><td>${p.technique}</td></tr>
        <tr><td>Zari</td><td>${zari}</td></tr><tr><td>Origin</td><td>${p.origin}</td></tr><tr><td>Colour</td><td>${p.color}</td></tr>
        <tr><td>Occasion</td><td>${p.occasion}</td></tr><tr><td>Length</td><td>5.5 m saree + 0.8 m blouse</td></tr><tr><td>Piece code</td><td class="mono">${p.code}</td></tr></table></div></details>
      <details class="acc"><summary>Blouse piece</summary><div class="body">Includes an unstitched 0.8 m blouse piece in a matching or contrast weave, attached to the saree. Our in-house tailoring partner can stitch it to your measurements — ask us on WhatsApp after placing your order.</div></details>
      <details class="acc"><summary>Care instructions</summary><div class="body">${/Cotton|Linen/.test(p.fabric) ? "Gentle hand-wash in cold water with mild detergent on first wash; dry in shade. Iron on medium heat." : "Dry clean only. Store folded in a muslin cloth, away from direct sunlight and moisture. Refold every few months to protect the zari, and avoid spraying perfume directly on the silk."}</div></details>
      <details class="acc"><summary>Delivery & returns</summary><div class="body">Ships within 48 hours from our store. Metro cities: 2–4 working days; rest of India: 4–7 working days. Every saree is checked and barcode-sealed before dispatch. Easy 7-day exchange for unused sarees with the tag intact.</div></details>
      <div class="assure">
        <div><svg viewBox="0 0 24 24"><path d="M12 3l7 3v6c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6z"/><path d="m9 12 2 2 4-4"/></svg>Authenticity assured</div>
        <div><svg viewBox="0 0 24 24"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/></svg>Pan-India delivery</div>
        <div><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/></svg>7-day exchange</div>
      </div>
    </div>`;

  /* gallery */
  const stage = $("#stage"), vs = $$(".v", stage);
  let has3d = false;
  $$(".th").forEach((t) => t.addEventListener("click", () => {
    $$(".th").forEach((x) => x.classList.toggle("on", x === t));
    if (t.dataset.v === "3d") {
      $("#v3d").classList.add("on"); $("#vlabel").textContent = "3D view";
      if (!has3d) { has3d = true; whenVV3D((v) => v.initViewer($("#v3d"), p)); }
      return;
    }
    $("#v3d").classList.remove("on");
    const i = Number(t.dataset.v);
    vs.forEach((v, k) => v.classList.toggle("on", k === i));
    $("#vlabel").textContent = views[i].label;
  }));
  // hover zoom (follows cursor); disabled for the 3D and pre-cropped views
  stage.addEventListener("mousemove", (e) => {
    const v = $(".v.on", stage); if (!v || v.classList.contains("fixed") || $("#v3d").classList.contains("on")) return;
    const r = stage.getBoundingClientRect(), el = v.firstElementChild;
    el.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    stage.classList.add("zoom");
  });
  stage.addEventListener("mouseleave", () => stage.classList.remove("zoom"));

  /* buy */
  const q = $("#qty"), max = Math.max(1, p.stock);
  $("#qm").onclick = () => (q.value = Math.max(1, Number(q.value) - 1));
  $("#qp").onclick = () => { if (Number(q.value) >= max) toast(`Only ${p.stock} piece${p.stock > 1 ? "s" : ""} of this saree available.`); q.value = Math.min(max, Number(q.value) + 1); };
  $("#addBag").onclick = () => { if (bag.add(p.id, Number(q.value), true)) VV.openBag(); };
  $("#buyNow").onclick = () => { if (bag.qtyOf(p.id) || bag.add(p.id, Number(q.value), true)) location.href = "checkout.html"; };
  $("#pin").onsubmit = (e) => {
    e.preventDefault();
    const v = $("#pinIn").value.trim(), m = $("#pinMsg");
    if (!/^[1-9]\d{5}$/.test(v)) { m.innerHTML = `<span style="color:var(--alert)">Please enter a valid 6-digit PIN code.</span>`; return; }
    const metro = /^(11|40|50|56|60|70)/.test(v);
    m.innerHTML = `Delivery to <b>${v}</b> by <b>${eta(metro ? 3 : 6)}</b>${p.price >= VV.FREE_SHIP ? " · Free shipping" : ""} · COD available`;
  };

  /* related */
  const rel = [...P.filter((x) => x.id !== p.id && x.cat === p.cat), ...P.filter((x) => x.id !== p.id && x.cat !== p.cat && x.occasion === p.occasion)].slice(0, 4);
  $("#related").innerHTML = rel.map((x, i) => card(x).replace('class="pc', `style="--d:${i * .08}s" class="rv pc`)).join("");
  $("#moreLink").href = `shop.html?cat=${p.cat}`;

  /* recently viewed */
  const rv = JSON.parse(localStorage.getItem("vv2_recent") || "[]").filter((x) => x !== p.id);
  localStorage.setItem("vv2_recent", JSON.stringify([p.id, ...rv].slice(0, 8)));
});
