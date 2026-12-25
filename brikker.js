// BRIKKENE. Alle er tegnet med kode (SVG) i en rute på 100 x 100.
// Hvert tema har egne figurer, men omrisset skal alltid gjøre det lett å se hvilken brikke det er.
// F = { a: hovedfarge, b: skygge, s: strek, c: pynt, d: pynt 2, h: hud, lys: hvit side? }
const Brikker = (() => {
  const fot = (F, w = 30) => `<path d="M${50 - w} 92 q0 -10 9 -10 H${41 + w} q9 0 9 10z" fill="url(#G)" stroke="${F.s}" stroke-width="3"/><path d="M${54 - w} 88 H${46 + w}" stroke="${F.c}" stroke-width="3"/>`;
  const oyne = (y, F, g = 5) => `<g class="oye"><circle cx="${50 - g}" cy="${y}" r="2.6" fill="#1b1b24"/><circle cx="${50 + g}" cy="${y}" r="2.6" fill="#1b1b24"/><circle cx="${49 - g}" cy="${y - 1}" r=".9" fill="#fff"/><circle cx="${49 + g}" cy="${y - 1}" r=".9" fill="#fff"/></g>`;
  const kropp = (F, w = 24, topp = 54) => `<path d="M${50 - w} 84 C${50 - w} ${topp + 8} ${50 - w * .5} ${topp} 50 ${topp} C${50 + w * .5} ${topp} ${50 + w} ${topp + 8} ${50 + w} 84Z" fill="url(#G)" stroke="${F.s}" stroke-width="3"/>`;
  const hode = (F, y = 42, r = 14) => `<circle cx="50" cy="${y}" r="${r}" fill="${F.h}" stroke="${F.s}" stroke-width="2.5"/>`;
  const p = (d, f, F, w = 3) => `<path d="${d}" fill="${f}" stroke="${F.s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const l = (d, farge, w = 3) => `<path d="${d}" fill="none" stroke="${farge}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const o = (x, y, r, f, F, w = 2.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${F.s}" stroke-width="${w}"/>`;
  const G = "url(#G)";
  const krone = (F, y, w = 15, h = 14) => p(`M${50 - w} ${y} L${50 - w - 2} ${y - h} L${50 - w * .45} ${y - h * .5} L50 ${y - h - 4} L${50 + w * .45} ${y - h * .5} L${50 + w + 2} ${y - h} L${50 + w} ${y}Z`, F.c, F, 2.5);
  const hest = (F, ekstra = "", man = F.b) =>
    p("M29 84 C28 66 43 60 46 48 C40 53 34 58 25 57 C18 56 17 49 21 44 C27 36 31 28 38 22 L38 9 L49 18 C70 20 80 44 76 84Z", G, F) +
    p("M49 18 C70 20 80 44 76 84 L66 84 C70 56 64 34 49 26Z", man, F, 2) +
    `<circle class="oye" cx="39" cy="32" r="3" fill="${F.lys ? "#1b1b24" : "#fff"}"/><circle cx="24" cy="49" r="1.6" fill="${F.s}"/>` + ekstra + fot(F);
  const taarn = (F, midt = "") => p("M27 22 h11 v8 h7 v-8 h10 v8 h7 v-8 h11 v17 l-7 7 v30 l5 8 H29 l5 -8 V46 l-7 -7z", G, F) + l("M34 46 H66", F.b, 3) + midt + fot(F);

  // --- STANDARD ---
  const standard = {
    P: F => p("M42 44 C41 62 34 70 30 83 H70 C66 70 59 62 58 44Z", G, F) + p("M37 45 h26 v5 h-26z", G, F, 2.5) + o(50, 32, 13, G, F, 3) + fot(F, 27),
    R: F => taarn(F),
    N: F => hest(F, l("M30 56 C35 52 38 48 40 44", F.b, 2)),
    B: F => p("M42 56 C41 68 35 74 31 83 H69 C65 74 59 68 58 56Z", G, F) + p("M50 17 C32 32 32 46 41 54 H59 C68 46 68 32 50 17Z", G, F) + l("M53 28 L60 40", F.s, 3) + p("M36 54 h28 v5 h-28z", G, F, 2.5) + o(50, 13, 5, G, F) + fot(F),
    Q: F => p("M38 56 C40 68 33 74 29 83 H71 C67 74 60 68 62 56Z", G, F) + p("M22 28 L34 56 H66 L78 28 L63 42 L60 20 L50 40 L40 20 L37 42Z", G, F) + o(22, 25, 4, F.c, F, 2) + o(40, 17, 4, F.c, F, 2) + o(60, 17, 4, F.c, F, 2) + o(78, 25, 4, F.c, F, 2) + p("M33 55 h34 v5 h-34z", G, F, 2.5) + fot(F, 32),
    K: F => p("M38 58 C40 68 33 74 29 83 H71 C67 74 60 68 62 58Z", G, F) + p("M50 34 C44 22 26 24 27 38 C28 48 36 50 37 57 H63 C64 50 72 48 73 38 C74 24 56 22 50 34Z", G, F) + p("M47 6 h6 v6 h6 v6 h-6 v10 h-6 v-10 h-6 v-6 h6z", F.c, F, 2) + p("M33 56 h34 v5 h-34z", G, F, 2.5) + fot(F, 32)
  };
  // --- GAMMELT TREBRETT: enkle, dreide klosser med årringer ---
  const aar = F => l("M40 62 q3 10 -2 20 M50 60 q2 12 0 22 M60 62 q-2 10 2 20", F.b, 1.6);
  const tre = {
    P: F => p("M50 42 L68 84 H32Z", G, F) + o(50, 38, 12, G, F, 3) + aar(F) + fot(F, 25),
    R: F => p("M30 26 h12 v8 h16 v-8 h12 v58 H30Z", G, F) + l("M30 46 H70 M30 51 H70", F.c, 2) + aar(F) + fot(F, 27),
    N: F => p("M32 84 V60 L42 48 L24 54 L20 42 L38 24 L40 12 L52 22 C68 28 72 50 70 84Z", G, F) + `<circle class="oye" cx="40" cy="34" r="3" fill="${F.s}"/>` + l("M54 28 q10 14 8 30", F.b, 3) + aar(F) + fot(F, 27),
    B: F => p("M38 84 L42 50 H58 L62 84Z", G, F) + p("M50 14 C36 28 36 44 42 50 H58 C64 44 64 28 50 14Z", G, F) + l("M44 40 L58 28", F.s, 3.5) + l("M39 54 H61", F.c, 3) + aar(F) + fot(F, 26),
    Q: F => p("M33 84 L41 46 H59 L67 84Z", G, F) + p("M28 34 C30 48 70 48 72 34 L62 38 L50 30 L38 38Z", G, F) + o(50, 24, 8, G, F, 3) + l("M39 54 H61 M38 59 H62", F.c, 2.5) + aar(F) + fot(F, 29),
    K: F => p("M33 84 L39 44 H61 L67 84Z", G, F) + p("M30 28 H70 L64 46 H36Z", G, F) + p("M46 6 h8 v7 h7 v7 h-7 v8 h-8 v-8 h-7 v-7 h7z", G, F, 2.5) + l("M38 52 H62 M37 57 H63", F.c, 2.5) + aar(F) + fot(F, 29)
  };
  // --- VIKINGTID ---
  const skjold = (x, y, r, F) => o(x, y, r, F.d, F, 2.5) + `<path d="M${x} ${y} V${y - r} A${r} ${r} 0 0 1 ${x + r} ${y}Z M${x} ${y} V${y + r} A${r} ${r} 0 0 1 ${x - r} ${y}Z" fill="${F.c}"/>` + o(x, y, r * .28, "#d8dde2", F, 1.5);
  const hjelm = (F, y = 38) => p(`M34 ${y} C34 ${y - 25} 66 ${y - 25} 66 ${y}Z`, "#aeb8c0", F, 2.5) + p(`M47.5 ${y - 2} h5 v11 h-5z`, "#d8dde2", F, 1.8) + l(`M34 ${y} H66`, F.c, 3.5);
  const viking = {
    P: F => kropp(F, 21, 52) + hode(F, 40, 12) + oyne(42, F, 6) + hjelm(F, 37) + skjold(50, 68, 15, F) + fot(F, 25),
    R: F => p("M31 84 V44 H69 V84Z", G, F) + l("M40 46 V82 M50 46 V82 M60 46 V82", F.b, 2.5) + p("M24 46 V32 L31 24 L38 32 L44 24 L50 32 L56 24 L62 32 L69 24 L76 32 V46Z", G, F) + skjold(37, 58, 8, F) + skjold(63, 58, 8, F) + p("M44 84 V72 q6 -8 12 0 V84Z", F.s, F, 2) + l("M50 24 V8", F.s, 3) + p("M51 7 L68 12 L51 18Z", F.c, F, 2) + fot(F),
    N: F => hest(F, l("M24 41 L36 51 M35 25 L45 48 M23 47 C30 47 36 44 41 40", F.c, 3) + l("M56 30 l8 3 M62 42 l8 1 M65 54 l9 0 M67 66 l8 -1", F.c, 3), F.d),
    B: F => kropp(F, 23, 50) + p("M30 60 C22 30 40 18 50 9 C60 18 78 30 70 60 C60 66 40 66 30 60Z", G, F) + `<ellipse cx="50" cy="43" rx="12" ry="14" fill="${F.h}" stroke="${F.s}" stroke-width="2.5"/>` + oyne(42, F) + l("M45 50 q5 3 10 0", F.s, 2) + l("M50 66 V80 M50 68 l8 6 M50 74 l8 6", F.c, 3) + l("M80 86 V30", "#7a5230", 4) + l("M80 30 c0 -14 -14 -10 -10 -2", F.c, 4) + fot(F),
    Q: F => l("M36 44 C28 56 34 66 30 76 M64 44 C72 56 66 66 70 76", F.s, 11) + kropp(F, 26, 54) + l("M36 44 C28 56 34 66 30 76 M64 44 C72 56 66 66 70 76", "#e8b64c", 7) + p("M33 44 C30 20 70 20 67 44 C60 32 40 32 33 44Z", "#e8b64c", F, 2.5) + hode(F, 41, 13) + p("M36 38 C38 22 62 22 64 38 C56 30 44 30 36 38Z", "#e8b64c", F, 2) + oyne(42, F) + l("M45 48 q5 4 10 0", "#a33", 2) + krone(F, 29, 14, 11) + skjold(50, 71, 10, F) + fot(F, 32),
    K: F => p("M18 84 C18 56 34 50 50 50 C66 50 82 56 82 84Z", F.d, F) + kropp(F, 24, 54) + hode(F, 40, 14) + oyne(40, F, 6) + p("M35 43 C33 76 50 78 50 78 C50 78 67 76 65 43 C60 51 40 51 35 43Z", "#c9672e", F, 2.5) + l("M44 60 q2 8 5 12 M56 60 q-2 8 -5 12", "#8f431b", 2) + l("M44 50 q6 3 12 0", F.s, 2) + hjelm(F, 34) + krone(F, 24, 13, 13) + l("M86 84 V40", "#d8dde2", 5) + l("M79 66 H93", F.c, 4) + fot(F, 32)
  };
  // --- RIDDERTID ---
  const ridder = {
    P: F => kropp(F, 22, 56) + p("M34 58 V36 C34 16 66 16 66 36 V58 L50 64Z", "#b7c0ca", F) + p("M36 38 H64 V44 H36Z", "#1b1b24", F, 1.5) + `<g class="oye"><circle cx="44" cy="41" r="1.8" fill="#ffe9a0"/><circle cx="56" cy="41" r="1.8" fill="#ffe9a0"/></g>` + l("M50 48 V60 M43 50 v6 M57 50 v6", "#59636e", 2) + p("M50 22 C44 8 58 4 66 10 C60 12 58 16 54 22Z", F.c, F, 2) + p("M42 66 h16 v8 q-8 10 -16 0z", F.c, F, 2) + fot(F, 26),
    R: F => taarn(F, l("M40 54 h8 M54 60 h8 M40 70 h6 M54 74 h7", F.b, 2.5) + p("M44 84 V70 q6 -9 12 0 V84Z", F.s, F, 2) + l("M50 22 V5", F.s, 3) + p("M51 4 L69 9 L51 15Z", F.c, F, 2)),
    N: F => hest(F, p("M38 22 L48 27 C44 40 38 50 26 55 L21 45 C27 36 31 28 38 22Z", "#b7c0ca", F, 2) + `<circle class="oye" cx="38" cy="34" r="3" fill="#1b1b24"/>` + p("M40 11 C44 -2 60 0 62 8 C54 8 50 12 47 18Z", F.c, F, 2) + p("M38 84 C42 72 60 68 76 72 V84Z", F.d, F, 2) + l("M44 80 L72 76", F.c, 3), F.c),
    B: F => kropp(F, 24, 54) + hode(F, 45, 13) + oyne(46, F) + l("M46 52 q4 2 8 0", F.s, 2) + p("M35 40 C32 26 44 16 50 7 C56 16 68 26 65 40 C56 35 44 35 35 40Z", G, F) + l("M50 14 V33 M43 24 H57", F.c, 3.5) + l("M50 60 V80 M43 67 H57", F.c, 4) + l("M82 86 V32 c0 -16 -16 -12 -13 -3 c1 4 7 4 7 0", "#d9a628", 4) + fot(F),
    Q: F => kropp(F, 28, 56) + p("M34 42 C28 60 30 66 28 74 L40 66 C36 58 36 50 38 44Z M66 42 C72 60 70 66 72 74 L60 66 C64 58 64 50 62 44Z", F.d, F, 2) + hode(F, 43, 14) + p("M36 40 C36 24 64 24 64 40 C56 32 44 32 36 40Z", "#8a4b22", F, 2) + oyne(44, F) + l("M45 50 q5 4 10 0", "#b8325a", 2.4) + krone(F, 30, 16, 17) + o(50, 9, 3, "#e0405e", F, 1.5) + o(50, 66, 4, F.c, F, 2) + l("M32 62 Q50 76 68 62", F.c, 2.5) + fot(F, 32),
    K: F => p("M17 84 C18 58 34 52 50 52 C66 52 82 58 83 84Z", F.c, F) + kropp(F, 22, 54) + p("M30 56 Q50 70 70 56 L73 65 Q50 80 27 65Z", "#f7f3ea", F, 2) + l("M38 64 v3 M50 67 v4 M62 64 v3", "#1b1b24", 2.5) + hode(F, 42, 14) + oyne(42, F) + p("M36 45 C37 64 50 66 50 66 C50 66 63 64 64 45 C58 52 42 52 36 45Z", "#e9e4da", F, 2) + l("M45 53 h10", F.s, 2) + p("M33 34 V16 L42 24 L50 12 L58 24 L67 16 V34Z", "#f0bd35", F, 2.5) + p("M47.5 2 h5 v4 h4 v4 h-4 v4 h-5 v-4 h-4 v-4 h4z", "#f0bd35", F, 1.6) + o(50, 28, 3, "#e0405e", F, 1.2) + fot(F, 32)
  };
  // --- EVENTYRRIKET ---
  const eventyr = {
    P: F => kropp(F, 18, 56) + hode(F, 50, 12) + oyne(51, F) + l("M46 57 q4 3 8 0", F.s, 2) + p("M23 46 C24 16 76 16 77 46 C62 38 38 38 23 46Z", G, F) + o(38, 32, 4.5, F.c, F, 0) + o(56, 27, 5, F.c, F, 0) + o(66, 37, 3.5, F.c, F, 0) + fot(F, 25),
    R: F => taarn(F, p("M44 84 V70 q6 -9 12 0 V84Z", F.c, F, 2) + l("M36 62 C46 54 56 70 66 56", F.d, 7) + p("M58 24 C50 10 66 2 74 10 L86 13 L80 20 L72 20 C70 26 74 30 70 34Z", F.d, F, 2.2) + `<circle class="oye" cx="72" cy="13" r="2" fill="#ffe14d"/>` + p("M56 22 L40 8 L42 24Z", F.c, F, 2) + l("M34 62 C24 60 24 74 18 70", F.d, 5)),
    N: F => hest(F, p("M33 21 L22 3 L40 15Z", "#ffd75e", F, 2) + l("M28 12 l4 -2 M31 17 l5 -3", F.s, 1.5) + l("M52 23 C68 30 70 50 69 80", "#ff9ecb", 4) + l("M58 22 C74 34 76 54 73 80", "#8ce0ff", 4), F.c),
    B: F => kropp(F, 25, 52) + hode(F, 46, 13) + oyne(46, F) + p("M37 49 C38 78 50 82 50 82 C50 82 62 78 63 49 C58 55 42 55 37 49Z", "#f1efe8", F, 2) + p("M24 42 C36 34 42 22 56 3 C56 20 62 34 76 42 C60 46 40 46 24 42Z", G, F) + l("M36 37 Q50 41 63 36", F.c, 4) + `<path d="M52 18 l2 5 5 0 -4 3 2 5 -5 -3 -4 3 1 -5 -4 -3 5 0z" fill="#ffd75e"/>` + l("M82 86 V44", "#7a5230", 4) + o(82, 38, 7, "#8ff0e4", F, 2) + fot(F),
    Q: F => p("M32 42 C22 66 28 76 26 82 H74 C72 76 78 66 68 42Z", "#f3dc8b", F, 2.5) + kropp(F, 22, 56) + p("M37 40 L22 33 L37 49Z M63 40 L78 33 L63 49Z", F.h, F, 2.2) + hode(F, 43, 14) + p("M35 44 C32 20 68 20 65 44 C60 34 54 30 50 28 C46 30 40 34 35 44Z", "#f3dc8b", F, 2) + oyne(44, F) + l("M45 51 q5 4 10 0", "#b8325a", 2.4) + l("M35 34 Q50 24 65 34", F.c, 3.5) + p("M50 27 C44 18 48 10 50 5 C52 10 56 18 50 27Z", "#8ff0e4", F, 2) + p("M38 30 C30 24 32 16 31 12 C38 16 42 22 38 30Z M62 30 C70 24 68 16 69 12 C62 16 58 22 62 30Z", F.d, F, 2) + o(50, 66, 4, "#8ff0e4", F, 2) + fot(F, 32),
    K: F => p("M18 84 C18 58 34 54 50 54 C66 54 82 58 82 84Z", G, F) + hode(F, 42, 15) + oyne(41, F, 6) + p("M33 42 C24 74 44 82 50 84 C56 82 76 74 67 42 C62 52 38 52 33 42Z", "#b5502a", F, 2.5) + l("M42 58 q0 10 5 18 M58 58 q0 10 -5 18", F.c, 3.5) + l("M45 51 q5 3 10 0", F.s, 2) + o(50, 46, 4, "#e8a383", F, 1.5) + p("M31 34 L27 10 L38 20 L43 6 L50 18 L57 6 L62 20 L73 10 L69 34Z", "#f0bd35", F, 2.5) + o(50, 27, 3.6, "#8ff0e4", F, 1.5) + o(39, 28, 2.6, "#e0405e", F, 1.2) + o(61, 28, 2.6, "#e0405e", F, 1.2) + fot(F, 32)
  };
  // --- VINTER OG JUL ---
  const lue = (F, y = 30) => p(`M34 ${y} C36 ${y - 20} 56 ${y - 26} 72 ${y - 10} C64 ${y - 11} 64 ${y - 5} 66 ${y}Z`, "#d42f3c", F, 2.2) + o(73, y - 8, 4.5, "#fff", F, 1.8) + `<rect x="31" y="${y - 3}" width="38" height="7" rx="3.5" fill="#fff" stroke="${F.s}" stroke-width="2"/>`;
  const vinter = {
    P: F => p("M28 82 C24 40 36 24 50 24 C64 24 76 40 72 82Z", G, F) + `<ellipse cx="50" cy="66" rx="14" ry="17" fill="#fff"/>` + `<ellipse cx="50" cy="43" rx="14" ry="10" fill="#fff"/>` + oyne(42, F, 6) + p("M45 46 H55 L50 54Z", "#f59a23", F, 1.6) + l("M28 58 L20 70 M72 58 L80 70", F.s, 5) + (F.jul ? lue(F, 30) : l("M33 57 Q50 66 67 57", F.c, 6)) + fot(F, 25),
    R: F => taarn(F, `<path d="M26 25 q6 -9 13 0z M44 25 q6 -9 12 0z M61 25 q6 -9 13 0z" fill="#fff" stroke="${F.s}" stroke-width="2"/>` + p("M44 84 V68 q6 -9 12 0 V84Z", "#ffd75e", F, 2) + l("M50 50 v10 M45.500 52.500 l9 5 M54.500 52.500 l-9 5", F.c, 2.2) + l("M35 47 l2 7 2 -7 M61 47 l2 8 2 -8", "#fff", 2.5)),
    N: F => l("M44 18 C40 6 28 8 26 -0 M37 9 L40 0 M52 18 C56 6 68 8 70 0 M60 9 L57 0", F.s, 7) + l("M44 18 C40 6 28 8 26 -0 M37 9 L40 0 M52 18 C56 6 68 8 70 0 M60 9 L57 0", "#b98a55", 4) + hest(F, o(22, 47, 6, "#e0303c", F, 2) + `<circle cx="20" cy="45" r="1.8" fill="#fff"/>` + l("M42 58 Q56 70 75 60", "#d42f3c", 6) + o(52, 69, 4.5, "#ffd75e", F, 1.8), F.d),
    B: F => p("M45 74 h10 v10 h-10z", "#7a5230", F, 2) + p("M50 10 L66 34 H59 L72 54 H64 L79 76 H21 L36 54 H28 L41 34 H34Z", G, F) + l("M38 33 q6 5 12 0 q6 5 12 0 M33 53 q8 6 17 0 q9 6 17 0 M27 74 q12 5 23 0 q11 5 23 0", "#fff", 4) + o(44, 44, 3, "#e0303c", F, 1) + o(57, 47, 3, "#ffd75e", F, 1) + o(40, 65, 3, "#ffd75e", F, 1) + o(60, 66, 3, "#e0303c", F, 1) + oyne(60, F, 5) + `<path d="M50 1 l3.500 7 7.500 .8 -5.500 5 1.600 7.400 -7.100 -3.700 -7.100 3.700 1.600 -7.400 -5.500 -5 7.500 -.8z" fill="#ffd75e" stroke="${F.s}" stroke-width="1.800"/>` + fot(F),
    Q: F => p("M30 42 C24 62 30 72 26 80 H74 C70 72 76 62 70 42Z", "#dff4ff", F, 2.5) + kropp(F, 25, 56) + hode(F, 43, 14) + p("M35 42 C33 24 67 24 65 42 C56 32 44 32 35 42Z", "#dff4ff", F, 2) + oyne(44, F) + l("M45 51 q5 4 10 0", "#7a3b9a", 2.4) + p("M32 33 L28 14 L38 22 L42 8 L50 1 L58 8 L62 22 L72 14 L68 33 Q50 24 32 33Z", "#9fe3ff", F, 2.3) + l("M50 7 V24 M42 14 V26 M58 14 V26", "#fff", 2) + l("M50 62 v16 M43 66 l14 8 M57 66 l-14 8", F.c, 2.6) + fot(F, 32),
    K: F => o(50, 68, 21, G, F, 3) + l("M28 62 L14 50 M18 53 l-7 1 M72 62 L86 50 M82 53 l7 1", "#7a5230", 4) + o(50, 40, 16, G, F, 3) + `<g class="oye"><circle cx="44" cy="37" r="2.800" fill="${F.lys ? "#1b1b24" : "#fff"}"/><circle cx="56" cy="37" r="2.800" fill="${F.lys ? "#1b1b24" : "#fff"}"/></g>` + p("M50 41 L36 45 L50 46Z", "#f58220", F, 1.8) + l("M44 49 q7 4 12 -1", F.lys ? "#1b1b24" : "#fff", 2) + l("M35 54 Q50 62 65 54", F.c, 7) + l("M61 57 L65 73", F.c, 7) + o(50, 70, 2.500, F.s, F, 0) + o(50, 79, 2.500, F.s, F, 0) + krone(F, 28, 14, 15).replace(F.c, "#f0bd35") + fot(F, 32)
  };

  const farger = {
    standard: [{ a: "#fffdf6", b: "#d8cdb6", s: "#3a322a", c: "#c9a24a" }, { a: "#4b4654", b: "#24212b", s: "#0d0c11", c: "#c9a24a" }],
    tre: [{ a: "#f0d3a0", b: "#c79a5f", s: "#5d3a1a", c: "#9c5a2b" }, { a: "#6d3f20", b: "#40210e", s: "#1f0f06", c: "#d99a54" }],
    viking: [{ a: "#f6eedb", b: "#cdbb94", s: "#3b2a1c", c: "#c23b2e", d: "#f3e2b6", h: "#f3c9a5" }, { a: "#3d5868", b: "#1d303c", s: "#0c161d", c: "#e0a63a", d: "#26717c", h: "#e8b68e" }],
    ridder: [{ a: "#fbf7ee", b: "#cfc7ba", s: "#2d2a33", c: "#c9283e", d: "#f2c94c", h: "#f4cdb0" }, { a: "#434a68", b: "#22263c", s: "#0d0f1b", c: "#5b8def", d: "#8b5fd0", h: "#d9a27c" }],
    eventyr: [{ a: "#fdf6ff", b: "#cdbce6", s: "#3a2a55", c: "#ef6fa8", d: "#63b96b", h: "#f6d2b8" }, { a: "#4c3a78", b: "#281b48", s: "#120a26", c: "#56d0c0", d: "#c85a3a", h: "#c79fd8" }],
    vinter: [{ a: "#ffffff", b: "#bcd9ee", s: "#2c4a68", c: "#d42f3c", d: "#9fc6e2", h: "#fbe0d2" }, { a: "#3a5a8c", b: "#1b2f56", s: "#081228", c: "#f0bd35", d: "#5d83b8", h: "#cfe3f5" }]
  };
  const sett = { standard, tre, viking, ridder, eventyr, vinter };
  let n = 0;
  // Gir ferdig SVG for én brikke, f.eks. tegn("viking", "N")
  function tegn(navn, brikke, jul = false) {
    const lys = brikke === brikke.toUpperCase(), T = brikke.toUpperCase();
    const F = { ...farger[navn][lys ? 0 : 1], lys, jul }, id = "g" + ++n;
    const inn = sett[navn][T](F).replaceAll("url(#G)", `url(#${id})`);
    return `<svg viewBox="-2 -3 104 98" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" x2="1"><stop offset=".15" stop-color="${F.a}"/><stop offset="1" stop-color="${F.b}"/></linearGradient></defs>${inn}</svg>`;
  }
  return { tegn, sett: Object.keys(sett) };
})();
if (typeof module !== "undefined") module.exports = Brikker;
