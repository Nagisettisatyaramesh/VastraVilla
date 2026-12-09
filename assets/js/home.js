/* Vastra Villa — homepage choreography */
document.addEventListener("DOMContentLoaded", () => {
  const { P, CATS, IMG, $, $$, card, reveal, whenVV3D, I } = VV;
  const H = window.VV_HERITAGE;
  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  const onScroll = (fn) => { let raf; const h = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fn); }; addEventListener("scroll", h, { passive: true }); addEventListener("resize", h); fn(); };

  /* ---- A. hero ---- */
  $("#heroImg").src = IMG(CATS[0].photo, 1100);
  whenVV3D((v) => v.initHero($("#heroGl")));
  if (hasGsap) {
    gsap.to("#heroImg", { yPercent: 12, ease: "none", scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to("#heroFrame", { scale: .92, ease: "none", scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to("#heroCopy", { y: -80, opacity: 0, ease: "none", scrollTrigger: { trigger: "#hero", start: "30% top", end: "bottom top", scrub: true } });
  }

  /* ---- intro: words light up as you scroll ---- */
  const it = $("#introText");
  it.innerHTML = it.innerHTML.replace(/(<em>)|(<\/em>)|([^\s<]+)/g, (m, a, b, w) => (a || b ? m : `<span class="word">${w}</span>`));
  const words = $$(".word", it);
  onScroll(() => {
    const r = it.getBoundingClientRect(), vh = innerHeight;
    const p = Math.min(1, Math.max(0, (vh * .85 - r.top) / (r.height + vh * .35)));
    const n = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle("lit", i < n));
  });

  /* ---- B. categories ---- */
  $("#cats").innerHTML = CATS.map((c, i) => {
    const n = P.filter((p) => p.cat === c.slug).length;
    return `<a class="cat rv" style="--d:${(i % 4) * .08}s" href="shop.html?cat=${c.slug}">
      <div class="im"><img src="${IMG(c.photo, 700)}" alt="${c.name} saree" loading="lazy"><span class="hov">Explore ${c.short}</span></div>
      <div class="cap"><h3>${c.name}</h3><small>${n} styles</small></div></a>`;
  }).join("");

  /* ---- C. new arrivals ---- */
  $("#newGrid").innerHTML = P.filter((p) => p.tags.includes("new")).slice(0, 8).map((p, i) => card(p).replace('class="pc', `style="--d:${(i % 4) * .08}s" class="rv pc`)).join("");

  /* ---- D. heritage: layered parallax imagery ---- */
  const her = [
    { id: H.loom, cap: "The pit loom · Kanchipuram", s: "left:6%;top:6%;width:22vw;height:30vw", sp: -30 },
    { id: H.threads, cap: "Zari thread · real silver, gold-plated", s: "right:7%;top:12%;width:17vw;height:22vw", sp: -55 },
    { id: H.hands, cap: "Ikat · resist-dyed by hand", s: "left:14%;top:52%;width:18vw;height:24vw", sp: -70 },
    { id: H.zari, cap: "Kadhwa brocade · Varanasi", s: "right:15%;top:50%;width:24vw;height:17vw", sp: -40 },
    { id: H.weaver, cap: "Twenty days on the loom", s: "left:40%;top:80%;width:15vw;height:20vw", sp: -85 },
    { id: H.workshop, cap: "A weaver's home workshop", s: "right:4%;top:80%;width:16vw;height:12vw", sp: -60 }
  ];
  $("#herImgs").innerHTML = her.map((h) => `<figure class="her-img" style="${h.s}" data-sp="${h.sp}"><div class="clip mask"><img src="${IMG(h.id, 700)}" alt="${h.cap}" loading="lazy"></div><figcaption>${h.cap}</figcaption></figure>`).join("");
  if (hasGsap && innerWidth > 980) {
    $$(".her-img").forEach((el) => gsap.to(el, { yPercent: Number(el.dataset.sp) * 2.2, ease: "none", scrollTrigger: { trigger: "#herStage", start: "top bottom", end: "bottom top", scrub: true } }));
  }

  /* ---- E. occasions ---- */
  const O = window.VV_OCCASIONS;
  $("#occList").innerHTML = O.map((o, i) => `<li class="${i ? "" : "on"}" data-i="${i}"><a href="shop.html?occasion=${o.name}"><span class="n">0${i + 1}</span><span><h3>${o.label || o.name}</h3><small>${o.line}</small></span>${I.arrow}</a></li>`).join("");
  $("#occView").innerHTML = O.map((o, i) => `<div class="slide ${i ? "" : "on"}"><img src="${IMG(o.photo, 1000)}" alt="${o.name} saree" loading="lazy"></div>`).join("") + `<span class="cap" id="occCap">01 / 0${O.length}</span>`;
  let occ = 0, occTimer;
  const setOcc = (i) => {
    if (i === occ) return;
    const sl = $$("#occView .slide");
    sl.forEach((s) => s.classList.remove("was"));
    sl[occ].classList.add("was"); sl[occ].classList.remove("on");
    sl[i].classList.add("on");
    $$("#occList li").forEach((li, k) => li.classList.toggle("on", k === i));
    $("#occCap").textContent = `0${i + 1} / 0${O.length}`;
    occ = i;
  };
  $$("#occList li").forEach((li) => li.addEventListener("mouseenter", () => { clearInterval(occTimer); setOcc(Number(li.dataset.i)); }));
  if (!matchMedia("(hover: hover)").matches) occTimer = setInterval(() => setOcc((occ + 1) % O.length), 3800);

  /* ---- F. signature collection: full-height campaign images that wipe between chapters ---- */
  const sig = [P[0], P[3], P[1]];
  const ch = [
    ["I · The Silk", "Mulberry silk, <em>twice twisted</em>", "Three-ply silk yarn gives a Kanchipuram its weight and lustre — a saree that holds its shape for decades."],
    ["II · The Zari", "Gold you can <em>feel</em>", "Our heirloom pieces use pure zari: fine silver thread, electroplated in gold and wound around silk by hand."],
    ["III · The Drape", "Made to be <em>handed down</em>", "Contrast korvai borders, temple motifs and a pallu that tells the story of the weaver's village."]
  ];
  $("#sigStage").innerHTML = sig.map((p, i) => `<figure class="st ${i ? "" : "on"}"><img src="${VV.photo(p, 1400)}" alt="${p.name}" loading="lazy" style="object-position:${p.focus.split(" ")[0]} 18%"><figcaption><span class="st-no">0${i + 1}</span><span class="st-name">${p.name}</span></figcaption></figure>`).join("") + '<i class="st-frame" aria-hidden="true"></i>';
  // side image: a close-up of the same saree's zari, so the two images tell one story
  $("#sigImgs").innerHTML = sig.map((p, i) => `<div class="s ${i ? "" : "on"}"><img class="crop" src="${VV.photo(p, 900)}" alt="${p.name} zari detail" loading="lazy" style="object-position:${p.focus};transform-origin:${p.focus}"></div>`).join("") + '<span class="sig-cap">Zari detail</span>';
  $("#sigCh").innerHTML = ch.map((c, i) => `<div class="sig-ch ${i ? "" : "on"}"><span class="no">${c[0]}</span><h3>${c[1]}</h3><p>${c[2]}</p><a class="link" href="product.html?id=${sig[i].id}" style="color:var(--gold-light)">Discover ${sig[i].name} ${I.arrow}</a></div>`).join("");
  let chIdx = 0;
  const swap = (sel, i) => {
    const els = $$(sel);
    els.forEach((s) => s.classList.remove("was"));
    els[chIdx].classList.add("was"); els[chIdx].classList.remove("on"); els[i].classList.add("on");
  };
  const setChapter = (i) => {
    if (i === chIdx) return;
    swap("#sigStage .st", i); swap("#sigImgs .s", i);
    $$("#sigCh .sig-ch").forEach((c, k) => c.classList.toggle("on", k === i));
    chIdx = i;
  };
  const track = $("#sigTrack");
  onScroll(() => {
    if (innerWidth <= 980) return;
    const r = track.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    $("#sigStage").style.setProperty("--sp", p.toFixed(3)); // drives a slow push-in across the section
    $$("#sigProg i").forEach((b, k) => b.style.setProperty("--p", Math.min(1, Math.max(0, p * 3 - k))));
    setChapter(Math.min(2, Math.floor(p * 3)));
  });
  // phones: no pinned scroll, so the stage changes on its own
  if (innerWidth <= 980 && !matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => { if (!document.hidden) setChapter((chIdx + 1) % 3); }, 4500);

  /* ---- G. best sellers rail ---- */
  const rail = $("#rail");
  rail.innerHTML = P.filter((p) => p.tags.includes("best")).map((p, i) => card(p, `<span class="no">${String(i + 1).padStart(2, "0")}</span>`)).join("");
  const step = () => rail.querySelector(".pc").offsetWidth + 24;
  $("#railNext").onclick = () => rail.scrollBy({ left: step(), behavior: "smooth" });
  $("#railPrev").onclick = () => rail.scrollBy({ left: -step(), behavior: "smooth" });
  const bar = $("#railBar");
  const upd = () => { const max = rail.scrollWidth - rail.clientWidth; const w = rail.clientWidth / rail.scrollWidth; bar.style.width = w * 100 + "%"; bar.style.left = (max ? rail.scrollLeft / max : 0) * (1 - w) * 100 + "%"; };
  rail.addEventListener("scroll", upd, { passive: true }); addEventListener("resize", upd); upd();
  let down = false, sx = 0, sl = 0, moved = 0;
  rail.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; sx = e.clientX; sl = rail.scrollLeft; moved = 0; });
  addEventListener("pointermove", (e) => { if (!down) return; moved = Math.abs(e.clientX - sx); if (moved > 4) rail.classList.add("drag"); rail.scrollLeft = sl - (e.clientX - sx); });
  addEventListener("pointerup", () => { down = false; rail.classList.remove("drag"); });
  rail.addEventListener("click", (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);

  /* ---- H. craftsmanship ---- */
  const crafts = [
    { t: "Korvai", place: "Kanchipuram, Tamil Nadu", img: H.oldLoom, d: "Body and border are woven separately by two shuttles and interlocked by hand along the length of the saree — a joint so strong the border never comes away.", f: [["3", "weavers per loom"], ["15–20", "days per saree"], ["Pure", "zari"]] },
    { t: "Kadhwa", place: "Varanasi, Uttar Pradesh", img: H.zari, d: "Each brocade motif is woven individually with its own thread, never floated across the back — the slowest and most precious Banarasi technique.", f: [["2", "weavers"], ["up to 6", "weeks"], ["Real", "silver zari"]] },
    { t: "Ikat", place: "Pochampally, Telangana", img: H.hands, d: "Bundles of yarn are tied and dyed before weaving. As the threads meet on the loom, the blurred geometric pattern appears as if by magic.", f: [["40+", "steps"], ["Double", "ikat"], ["GI", "tagged"]] },
    { t: "Jamdani", place: "Bengal & Uppada", img: H.weaver, d: "Motifs are inserted by hand, thread by thread, on a fine ground — a discontinuous weft technique recognised by UNESCO.", f: [["Hand", "inserted motifs"], ["100s", "of hours"], ["UNESCO", "heritage"]] },
    { t: "Tapestry", place: "Paithan & Yeola, Maharashtra", img: H.threads, d: "The Paithani pallu is woven in an interlocking tapestry weave, so the peacocks and lotus vines look identical on both faces.", f: [["Reversible", "pallu"], ["18–24", "months"], ["Pure", "zari"]] }
  ];
  $("#craft").innerHTML = crafts.map((c, i) => `<div class="cr ${i ? "" : "on"}" tabindex="0" role="button" aria-expanded="${!i}">
    <img src="${IMG(c.img, 1100)}" alt="${c.t} weaving" loading="lazy">
    <div class="vt">${c.t}<small>${c.place.split(",")[0]}</small></div>
    <div class="tx"><span class="eyebrow">${c.place}</span><h3>${c.t}</h3><p>${c.d}</p><div class="facts">${c.f.map(([a, b]) => `<span><b>${a}</b>${b}</span>`).join("")}</div></div></div>`).join("");
  const crs = $$(".cr");
  const act = (el) => crs.forEach((c) => { c.classList.toggle("on", c === el); c.setAttribute("aria-expanded", c === el); });
  crs.forEach((c) => { c.addEventListener("click", () => act(c)); c.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); act(c); } }); if (matchMedia("(hover: hover)").matches && innerWidth > 980) c.addEventListener("mouseenter", () => act(c)); });

  /* ---- I. lookbook ---- */
  $("#look").innerHTML = window.VV_LOOKBOOK.map((id, i) => `<a href="shop.html" class="rv" style="--d:${(i % 4) * .07}s" data-l="Shop the look"><img src="${IMG(id, 600)}" alt="Vastra Villa lookbook ${i + 1}" loading="lazy"></a>`).join("");

  /* ---- exhibitions ---- */
  $("#exList").innerHTML = window.VV_EXHIBITIONS.map((x) => `<div><em>${x.dates}</em><b>${x.city}</b><span>${x.venue}</span></div>`).join("");

  // reveals start once the loader has lifted (app.js fires vv:ready)
  document.addEventListener("vv:ready", () => { if (hasGsap) setTimeout(() => ScrollTrigger.refresh(), 300); });
});
