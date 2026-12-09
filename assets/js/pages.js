/* Vastra Villa — wishlist, cart, account and order-tracking pages (front-end demo; no backend yet) */
document.addEventListener("DOMContentLoaded", () => {
  const { P, IMG, CATS, $, $$, inr, byId, photo, bag, wish, user, orders, card, toast, reveal, I, FREE_SHIP } = VV;
  const page = document.body.dataset.page;
  const empty = (h, p, href = "shop.html", cta = "Explore sarees") => `<div class="empty" style="grid-column:1/-1;padding:40px 0 120px"><div class="arch-mini"><img src="${IMG(CATS[1].photo, 300)}" alt=""></div><h4>${h}</h4><p>${p}</p><a class="btn btn-wine" href="${href}">${cta}</a></div>`;
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmtDate = (d) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  /* order progress is simulated from the order's age until a real order API exists */
  const STAGES = ["Order placed", "Confirmed", "Packed & barcode-sealed", "Shipped", "Out for delivery", "Delivered"];
  const stageOf = (o) => o.demoStage ?? Math.min(2, 1 + Math.floor((Date.now() - new Date(o.date)) / 864e5));

  /* ---------- wishlist ---------- */
  if (page === "wishlist") {
    const draw = () => {
      const items = wish.ids().map(byId).filter(Boolean);
      $("#wl").innerHTML = items.length ? items.map((p) => card(p)).join("") : empty("Your wishlist is empty", "Tap the heart on any saree to save it here.");
    };
    draw(); document.addEventListener("vv:change", (e) => e.detail === "wish" && draw());
  }

  /* ---------- cart ---------- */
  if (page === "cart") {
    const root = $("#cartRoot");
    const draw = () => {
      const lines = bag.lines();
      if (!lines.length) { root.innerHTML = empty("Your bag is empty", "Begin with a weave that speaks to you."); return; }
      const sub = bag.total(), mrp = bag.mrpTotal(), ship = sub >= FREE_SHIP ? 0 : 149;
      root.innerHTML = `<div class="cart">
        <div>${lines.map(({ p, qty }) => `<div class="line-item">
          <a class="im" href="product.html?id=${p.id}"><img src="${photo(p, 400)}" alt="${p.name}"></a>
          <div><span class="meta">${p.category} · ${p.fabric}</span><h4><a href="product.html?id=${p.id}">${p.name}</a></h4><span class="meta mono">${p.code}</span><br>
            <div class="qty"><button data-qty="${p.id}" data-d="-1" aria-label="Decrease">−</button><input value="${qty}" readonly aria-label="Quantity"><button data-qty="${p.id}" data-d="1" aria-label="Increase">+</button></div>
            <div class="actions"><button class="txt-btn" data-move="${p.id}">Move to wishlist</button><button class="txt-btn" data-rm="${p.id}">Remove</button></div></div>
          <div class="pr"><b>${inr(p.price * qty)}</b>${p.mrp > p.price ? `<s class="muted small">${inr(p.mrp * qty)}</s>` : ""}</div></div>`).join("")}
          <a class="link" href="shop.html" style="margin-top:26px">${I.left} Continue shopping</a></div>
        <aside class="summary"><h3>Order summary</h3>
          <div class="srow"><span>Bag total (MRP)</span><span>${inr(mrp)}</span></div>
          ${mrp > sub ? `<div class="srow"><span>Discount on MRP</span><span style="color:var(--forest)">− ${inr(mrp - sub)}</span></div>` : ""}
          <div class="srow"><span>Shipping</span><span>${ship ? inr(ship) : "Free"}</span></div>
          <div class="srow tot"><span>Total</span><span>${inr(sub + ship)}</span></div>
          <p class="small muted">Inclusive of GST. Apply coupons at checkout.</p>
          <a class="btn btn-wine btn-block" href="checkout.html" style="margin-top:18px">Proceed to checkout</a>
          <div class="trust-mini"><span>Secure payments</span><span>COD available</span><span>7-day exchange</span></div></aside></div>`;
    };
    draw();
    document.addEventListener("vv:change", (e) => e.detail === "bag" && draw());
    root.addEventListener("click", (e) => { const m = e.target.closest("[data-move]"); if (m) { if (!wish.has(m.dataset.move)) wish.toggle(m.dataset.move); bag.remove(m.dataset.move); } });
  }

  /* ---------- account ---------- */
  if (page === "account") {
    const root = $("#acctRoot");
    const q = new URLSearchParams(location.search);
    const drawAuth = (mode = q.get("retailer") ? "register" : "login") => {
      root.innerHTML = `<section class="auth">
        <div class="auth-img"><img src="${IMG(window.VV_LOOKBOOK[0], 1200)}" alt=""><blockquote>“A saree is never just worn. It is remembered.”</blockquote></div>
        <div class="auth-form">
          <div class="tabs"><button data-mode="login" class="${mode === "login" ? "on" : ""}">Sign in</button><button data-mode="register" class="${mode === "register" ? "on" : ""}">Create account</button></div>
          <form id="authForm" novalidate><div class="fields">
            ${mode === "register" ? `<div class="fld"><input id="aName" placeholder=" " required autocomplete="name"><label for="aName">Full name</label><div class="err">Please enter your name.</div></div>` : ""}
            <div class="fld tel"><span class="pre">+91</span><input id="aPh" placeholder=" " inputmode="numeric" maxlength="10" required autocomplete="tel-national"><label for="aPh" style="left:50px">Mobile number</label><div class="err">Enter a valid 10-digit Indian mobile number.</div></div>
            ${mode === "register" ? `<div class="fld"><input id="aEm" type="email" placeholder=" " autocomplete="email"><label for="aEm">Email (optional)</label></div>
            <label class="chkline"><input type="checkbox" id="aRet" ${q.get("retailer") ? "checked" : ""}> I am a retailer / boutique (trade account)</label>
            <div class="fld" id="gstWrap" style="${q.get("retailer") ? "" : "display:none"}"><input id="aGst" placeholder=" " maxlength="15" style="text-transform:uppercase"><label for="aGst">Business name & GSTIN</label></div>` : ""}
          </div>
          <button class="btn btn-wine btn-block" style="margin-top:22px">${mode === "login" ? "Send OTP & sign in" : "Create account"}</button>
          <p class="small muted" style="margin-top:16px">Demo only — no OTP is sent and nothing leaves your browser. Sign-in with OTP is connected in the backend phase.</p></form>
        </div></section>`;
      $$(".tabs button", root).forEach((b) => (b.onclick = () => drawAuth(b.dataset.mode)));
      const ret = $("#aRet"); if (ret) ret.onchange = () => ($("#gstWrap").style.display = ret.checked ? "" : "none");
      $("#authForm").onsubmit = (e) => {
        e.preventDefault();
        const ph = $("#aPh").value.trim(), nm = $("#aName");
        let ok = true;
        $("#aPh").closest(".fld").classList.toggle("bad", !/^[6-9]\d{9}$/.test(ph)); if (!/^[6-9]\d{9}$/.test(ph)) ok = false;
        if (nm) { nm.closest(".fld").classList.toggle("bad", !nm.value.trim()); if (!nm.value.trim()) ok = false; }
        if (!ok) return;
        const prev = user.get() || {};
        user.set({ ...prev, phone: ph, name: nm ? nm.value.trim() : prev.name || "Guest", email: $("#aEm") ? $("#aEm").value.trim() : prev.email || "", retailer: ret ? ret.checked : !!prev.retailer, since: prev.since || new Date().toISOString() });
        toast("Welcome to Vastra Villa"); drawAcct();
      };
    };
    const orderHtml = (o) => `<div class="order"><div class="order-h"><div><b>${o.no}</b><span>Placed ${fmtDate(o.date)} · ${o.items.reduce((s, i) => s + i.qty, 0)} item(s)</span></div><span class="status">${STAGES[stageOf(o)]}</span></div>
      <div class="order-items">${o.items.map((i) => { const p = byId(i.id); return p ? `<a class="im" href="product.html?id=${p.id}"><img src="${photo(p, 200)}" alt="${p.name}"></a>` : ""; }).join("")}</div>
      <div class="order-f"><b>${inr(o.total)}</b><a class="link" href="track.html?no=${o.no}&ph=${o.addr.phone}">Track order ${I.arrow}</a></div></div>`;
    const drawAcct = (tab = location.hash.slice(1) || "overview") => {
      const u = user.get(), os = orders.all().filter((o) => o.addr.phone === u.phone);
      const addrs = [...new Map(os.map((o) => [o.addr.line1 + o.addr.pin, o.addr])).values()];
      const panels = {
        overview: `<h2>Namaste, <em>${esc(u.name.split(" ")[0])}</em></h2>
          <div class="cards3"><div class="stat"><b>${os.length}</b><span>Orders</span></div><div class="stat"><b>${wish.ids().length}</b><span>Wishlist</span></div><div class="stat"><b>${bag.count()}</b><span>In your bag</span></div></div>
          ${u.retailer ? `<div class="addr" style="margin-bottom:30px"><b>Trade account — pending review</b><br>Our wholesale team will call you on +91 ${esc(u.phone)} to verify your GSTIN and set up retailer pricing, credit terms and part-payment options.</div>` : ""}
          <h3 style="font-size:28px;margin-bottom:16px">Recent orders</h3>${os.slice(0, 2).map(orderHtml).join("") || `<p class="muted">No orders yet. <a class="txt-btn" href="shop.html">Start shopping</a></p>`}`,
        orders: `<h2>Order <em>history</em></h2>${os.map(orderHtml).join("") || `<p class="muted">You have not placed any orders yet.</p>`}`,
        addresses: `<h2>Saved <em>addresses</em></h2><div class="cards3" style="grid-template-columns:repeat(auto-fill,minmax(260px,1fr))">${addrs.map((a) => `<div class="addr"><b>${esc(a.name)}</b><br>${esc(a.line1)}<br>${a.line2 ? esc(a.line2) + "<br>" : ""}${esc(a.city)}, ${esc(a.state)} – ${esc(a.pin)}<br>+91 ${esc(a.phone)}</div>`).join("") || `<p class="muted">Addresses you use at checkout are saved here.</p>`}</div>`,
        profile: `<h2>Profile</h2><table class="kv" style="max-width:520px"><tr><td>Name</td><td>${esc(u.name)}</td></tr><tr><td>Mobile</td><td>+91 ${esc(u.phone)}</td></tr><tr><td>Email</td><td>${esc(u.email) || "—"}</td></tr><tr><td>Account type</td><td>${u.retailer ? "Retailer (trade)" : "Customer"}</td></tr><tr><td>Member since</td><td>${fmtDate(u.since)}</td></tr></table>`
      };
      if (!panels[tab]) tab = "overview";
      root.innerHTML = `<section class="ph" style="padding-bottom:40px"><span class="crumbs"><a href="index.html">Home</a> / Account</span><h1>My <em>Account</em></h1></section>
        <div class="wrap acct"><nav class="acct-nav">${[["overview", "Overview"], ["orders", "Order history"], ["addresses", "Addresses"], ["profile", "Profile"]].map(([k, t]) => `<button data-tab="${k}" class="${k === tab ? "on" : ""}">${t}</button>`).join("")}<a href="wishlist.html">Wishlist</a><a href="track.html">Track an order</a><button id="logout">Sign out</button></nav>
        <div class="acct-panel">${panels[tab]}</div></div>`;
      $$("[data-tab]", root).forEach((b) => (b.onclick = () => { history.replaceState(null, "", "#" + b.dataset.tab); drawAcct(b.dataset.tab); }));
      $("#logout").onclick = () => { user.logout(); drawAuth(); toast("You have been signed out"); };
    };
    user.get() ? drawAcct() : drawAuth();
  }

  /* ---------- order tracking ---------- */
  if (page === "track") {
    const q = new URLSearchParams(location.search);
    if (q.get("no")) $("#tNo").value = q.get("no");
    if (q.get("ph")) $("#tPh").value = q.get("ph");
    // a sample order so the tracking page can be demonstrated without placing one
    const demo = { no: "VV-DEMO-1001", date: new Date(Date.now() - 3 * 864e5).toISOString(), demoStage: 3, items: [{ id: 1, qty: 1 }, { id: 6, qty: 1 }], total: 55300, addr: { name: "Demo Customer", phone: "9876543210", city: "Hyderabad", state: "Telangana", pin: "500034" }, ship: "Standard" };
    const show = () => {
      const no = $("#tNo").value.trim(), ph = $("#tPh").value.trim();
      const o = no.toUpperCase() === demo.no ? demo : orders.find(no);
      if (!o || o.addr.phone !== ph) { $("#tl").innerHTML = `<div class="none"><h3>We couldn't find that order</h3><p class="muted">Check the order number and the mobile number used at checkout. Try the demo order <b>${demo.no}</b> with <b>${demo.addr.phone}</b>.</p></div>`; return; }
      const s = stageOf(o), d0 = new Date(o.date);
      const when = (k) => { const d = new Date(d0); d.setDate(d.getDate() + [0, 0, 1, 1, 3, 4][k]); return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }); };
      $("#tl").innerHTML = `<div class="timeline"><div class="tl-head"><div><b>${o.no}</b><span>${o.items.length} saree(s) · ${inr(o.total)} · to ${esc(o.addr.city)} – ${esc(o.addr.pin)}</span></div><div style="text-align:right"><span>Estimated delivery</span><b>${when(5)}</b></div></div>
        <ul class="tl">${STAGES.map((t, k) => `<li class="${k < s ? "done" : k === s ? "now" : ""}"><b>${t}</b><span>${k <= s ? when(k) : "Expected " + when(k)}${k === 3 && k <= s ? " · Courier AWB will appear here once connected" : ""}</span></li>`).join("")}</ul></div>`;
    };
    $("#trackForm").onsubmit = (e) => { e.preventDefault(); show(); };
    if (q.get("no")) show();
  }
});
