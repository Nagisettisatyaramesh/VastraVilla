/* Vastra Villa — demonstration catalogue.
   Photography: Unsplash (https://unsplash.com/license — free for commercial use).
   These are DEMO images: replace them with Vastra Villa's own product photography before launch.
   Each product: model photo (photo), focal point for close-up crops (focus), stock count, barcode code. */
(function () {
  const U = (id, w = 1000) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;
  window.VV_IMG = U;

  window.VV_CATEGORIES = [
    { slug: "kanchipuram", name: "Kanchipuram Silk", short: "Kanchipuram", region: "Tamil Nadu", photo: "1641699862936-be9f49b1c38d", line: "Temple borders and korvai weaves in pure mulberry silk." },
    { slug: "banarasi", name: "Banarasi", short: "Banarasi", region: "Varanasi", photo: "1705164454907-a04fe248f675", line: "Kadhwa brocades woven with real zari since the Mughal era." },
    { slug: "pochampally", name: "Pochampally", short: "Pochampally", region: "Telangana", photo: "1610189012906-4c0aa9b9781e", line: "Geometric ikat, tie-dyed thread by thread before weaving." },
    { slug: "paithani", name: "Paithani", short: "Paithani", region: "Maharashtra", photo: "1610030469983-98e550d6193c", line: "Peacock pallus woven in the tapestry technique of Yeola." },
    { slug: "organza", name: "Organza", short: "Organza", region: "Surat & Bengaluru", photo: "1609748340041-f5d61e061ebc", line: "Sheer, luminous and light as morning mist." },
    { slug: "tussar", name: "Tussar", short: "Tussar", region: "Bhagalpur", photo: "1769275061721-bb6439d24ebc", line: "Wild silk with a natural golden sheen and soft texture." },
    { slug: "cotton", name: "Cotton", short: "Cotton", region: "Bengal & Andhra", photo: "1678705730064-a7ecbab4b3fb", line: "Breathable handloom cottons for every day of the year." },
    { slug: "designer", name: "Designer Sarees", short: "Designer", region: "Vastra Villa Studio", photo: "1769275061202-cf3ef67d7279", line: "Contemporary drapes, prints and embellishments." }
  ];

  // texture close-ups by colour family (fabric view on product page)
  const TEX = { red: "1518893063132-36e46dbe2428", gold: "1620763050148-af058ab2fff0", ivory: "1606259458027-54d2a728b6ab", pink: "1617055407123-3d7130c1f940", teal: "1676696706907-0e04665b80bd", zari: "1588140686379-1b76a52103dc", brocade: "1717585679395-bbe39b5fb6bc", floral: "1781194519715-a1d72e169b35" };
  window.VV_TEX = TEX;

  const P = [
    // id, name, cat, fabric, technique, zari, occasion, colour, price, mrp, stock, photo, focus, base, accent, motif, tex, tags
    [1, "Aaranya Purple Kanjivaram", "kanchipuram", "Pure Mulberry Silk", "Korvai", "Pure Zari", "Wedding", "Purple", 28500, 31500, 2, "1641699862936-be9f49b1c38d", "50% 70%", "#5B2A6E", "#C3A16B", "mango", "brocade", ["new", "best"]],
    [2, "Neelambari Teal Kanjivaram", "kanchipuram", "Pure Mulberry Silk", "Korvai", "Pure Zari", "Festive", "Teal", 24900, 24900, 3, "1679006831648-7c9ea12e5807", "50% 75%", "#2F7B70", "#C3A16B", "butta", "teal", ["new"]],
    [3, "Ilaneer Peach & Green Silk", "kanchipuram", "Pure Mulberry Silk", "Petni", "Tested Zari", "Traditional", "Peach", 19800, 22400, 4, "1681220430066-75a6620c3a11", "55% 75%", "#E7B89A", "#1F5A44", "butta", "gold", ["best"]],
    [4, "Sandhya Rose Gold Kanjivaram", "kanchipuram", "Pure Mulberry Silk", "Korvai", "Pure Zari", "Wedding", "Pink", 32400, 35900, 1, "1727430228383-aa1fb59db8bf", "50% 80%", "#D98C8C", "#C3A16B", "mango", "pink", ["best"]],
    [5, "Vasudha Navy & Rust Silk", "kanchipuram", "Pure Mulberry Silk", "Petni", "Tested Zari", "Festive", "Navy", 17600, 17600, 5, "1673413349218-ba4de23c2958", "55% 85%", "#232E5C", "#C0562E", "butta", "brocade", []],
    [6, "Rajkumari Red Banarasi", "banarasi", "Katan Silk", "Kadhwa", "Pure Zari", "Wedding", "Red", 26800, 29800, 2, "1705164454907-a04fe248f675", "50% 60%", "#A3121F", "#C3A16B", "floral", "zari", ["new", "best"]],
    [7, "Mehfil Crimson Brocade", "banarasi", "Katan Silk", "Kadhwa", "Pure Zari", "Wedding", "Red", 22500, 24900, 3, "1618901185975-d59f7091bcfe", "50% 65%", "#8E1020", "#C3A16B", "floral", "red", ["best"]],
    [8, "Raat Black & Silver Banarasi", "banarasi", "Georgette", "Rangkat", "Silver Zari", "Party", "Black", 14800, 16900, 4, "1610030469668-8e9f641aaf27", "50% 60%", "#1E1A1A", "#BFC3C8", "floral", "brocade", ["new"]],
    [9, "Shringar Red & Gold Tissue", "banarasi", "Tissue Silk", "Kadhwa", "Pure Zari", "Wedding", "Red", 35600, 38500, 1, "1640290699030-b477f95f13b2", "50% 70%", "#9C1B24", "#D9B65E", "floral", "zari", []],
    [10, "Indigo Ikat Pochampally", "pochampally", "Pure Silk", "Double Ikat", "No Zari", "Festive", "Blue", 12400, 13800, 3, "1610189012906-4c0aa9b9781e", "50% 75%", "#24307A", "#E8B92C", "ikat", "teal", ["new"]],
    [11, "Tarangini Navy Ikat", "pochampally", "Pure Silk", "Single Ikat", "Tested Zari", "Everyday", "Navy", 9800, 9800, 6, "1610189013429-a703f4b245cf", "50% 80%", "#1F2D6B", "#D44A3A", "ikat", "teal", []],
    [12, "Mayura Peacock Paithani", "paithani", "Pure Silk", "Tapestry Weave", "Pure Zari", "Wedding", "Navy", 38900, 42000, 1, "1610030469983-98e550d6193c", "50% 75%", "#22305F", "#C3A16B", "mango", "brocade", ["best"]],
    [13, "Rangoli Paithani Trio Edit", "paithani", "Pure Silk", "Tapestry Weave", "Tested Zari", "Traditional", "Purple", 21500, 23900, 2, "1610189026205-27510cfc52f8", "50% 70%", "#4B2470", "#1F6B4F", "mango", "brocade", ["new"]],
    [14, "Hima Mint Organza", "organza", "Organza", "Hand Embroidered", "No Zari", "Party", "Green", 8900, 10400, 5, "1609748340041-f5d61e061ebc", "50% 70%", "#BFD8C8", "#C3A16B", "floral", "floral", ["new"]],
    [15, "Gulaab Floral Organza", "organza", "Organza", "Printed", "No Zari", "Party", "Pink", 7600, 7600, 0, "1617627143750-d86bc21e42bb", "50% 75%", "#E8A3A8", "#B5485E", "floral", "floral", []],
    [16, "Mitti Earth Tussar", "tussar", "Tussar Silk", "Handloom", "No Zari", "Everyday", "Brown", 8200, 8200, 4, "1769275061721-bb6439d24ebc", "50% 60%", "#7A5236", "#2C1F18", "stripe", "gold", []],
    [17, "Haldi Gold Tussar", "tussar", "Tussar Silk", "Jamdani", "Tested Zari", "Traditional", "Yellow", 11200, 12500, 3, "1624214390234-2849d6a888c0", "50% 70%", "#C9922E", "#5A3420", "butta", "gold", ["new"]],
    [18, "Shubh Ivory & Red Cotton", "cotton", "Handloom Cotton", "Jamdani", "No Zari", "Traditional", "Ivory", 4200, 4800, 6, "1678705730064-a7ecbab4b3fb", "50% 75%", "#F1E8D6", "#A3121F", "stripe", "ivory", ["best"]],
    [19, "Laal Paar Bengal Cotton", "cotton", "Handloom Cotton", "Handloom", "No Zari", "Everyday", "Red", 3600, 3600, 5, "1718104561384-c51083b9ace8", "50% 60%", "#EDE3CF", "#B3141E", "stripe", "ivory", []],
    [20, "Harita Green Cotton Silk", "cotton", "Silk Cotton", "Handloom", "Tested Zari", "Everyday", "Green", 5400, 6200, 4, "1770838447151-05a876cdee3d", "50% 75%", "#1F6B4A", "#E0B23C", "butta", "teal", ["new"]],
    [21, "Indradhanush Bandhani", "designer", "Georgette", "Bandhani", "No Zari", "Festive", "Multi", 6800, 7900, 3, "1769275061202-cf3ef67d7279", "50% 60%", "#E0457B", "#F2B233", "butta", "pink", ["new"]],
    [22, "Nayika Ocean Designer Drape", "designer", "Satin Silk", "Printed", "No Zari", "Party", "Blue", 9600, 11200, 2, "1692992193981-d3d92fabd9cb", "50% 70%", "#2D5FA6", "#E47A3B", "floral", "teal", []],
    [23, "Utsav Ruby Festive Drape", "designer", "Silk Blend", "Hand Embroidered", "Tested Zari", "Festive", "Red", 12800, 14600, 2, "1619516388835-2b60acc4049e", "50% 60%", "#B8162A", "#F0E6D2", "floral", "red", ["best"]],
    [24, "Kalyani Bridal Banarasi", "banarasi", "Katan Silk", "Kadhwa", "Pure Zari", "Wedding", "Red", 42500, 46000, 1, "1600312914724-0c318dd0eb29", "50% 45%", "#8F1622", "#D9B65E", "floral", "zari", ["new"]]
  ];

  const blurb = {
    kanchipuram: "Woven in Kanchipuram from pure mulberry silk, with a contrasting korvai border interlocked by hand so that body and border never part.",
    banarasi: "Woven on traditional pit looms in Varanasi, its brocade motifs are worked in kadhwa — each motif woven separately for a crisp, raised finish.",
    pochampally: "Every thread is resist-dyed before it reaches the loom, so the geometric ikat pattern emerges as the saree is woven.",
    paithani: "Woven in the tapestry technique, the iconic pallu blooms with peacocks and lotus vines in pure zari.",
    organza: "A sheer, crisp organza with a luminous drape — light enough for long celebrations.",
    tussar: "Wild tussar silk with its natural golden lustre and a beautifully organic texture.",
    cotton: "Handwoven cotton that softens with every wash — breathable, graceful and made for Indian summers.",
    designer: "A contemporary drape from the Vastra Villa studio, finished by hand for modern celebrations."
  };

  window.VV_PRODUCTS = P.map((r) => {
    const [id, name, cat, fabric, technique, zari, occasion, color, price, mrp, stock, photo, focus, base, accent, motif, tex, tags] = r;
    const c = window.VV_CATEGORIES.find((x) => x.slug === cat);
    return {
      id, name, cat, category: c.name, fabric, technique, zari, occasion, color, price, mrp, stock,
      photo, focus, base, accent, motif, tex, tags, origin: c.region,
      code: `VV-${2600 + id}-${cat.slice(0, 3).toUpperCase()}-${String(1000 + id * 37).padStart(6, "0")}`,
      blurb: blurb[cat]
    };
  });

  window.VV_COLORS = { Red: "#A3121F", Pink: "#D98C8C", Purple: "#5B2A6E", Navy: "#22305F", Blue: "#2D5FA6", Teal: "#2F7B70", Green: "#1F6B4A", Yellow: "#C9922E", Peach: "#E7B89A", Brown: "#7A5236", Ivory: "#F1E8D6", Black: "#1E1A1A", Multi: "conic-gradient(#E0457B,#F2B233,#2D5FA6,#1F6B4A,#E0457B)" };

  window.VV_OCCASIONS = [
    { name: "Wedding", photo: "1570212773364-e30cd076539e", line: "Heirloom silks for the most sacred of days." },
    { name: "Festive", photo: "1610189013429-a703f4b245cf", line: "Colour and zari for Diwali, Pongal and Onam." },
    { name: "Party", photo: "1610030469668-8e9f641aaf27", line: "Evening drapes with quiet shimmer." },
    { name: "Everyday", photo: "1770838447151-05a876cdee3d", line: "Handlooms that move with your day." },
    { name: "Traditional", label: "Traditional Celebrations", photo: "1640290699030-b477f95f13b2", line: "Poojas, naming ceremonies and homecomings." }
  ];

  window.VV_HERITAGE = {
    loom: "1707978932202-751b08324daf", hands: "1640292343595-889db1c8262e", threads: "1773847099342-33b0381cbe0d",
    zari: "1588140686379-1b76a52103dc", weaver: "1638310533874-6c124c012e1d", workshop: "1786871204247-60f342ae81a8",
    warp: "1646750421466-a04e689254d4", brocade: "1717585679395-bbe39b5fb6bc", oldLoom: "1714245145426-c8565109aa34"
  };

  window.VV_LOOKBOOK = ["1654764746242-7592b9c6ce2e", "1610276347459-825713e28145", "1681220430066-75a6620c3a11", "1763017707678-2ab848ab2808", "1677691256999-45d69a11b197", "1761125064797-3cb8a6e80a95", "1679006831648-7c9ea12e5807", "1583878448938-0de973eec3b9"];

  window.VV_EXHIBITIONS = [
    { city: "Hyderabad", venue: "Kalinga Cultural Hall, Banjara Hills", dates: "10 – 14 Jan 2027" },
    { city: "Bengaluru", venue: "Chitrakala Parishath, Kumara Krupa Road", dates: "05 – 09 Feb 2027" },
    { city: "Vijayawada", venue: "Siddhartha Auditorium, MG Road", dates: "12 – 15 Mar 2027" }
  ];

  window.VV_STATES = ["Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman & Nicobar Islands", "Chandigarh", "Dadra & Nagar Haveli and Daman & Diu", "Delhi", "Jammu & Kashmir", "Ladakh", "Lakshadweep", "Puducherry"];
})();
