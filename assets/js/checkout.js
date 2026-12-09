/* Vastra Villa — checkout (front-end demo: the order is saved in this browser only.
   Payments (Razorpay/Cashfree), GST invoices and stock deduction are connected in the backend phase.) */
document.addEventListener("DOMContentLoaded", () => {
  const { $, $$, inr, bag, user, orders, photo, I, FREE_SHIP, toast } = VV;
  const root = $("#coRoot");
  const COUPONS = { VILLA10: { pct: 10, cap: 2000, txt: "10% off, up to ₹2,000" }, WELCOME500: { flat: 500, min: 5000, txt: "₹500 off orders above ₹5,000" } };
  let coupon = null;
  const st = { ship: "std", pay: "upi" };

  const fld = (id, label, attrs = "", cls = "", err = "This field is required.") =>
    `<div class="fld ${cls}"><input id="${id}" name="${id}" placeholder=" " ${attrs}><label for="${id}">${label}</label><div class="err">${err}</div></div>`;

  const totals = () => {
    const sub = bag.total();
    let disc = 0;
    if (coupon) { const c = COUPONS[coupon]; disc = c.pct ? Math.min(c.cap, Math.round((sub * c.pct) / 100)) : sub >= c.min ? c.flat : 0; }
    const ship = st.ship === "exp" ? 299 : sub >= FREE_SHIP ? 0 : 149;
    const cod = st.pay === "cod" ? 49 : 0;
    return { sub, disc, ship, cod, total: sub - disc + ship + cod };
  };

  function summary() {
    const t = totals();
    $("#sum").innerHTML = `<h3>Your order</h3>
      ${bag.lines().map(({ p, qty }) => `<div class="line-item"><span class="im"><img src="${photo(p, 200)}" alt=""></span><div><h4>${p.name}</h4><span class="meta">Qty ${qty} · ${p.category}</span></div><div class="pr"><b>${inr(p.price * qty)}</b></div></div>`).join("")}
      <form class="coupon" id="cpn"><input id="cpnIn" placeholder="Coupon code (try VILLA10)" value="${coupon || ""}" aria-label="Coupon code"><button>${coupon ? "Remove" : "Apply"}</button></form>
      <p class="small" style="margin:0 0 12px;color:var(--forest)">${coupon ? `${coupon} applied — ${COUPONS[coupon].txt}` : ""}</p>
      <div class="srow"><span>Subtotal</span><span>${inr(t.sub)}</span></div>
      ${t.disc ? `<div class="srow"><span>Coupon discount</span><span style="color:var(--forest)">− ${inr(t.disc)}</span></div>` : ""}
      <div class="srow"><span>Shipping</span><span>${t.ship ? inr(t.ship) : "Free"}</span></div>
      ${t.cod ? `<div class="srow"><span>Cash on Delivery fee</span><span>${inr(t.cod)}</span></div>` : ""}
      <div class="srow tot"><span>Total</span><span>${inr(t.total)}</span></div>
      <p class="small muted">Prices include GST. A GST invoice is emailed with your order.</p>
      <div class="trust-mini"><span>256-bit secure</span><span>Barcode-sealed</span><span>7-day exchange</span></div>`;
    $("#placeBtn").textContent = `${st.pay === "cod" ? "Place order" : "Pay"} · ${inr(t.total)}`;
    $("#cpn").onsubmit = (e) => {
      e.preventDefault();
      if (coupon) { coupon = null; return summary(); }
      const v = $("#cpnIn").value.trim().toUpperCase();
      if (!COUPONS[v]) return toast("That coupon code isn't valid.");
      if (COUPONS[v].min && bag.total() < COUPONS[v].min) return toast(`This coupon needs a bag total above ${inr(COUPONS[v].min)}.`);
      coupon = v; summary();
    };
  }

  function render() {
    if (!bag.lines().length) {
      root.innerHTML = `<div class="ok"><h1>Your bag is <em>empty</em></h1><p>Add a saree to your bag to check out.</p><div class="btns"><a class="btn btn-wine" href="shop.html">Explore sarees</a></div></div>`;
      return;
    }
    const u = user.get() || {};
    root.innerHTML = `<div class="co">
      <form id="coForm" novalidate>
        <div class="steps"><a href="cart.html">Bag</a><i></i><b>Details & payment</b><i></i><span>Confirmation</span></div>
        <div class="fs"><h3>Contact <small>01</small></h3><div class="fields">
          ${fld("name", "Full name", `autocomplete="name" required value="${u.name && u.name !== "Guest" ? u.name : ""}"`, "full", "Please enter your full name.")}
          <div class="fld tel"><span class="pre">+91</span><input id="phone" placeholder=" " inputmode="numeric" maxlength="10" autocomplete="tel-national" required value="${u.phone || ""}"><label for="phone" style="left:50px">Mobile number</label><div class="err">Enter a valid 10-digit mobile number.</div></div>
          ${fld("email", "Email (for GST invoice)", `type="email" autocomplete="email" value="${u.email || ""}"`, "", "Enter a valid email address.")}
        </div></div>
        <div class="fs"><h3>Delivery address <small>02</small></h3><div class="fields">
          ${fld("line1", "Flat / house no., building, street", 'autocomplete="address-line1" required', "full")}
          ${fld("line2", "Area, locality", 'autocomplete="address-line2"', "")}
          ${fld("landmark", "Landmark (optional)", "", "")}
          ${fld("pin", "PIN code", 'inputmode="numeric" maxlength="6" autocomplete="postal-code" required', "", "Enter a valid 6-digit PIN code.")}
          ${fld("city", "City / town", 'autocomplete="address-level2" required', "")}
          <div class="fld full"><select id="state" required autocomplete="address-level1"><option value="">Select state</option>${window.VV_STATES.map((s) => `<option>${s}</option>`).join("")}</select><label for="state">State / UT</label><div class="err">Please select your state.</div></div>
        </div>
        <label class="chkline"><input type="checkbox" id="gstChk"> I need a GST invoice for my business</label>
        <div class="fields" id="gstRow" style="display:none;margin-top:14px">${fld("gstin", "GSTIN", 'maxlength="15" style="text-transform:uppercase"', "full", "Enter a valid 15-character GSTIN.")}</div></div>
        <div class="fs"><h3>Shipping <small>03</small></h3><div style="display:grid;gap:10px">
          <label class="opt"><input type="radio" name="ship" value="std" checked><span><b>Standard delivery</b><small>3–7 working days · free above ${inr(FREE_SHIP)}</small></span><span class="r" id="stdPrice"></span></label>
          <label class="opt"><input type="radio" name="ship" value="exp"><span><b>Express delivery</b><small>1–3 working days in metro cities</small></span><span class="r">${inr(299)}</span></label>
        </div></div>
        <div class="fs"><h3>Payment <small>04</small></h3><div style="display:grid;gap:10px">
          <label class="opt"><input type="radio" name="pay" value="upi" checked><span><b>UPI</b><small>Google Pay, PhonePe, Paytm, BHIM</small></span></label>
          <label class="opt"><input type="radio" name="pay" value="card"><span><b>Credit / debit card</b><small>Visa, Mastercard, RuPay · EMI on select cards</small></span></label>
          <label class="opt"><input type="radio" name="pay" value="nb"><span><b>Net banking</b><small>All major Indian banks</small></span></label>
          <label class="opt"><input type="radio" name="pay" value="cod"><span><b>Cash on delivery</b><small>Available on orders up to ₹50,000</small></span><span class="r">+ ${inr(49)}</span></label>
        </div><p class="small muted" style="margin-top:14px">Demo checkout — no payment is taken. You will be taken to the secure payment gateway once it is connected.</p></div>
        <button class="btn btn-wine btn-block" id="placeBtn" type="submit"></button>
      </form>
      <aside class="summary" id="sum"></aside></div>`;
    $("#stdPrice").textContent = bag.total() >= FREE_SHIP ? "Free" : inr(149);
    $("#gstChk").onchange = (e) => ($("#gstRow").style.display = e.target.checked ? "" : "none");
    $$("input[name=ship], input[name=pay]").forEach((r) => (r.onchange = () => { st[r.name] = r.value; summary(); }));
    $("#coForm").onsubmit = place;
    ["input", "change"].forEach((ev) => $("#coForm").addEventListener(ev, (e) => e.target.closest(".fld") && e.target.closest(".fld").classList.remove("bad")));
    summary();
  }

  function place(e) {
    e.preventDefault();
    const v = (id) => ($("#" + id) ? $("#" + id).value.trim() : "");
    const rules = {
      name: v("name").length > 1, phone: /^[6-9]\d{9}$/.test(v("phone")), email: !v("email") || /^\S+@\S+\.\S+$/.test(v("email")),
      line1: v("line1").length > 3, pin: /^[1-9]\d{5}$/.test(v("pin")), city: v("city").length > 1, state: !!v("state"),
      gstin: !$("#gstChk").checked || /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(v("gstin").toUpperCase())
    };
    let first = null;
    Object.entries(rules).forEach(([k, ok]) => { const f = $("#" + k).closest(".fld"); f.classList.toggle("bad", !ok); if (!ok && !first) first = f; });
    if (first) { VV.lenis ? VV.lenis.scrollTo(first, { offset: -140 }) : first.scrollIntoView({ block: "center" }); return; }
    const t = totals();
    if (st.pay === "cod" && t.total > 50000) return toast("Cash on Delivery is available up to ₹50,000. Please choose another payment method.");
    const d = new Date(), no = `VV-${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}-${Math.floor(1000 + Math.random() * 9000)}`;
    const addr = { name: v("name"), phone: v("phone"), email: v("email"), line1: v("line1"), line2: [v("line2"), v("landmark")].filter(Boolean).join(", "), city: v("city"), state: v("state"), pin: v("pin"), gstin: v("gstin").toUpperCase() };
    orders.add({ no, date: d.toISOString(), items: bag.lines().map(({ p, qty }) => ({ id: p.id, qty, price: p.price, name: p.name, code: p.code })), ...t, coupon, pay: st.pay, shipMethod: st.ship, addr });
    if (!user.get()) user.set({ name: addr.name, phone: addr.phone, email: addr.email, since: d.toISOString() });
    bag.clear();
    const payTxt = { upi: "UPI", card: "card", nb: "net banking", cod: "cash on delivery" }[st.pay];
    root.innerHTML = `<div class="ok"><div class="seal"><svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></div>
      <span class="eyebrow c">Order confirmed</span><h1>Thank you, <em>${addr.name.split(" ")[0].replace(/</g, "")}</em></h1>
      <p>Your order <b>${no}</b> for ${inr(t.total)} (${payTxt}) has been placed. We will send updates to +91 ${addr.phone}${addr.email ? " and your GST invoice to " + addr.email.replace(/</g, "") : ""}.</p>
      <div class="btns"><a class="btn btn-wine" href="track.html?no=${no}&ph=${addr.phone}">Track your order</a><a class="btn btn-line" href="shop.html">Continue shopping</a></div></div>`;
    window.scrollTo(0, 0);
  }

  render();
  // keep the summary in step if the bag is edited from the drawer during checkout
  document.addEventListener("vv:change", (e) => { if (e.detail !== "bag" || !$("#coForm")) return; bag.lines().length ? summary() : render(); });
});
