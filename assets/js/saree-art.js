/* Vastra Villa — procedural saree artwork.
   Generates an SVG "textile" for each saree (body motifs, draped pallu, zari border).
   Used as product imagery until real photos are uploaded, and as 3D cloth textures.
   To use real photos later, add an `images: [...]` array to a product in data.js. */
(function () {
  let uid = 0;
  const GOLD = "#D4AF5A";

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const t = amt < 0 ? 0 : 255, p = Math.abs(amt);
    r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  function lum(hex) {
    const n = parseInt(hex.slice(1), 16);
    return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  }

  const motif = {
    butta: (c) => `<g fill="${c}"><circle r="3.2"/><circle cy="-6.5" r="1.7"/><circle cy="6.5" r="1.7"/><circle cx="-6.5" r="1.7"/><circle cx="6.5" r="1.7"/></g>`,
    mango: (c) => `<g><path d="M1,-10 C9,-9 10,2 5,8 C1,12 -7,10 -7,3 C-7,-3 -3,-7 1,-10 Z" fill="${c}"/><path d="M1,-10 C-2,-14 -7,-13 -8,-9" fill="none" stroke="${c}" stroke-width="1.4"/><circle cx="0" cy="2" r="2" fill="rgba(0,0,0,.18)"/></g>`,
    floral: (c) => `<g fill="${c}"><ellipse rx="2.6" ry="7"/><ellipse rx="2.6" ry="7" transform="rotate(45)"/><ellipse rx="2.6" ry="7" transform="rotate(90)"/><ellipse rx="2.6" ry="7" transform="rotate(135)"/><circle r="2.6" fill="rgba(0,0,0,.2)"/></g>`,
    ikat: (c) => `<g><path d="M0,-11 L9,0 L0,11 L-9,0 Z" fill="${c}"/><path d="M0,-5 L4,0 L0,5 L-4,0 Z" fill="rgba(0,0,0,.25)"/></g>`
  };

  function pattern(id, kind, base, gold) {
    const soft = lum(base) > 0.6 ? shade(gold, -0.15) : gold;
    if (kind === "checks") {
      return `<pattern id="${id}" width="28" height="28" patternUnits="userSpaceOnUse">
        <path d="M0 14H28M14 0V28" stroke="${soft}" stroke-width="1.3" opacity=".75"/>
        <path d="M0 0H28M0 0V28" stroke="${shade(base, -0.25)}" stroke-width="3" opacity=".5"/>
        <circle cx="14" cy="14" r="2.2" fill="${soft}"/></pattern>`;
    }
    if (kind === "stripe") {
      return `<pattern id="${id}" width="18" height="18" patternUnits="userSpaceOnUse">
        <path d="M4 0V18" stroke="${soft}" stroke-width="1.1" opacity=".8"/>
        <path d="M9 0V18" stroke="${shade(base, -0.2)}" stroke-width="2" opacity=".35"/></pattern>`;
    }
    const m = motif[kind] || motif.butta;
    return `<pattern id="${id}" width="44" height="44" patternUnits="userSpaceOnUse">
      <g transform="translate(11 11)">${m(soft)}</g><g transform="translate(33 33)">${m(soft)}</g></pattern>`;
  }

  /* view: full | pallu | border | motif */
  function svg(p, view) {
    const i = ++uid, base = p.base, acc = p.accent, gold = GOLD;
    const vb = { full: "0 0 400 500", pallu: "0 0 220 275", border: "10 300 160 200", motif: "200 170 128 160" }[view || "full"];
    const accDark = shade(acc, -0.25);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${p.name || "Saree"}">
<defs>
  <linearGradient id="bg${i}" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="${shade(base, 0.12)}"/><stop offset=".55" stop-color="${base}"/><stop offset="1" stop-color="${shade(base, -0.28)}"/>
  </linearGradient>
  ${pattern("pt" + i, p.motif, base, gold)}
  <pattern id="ps${i}" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(-42)">
    <rect width="22" height="22" fill="${acc}"/><rect y="2" width="22" height="3" fill="${gold}" opacity=".9"/>
    <rect y="8" width="22" height="1" fill="${gold}" opacity=".7"/><rect y="13" width="22" height="6" fill="${accDark}"/>
    <rect y="15.5" width="22" height="1" fill="${gold}" opacity=".6"/>
  </pattern>
  <pattern id="tp${i}" width="24" height="26" patternUnits="userSpaceOnUse">
    <path d="M0 26 L12 4 L24 26 Z" fill="${gold}"/><path d="M6 26 L12 15 L18 26 Z" fill="${acc}"/><circle cx="12" cy="3" r="2" fill="${gold}"/>
  </pattern>
  <pattern id="dt${i}" width="12" height="10" patternUnits="userSpaceOnUse"><circle cx="6" cy="5" r="2.2" fill="${gold}"/></pattern>
  <linearGradient id="fd${i}" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".12" stop-color="#fff" stop-opacity=".07"/>
    <stop offset=".24" stop-color="#000" stop-opacity=".16"/><stop offset=".38" stop-color="#fff" stop-opacity=".09"/>
    <stop offset=".52" stop-color="#000" stop-opacity=".14"/><stop offset=".68" stop-color="#fff" stop-opacity=".1"/>
    <stop offset=".84" stop-color="#000" stop-opacity=".15"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/>
  </linearGradient>
  <linearGradient id="sh${i}" x1="0" y1="0" x2="1" y2="1">
    <stop offset=".25" stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#fff" stop-opacity=".22"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/>
  </linearGradient>
</defs>
<rect width="400" height="500" fill="url(#bg${i})"/>
<rect width="400" height="500" fill="url(#pt${i})"/>
<path d="M0 0 H250 L0 250 Z" fill="url(#ps${i})"/>
<path d="M250 0 L0 250" stroke="${gold}" stroke-width="6"/><path d="M262 0 L0 262" stroke="${gold}" stroke-width="1.5"/>
<rect y="392" width="400" height="108" fill="${acc}"/>
<rect y="392" width="400" height="5" fill="${gold}"/><rect y="401" width="400" height="1.5" fill="${gold}"/>
<rect y="408" width="400" height="26" fill="url(#tp${i})"/>
<rect y="436" width="400" height="3" fill="${gold}"/>
<rect y="446" width="400" height="10" fill="url(#dt${i})"/>
<rect y="462" width="400" height="2" fill="${gold}"/><rect y="470" width="400" height="30" fill="${accDark}"/>
<rect y="478" width="400" height="1.5" fill="${gold}" opacity=".7"/>
<rect width="400" height="500" fill="url(#fd${i})"/>
<rect width="400" height="500" fill="url(#sh${i})"/>
</svg>`;
  }

  /* Render to a canvas (for WebGL textures). Resolves with an HTMLCanvasElement. */
  function canvas(p, w = 800, h = 1000) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement("canvas");
        c.width = w; c.height = h;
        c.getContext("2d").drawImage(img, 0, 0, w, h);
        resolve(c);
      };
      img.onerror = reject;
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg(p, "full"));
    });
  }

  window.SareeArt = { svg, canvas, shade };
})();
