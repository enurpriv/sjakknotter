// SJAKKREGLENE. Brettet er en liste med 64 ruter: 0 = a8 (øverst til venstre), 63 = h1.
// Store bokstaver er hvite brikker, små er svarte: K konge, Q dronning, R tårn, B løper, N springer, P bonde.
const Sjakk = (() => {
  const RETT = [[1,0],[-1,0],[0,1],[0,-1]], SKRA = [[1,1],[1,-1],[-1,1],[-1,-1]];
  const HOPP = [[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];
  const erHvit = p => p !== "" && p === p.toUpperCase();
  const rute = i => "abcdefgh"[i % 8] + (8 - (i >> 3));
  const nr = s => "abcdefgh".indexOf(s[0]) + (8 - +s[1]) * 8;

  // Leser en stilling skrevet i standardformatet FEN
  function les(fen) {
    const [br, tur, rok, ep] = fen.split(" "), b = [];
    for (const t of br.replace(/\//g, "")) /\d/.test(t) ? b.push(...Array(+t).fill("")) : b.push(t);
    return { b, hvit: tur === "w", rok: rok || "-", ep: ep && ep !== "-" ? nr(ep) : -1 };
  }

  // Er ruten truet av den ene siden?
  function truet(b, i, avHvit) {
    const x = i % 8, y = i >> 3;
    const er = (dx, dy, t) => {
      const X = x + dx, Y = y + dy;
      if (X < 0 || X > 7 || Y < 0 || Y > 7) return false;
      return b[Y * 8 + X] === (avHvit ? t : t.toLowerCase());
    };
    const d = avHvit ? 1 : -1;
    if (er(-1, d, "P") || er(1, d, "P")) return true;
    if (HOPP.some(h => er(h[0], h[1], "N"))) return true;
    if ([...RETT, ...SKRA].some(h => er(h[0], h[1], "K"))) return true;
    for (const [liste, t] of [[RETT, "R"], [SKRA, "B"]]) for (const [dx, dy] of liste) {
      let X = x + dx, Y = y + dy;
      while (X >= 0 && X < 8 && Y >= 0 && Y < 8) {
        const p = b[Y * 8 + X];
        if (p) {
          if (erHvit(p) === avHvit && (p.toUpperCase() === t || p.toUpperCase() === "Q")) return true;
          break;
        }
        X += dx; Y += dy;
      }
    }
    return false;
  }

  function iSjakk(s, hvit = s.hvit) {
    const k = s.b.indexOf(hvit ? "K" : "k");
    return k >= 0 && truet(s.b, k, !hvit);
  }

  // Utfører et trekk og gir tilbake den nye stillingen
  function flytt(s, t) {
    const b = s.b.slice(), p = b[t.fra], P = p.toUpperCase(), hv = erHvit(p);
    b[t.fra] = "";
    if (P === "P" && t.til === s.ep) b[t.til + (hv ? 8 : -8)] = "";
    b[t.til] = t.blir ? (hv ? t.blir.toUpperCase() : t.blir.toLowerCase()) : p;
    if (P === "K" && Math.abs(t.til - t.fra) === 2) {
      const h = t.til > t.fra, f = h ? t.til + 1 : t.til - 2, m = h ? t.til - 1 : t.til + 1;
      b[m] = b[f]; b[f] = "";
    }
    let rok = s.rok;
    for (const [i, tegn] of [[60, "KQ"], [63, "K"], [56, "Q"], [4, "kq"], [7, "k"], [0, "q"]])
      if (t.fra === i || t.til === i) for (const c of tegn) rok = rok.replace(c, "");
    return { b, hvit: !s.hvit, rok, ep: P === "P" && Math.abs(t.til - t.fra) === 16 ? (t.fra + t.til) / 2 : -1 };
  }

  // Alle lovlige trekk, eventuelt bare fra én rute
  function trekk(s, bareFra = -1) {
    const ut = [], { b, hvit } = s;
    const legg = (fra, til) => {
      const P = b[fra].toUpperCase(), y = til >> 3;
      for (const blir of P === "P" && (y === 0 || y === 7) ? ["q", "r", "b", "n"] : [""]) {
        const t = { fra, til, blir };
        if (!iSjakk(flytt(s, t), hvit)) ut.push(t);
      }
    };
    for (let i = 0; i < 64; i++) {
      const p = b[i];
      if (!p || erHvit(p) !== hvit || (bareFra >= 0 && i !== bareFra)) continue;
      const x = i % 8, y = i >> 3, P = p.toUpperCase();
      if (P === "P") {
        const d = hvit ? -1 : 1, en = i + 8 * d;
        if (en >= 0 && en < 64 && !b[en]) {
          legg(i, en);
          if (y === (hvit ? 6 : 1) && !b[en + 8 * d]) legg(i, en + 8 * d);
        }
        for (const dx of [-1, 1]) {
          const X = x + dx, m = en + dx;
          if (X < 0 || X > 7 || m < 0 || m > 63) continue;
          if ((b[m] && erHvit(b[m]) !== hvit) || m === s.ep) legg(i, m);
        }
        continue;
      }
      const hopper = P === "N" || P === "K";
      const ret = P === "N" ? HOPP : P === "R" ? RETT : P === "B" ? SKRA : [...RETT, ...SKRA];
      for (const [dx, dy] of ret) {
        let X = x + dx, Y = y + dy;
        while (X >= 0 && X < 8 && Y >= 0 && Y < 8) {
          const m = Y * 8 + X;
          if (b[m]) { if (erHvit(b[m]) !== hvit) legg(i, m); break; }
          legg(i, m);
          if (hopper) break;
          X += dx; Y += dy;
        }
      }
      if (P === "K" && i === (hvit ? 60 : 4) && !truet(b, i, !hvit)) {
        const [k, q, r] = hvit ? ["K", "Q", "R"] : ["k", "q", "r"];
        if (s.rok.includes(k) && b[i + 3] === r && !b[i + 1] && !b[i + 2] && !truet(b, i + 1, !hvit)) legg(i, i + 2);
        if (s.rok.includes(q) && b[i - 4] === r && !b[i - 1] && !b[i - 2] && !b[i - 3] && !truet(b, i - 1, !hvit)) legg(i, i - 2);
      }
    }
    return ut;
  }
  const matt = s => iSjakk(s) && trekk(s).length === 0;
  const lesTrekk = u => ({ fra: nr(u.slice(0, 2)), til: nr(u.slice(2, 4)), blir: u[4] || "" });
  return { les, trekk, flytt, iSjakk, matt, erHvit, rute, nr, lesTrekk };
})();
if (typeof module !== "undefined") module.exports = Sjakk;
