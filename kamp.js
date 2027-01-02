// KAMPENE: små, komiske scener når en brikke truer eller tar en annen.
// Ingen blir skadet. Den som blir tatt, lusker av gårde, blir til en frosk, triller ut eller synker sammen.
const Kamp = (() => {
  // Rekvisittene er tegnet pekende mot høyre, med håndtaket midt i ruten
  const s = 'stroke="#1c1a22" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  const TING = {
    sverd: `<path d="M46 45h50l12 5-12 5H46z" fill="#e6ebf0" ${s}/><path d="M42 36v28" stroke="#e2b32f" stroke-width="7" stroke-linecap="round"/><path d="M26 50h14" stroke="#7a4a22" stroke-width="8" stroke-linecap="round"/>`,
    kaarde: `<path d="M44 50h66" stroke="#1c1a22" stroke-width="7" stroke-linecap="round"/><path d="M44 50h64" stroke="#eef3f8" stroke-width="3" stroke-linecap="round"/><circle cx="42" cy="50" r="9" fill="#e2b32f" ${s}/><path d="M24 50h12" stroke="#c9283e" stroke-width="7" stroke-linecap="round"/>`,
    lanse: `<path d="M10 45L112 50 10 55z" fill="#f3ead8" ${s}/><path d="M30 46l8 8M46 47l7 6M62 48l5 5" stroke="#c9283e" stroke-width="5"/><path d="M24 36l10 14-10 14z" fill="#aeb8c0" ${s}/>`,
    spyd: `<path d="M8 50h80" stroke="#7a4a22" stroke-width="6" stroke-linecap="round"/><path d="M84 40l26 10-26 10z" fill="#dfe5ea" ${s}/>`,
    oks: `<path d="M20 50h74" stroke="#7a4a22" stroke-width="7" stroke-linecap="round"/><path d="M76 48c-6-14-4-24 0-30 10 4 20 4 30 0-2 12-6 20-8 30z" fill="#dfe5ea" ${s}/>`,
    hammer: `<path d="M20 50h60" stroke="#7a4a22" stroke-width="8" stroke-linecap="round"/><rect x="76" y="30" width="24" height="40" rx="5" fill="#9aa6b2" ${s}/><path d="M80 40h16M80 60h16" stroke="#e2b32f" stroke-width="4"/>`,
    krumstav: `<path d="M10 50h76c20 0 18-24 4-22-8 1-7 11 0 11" fill="none" stroke="#1c1a22" stroke-width="10" stroke-linecap="round"/><path d="M10 50h76c20 0 18-24 4-22-8 1-7 11 0 11" fill="none" stroke="#e2b32f" stroke-width="5" stroke-linecap="round"/>`,
    stav: `<path d="M12 50h74" stroke="#7a5230" stroke-width="7" stroke-linecap="round"/><circle cx="94" cy="50" r="12" fill="#8ff0e4" ${s}/><circle cx="90" cy="46" r="4" fill="#fff"/>`,
    skjold: `<circle cx="78" cy="50" r="26" fill="#f3e2b6" ${s}/><path d="M78 50V24a26 26 0 0 1 26 26zM78 50v26a26 26 0 0 1-26-26z" fill="#c23b2e"/><circle cx="78" cy="50" r="8" fill="#d8dde2" ${s}/>`,
    finger: `<path d="M22 40h22v24H22z" fill="#fff" ${s}/><path d="M42 38h20c4 0 6 2 6 5h30c10 0 10 13 0 13H70c4 0 4 12-4 12H50c-6 0-8-4-8-8z" fill="#d42f3c" ${s}/>`,
    kule: `<circle cx="50" cy="50" r="17" fill="#3a3d48" ${s}/><circle cx="44" cy="43" r="5" fill="#9aa0b0"/>`,
    stein: `<path d="M32 56l6-20 18-6 14 12-2 20-18 8z" fill="#9b958a" ${s}/><path d="M44 40l8 8-3 10" fill="none" stroke="#6b665d" stroke-width="3"/>`,
    snoball: `<circle cx="50" cy="50" r="17" fill="#fff" stroke="#6f9cc4" stroke-width="3"/><path d="M40 56q8 6 18 0" fill="none" stroke="#bcd9ee" stroke-width="4"/>`,
    julekule: `<rect x="45" y="26" width="10" height="9" fill="#e2b32f" ${s}/><circle cx="50" cy="51" r="17" fill="#e0303c" ${s}/><path d="M35 50q15 8 30 0" fill="none" stroke="#ffd75e" stroke-width="4"/>`,
    sopp: `<path d="M44 50h12v18H44z" fill="#fff6e6" ${s}/><path d="M30 52c0-28 40-28 40 0z" fill="#ef6fa8" ${s}/><circle cx="44" cy="42" r="4" fill="#fff"/><circle cx="57" cy="44" r="3" fill="#fff"/>`
  };
  const FROSK = `<svg viewBox="0 0 100 100"><path d="M18 84c-8-4-6-18 6-18M82 84c8-4 6-18-6-18" fill="#4fae4a" ${s}/><path d="M20 80c0-34 60-34 60 0 0 10-60 10-60 0z" fill="#63c75d" ${s}/><path d="M26 58c0-24 48-24 48 0 0 14-48 14-48 0z" fill="#7bdc72" ${s}/><circle cx="35" cy="37" r="10" fill="#fff" ${s}/><circle cx="65" cy="37" r="10" fill="#fff" ${s}/><circle cx="36" cy="38" r="4"/><circle cx="64" cy="38" r="4"/><path d="M36 60q14 9 28 0" fill="none" stroke="#1c1a22" stroke-width="3" stroke-linecap="round"/><path d="M40 22l2-12 8 7 8-7 2 12z" fill="#f0bd35" ${s}/></svg>`;

  // Hva hver brikke gjør i hvert tema: [handling, rekvisitt]
  const VAAPEN = {
    ridder: { P: ["stikk", "spyd"], N: ["storm", "lanse"], B: ["hugg", "krumstav"], R: ["kast", "kule"], Q: ["stikk", "kaarde"], K: ["hugg", "sverd"] },
    viking: { P: ["hugg", "oks"], N: ["storm", "spyd"], B: ["trolldom", "rune"], R: ["kast", "stein"], Q: ["storm", "skjold"], K: ["hugg", "oks"] },
    eventyr: { P: ["kast", "sopp"], N: ["trolldom", "stjerne"], B: ["trolldom", "stjerne", "stav"], R: ["trolldom", "ild"], Q: ["trolldom", "blad"], K: ["hugg", "hammer"] },
    vinter: { P: ["kast", "snoball"], N: ["dytt"], B: ["kast", "julekule"], R: ["kast", "snoball"], Q: ["trolldom", "is"], K: ["pek", "finger"] },
    tre: { P: ["dytt"], N: ["dytt"], B: ["dytt"], R: ["dytt"], Q: ["dytt"], K: ["dytt"] },
    standard: { P: ["dytt"], N: ["dytt"], B: ["dytt"], R: ["dytt"], Q: ["dytt"], K: ["dytt"] }
  };
  const TRUSSEL = { viking: "oks", vinter: "finger", eventyr: "stav" };       // ellers brikkens eget våpen
  const SORTI = { ridder: "synk", viking: "royk", eventyr: "frosk", vinter: "lusk", tre: "velt", standard: "gli" };
  const ORD = { P: ["Uff!", "Å nei!", "Jeg som var så liten!"], N: ["Prr!", "Hopp hopp!"], B: ["Du store!", "Nåde!"], R: ["Knirk!", "Rumle!"], Q: ["Hmf!", "Frekt!", "Uhørt!"] };
  const FARGE = { ild: ["#ff7a2e", "#ffd23f", "#ff4d3a"], stjerne: ["#ffd75e", "#8ff0e4", "#ff9ecb"], rune: ["#6ff0b4", "#9fe8ff"], blad: ["#63b96b", "#b7e07a", "#8ff0e4"], is: ["#ffffff", "#9fe3ff", "#cfeeff"] };

  const ute = new Set();     // alt som er i luften nå, så det kan ryddes
  const prosent = (x, y) => `translate(${x * 100}%,${y * 100}%)`;
  function legg(x, y, inn, klasse = "prop") { const e = document.createElement("div"); e.className = klasse; e.style.transform = prosent(x, y); e.innerHTML = inn; document.getElementById("brett").append(e); ute.add(e); return e; }
  const bort = e => { ute.delete(e); e.remove(); };
  const spill = (e, k, o) => { const a = e.animate(k, typeof o === "number" ? { duration: o, easing: "ease-in-out" } : o); return a.finished.catch(() => {}); };
  const ting = navn => `<svg viewBox="16 16 68 68">${TING[navn]}</svg>`;
  const grader = (dx, dy) => Math.atan2(dy, dx) * 180 / Math.PI;
  function boble(x, y, tekst) { const e = legg(x, y, `<b>${t(tekst)}</b>`, "prop boble" + (x > 5 ? " v" : "") + (y < 1 ? " n" : "")); spill(e.firstChild, [{ opacity: 0, transform: "scale(.4)" }, { opacity: 1, transform: "scale(1.1)", offset: .15 }, { opacity: 1, transform: "none", offset: .8 }, { opacity: 0, transform: "translateY(-30%)" }], 1150).then(() => bort(e)); }

  // ---- ANGREPENE. a = angriperens plass, b = den andres plass (i ruter), kropp = tegningen av angriperen ----
  const HANDLING = {
    async hugg(kropp, a, b, T, navn) {
      const v = grader(b[0] - a[0], b[1] - a[1]), side = b[0] >= a[0] ? 1 : -1, e = legg(a[0], a[1], ting(navn)), k = e.firstChild, sp = side < 0 ? " scaleY(-1)" : "";
      spill(kropp, [{ transform: "none" }, { transform: `rotate(${-10 * side}deg)`, offset: .45 }, { transform: `rotate(${14 * side}deg)`, offset: .7 }, { transform: "none" }], 520);
      setTimeout(() => lyd.klang(), 300);
      await spill(k, [{ transform: `rotate(${v - 60 * side}deg)${sp} scale(.4)`, opacity: 0 }, { transform: `rotate(${v - 125 * side}deg)${sp}`, opacity: 1, offset: .45, easing: "ease-in" }, { transform: `rotate(${v + 25 * side}deg)${sp}`, offset: .7 }, { transform: `rotate(${v + 30 * side}deg)${sp}`, opacity: 1 }], 520); bort(e);
    },
    async stikk(kropp, a, b, T, navn) {
      const v = grader(b[0] - a[0], b[1] - a[1]), e = legg(a[0], a[1], ting(navn)), r = `rotate(${v}deg) `;
      setTimeout(() => lyd.klang(), 170); setTimeout(() => lyd.klang(), 390);
      await spill(e.firstChild, [{ transform: r + "translateX(-25%)", opacity: 0 }, { transform: r + "translateX(-30%)", opacity: 1, offset: .18 }, { transform: r + "translateX(35%)", offset: .36 }, { transform: r + "translateX(-20%)", offset: .56 }, { transform: r + "translateX(48%)", offset: .78 }, { transform: r + "translateX(40%)" }], 540); bort(e);
    },
    async storm(kropp, a, b, T, navn) {
      const dx = b[0] - a[0], dy = b[1] - a[1], v = grader(dx, dy), e = legg(a[0], a[1], ting(navn)), r = `rotate(${v}deg) `, f = q => `translate(${dx * q * 100}%,${dy * q * 100}%)`;
      setTimeout(() => lyd.dunk(), 340);
      spill(kropp, [{ transform: "none" }, { transform: f(-.45) + " rotate(-8deg)", offset: .5, easing: "ease-in" }, { transform: f(.35), offset: .78 }, { transform: "none" }], 560);
      await spill(e.firstChild, [{ transform: f(0) + r, opacity: 0 }, { transform: f(-.45) + r, opacity: 1, offset: .5, easing: "ease-in" }, { transform: f(.4) + r, offset: .78 }, { transform: f(.3) + r }], 560); bort(e);
    },
    async kast(kropp, a, b, T, navn) {
      const e = legg(0, 0, ting(navn)), k = [], n = 12; e.firstChild.style.width = "70%"; e.firstChild.style.margin = "15%";
      for (let i = 0; i <= n; i++) { const u = i / n; k.push({ transform: prosent(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - Math.sin(Math.PI * u) * .7) + ` rotate(${u * 400}deg)` }); }
      navn === "kule" || navn === "stein" ? lyd.smell() : lyd.svisj();
      spill(kropp, [{ transform: "none" }, { transform: "scale(1.15,.82)", offset: .3 }, { transform: "scale(.92,1.12)", offset: .5 }, { transform: "none" }], 380);
      await spill(e, k, { duration: 430, easing: "linear" }); bort(e); lyd.dunk();
      Fest.puff(...skjerm(b), T, 14);
    },
    async trolldom(kropp, a, b, T, slag, navn) {
      const v = grader(b[0] - a[0], b[1] - a[1]); lyd.trylle(slag === "ild");
      if (navn) { const e = legg(a[0], a[1], ting(navn)); spill(e.firstChild, [{ transform: `rotate(${v - 50}deg)` }, { transform: `rotate(${v + 12}deg)`, offset: .4 }, { transform: `rotate(${v}deg)` }], 520).then(() => bort(e)); }
      spill(kropp, [{ transform: "none" }, { transform: "scale(1.16)", offset: .35 }, { transform: "none" }], 520);
      const alle = []; for (let i = 0; i < 16; i++) {
        const f = FARGE[slag][i % FARGE[slag].length], tegn = { stjerne: "★", rune: "ᚠᚱᛏᚦ"[i % 4], blad: "❧", is: "✻", ild: "●" }[slag], e = legg(0, 0, `<i style="color:${f}">${tegn}</i>`, "prop gnist"), q = () => (Math.random() - .5) * .5;
        alle.push(spill(e, [{ transform: prosent(a[0], a[1]) + " scale(.4)", opacity: 1 }, { transform: prosent(b[0] + q(), b[1] + q()) + ` scale(${slag === "ild" ? 1.7 : 1.1}) rotate(200deg)`, opacity: .9 }], { duration: 300, delay: i * 18, fill: "backwards", easing: "ease-in" }).then(() => bort(e)));
      }
      await Promise.all(alle);
    },
    async dytt(kropp, a, b, T) {
      const dx = b[0] - a[0], dy = b[1] - a[1], f = q => `translate(${dx * q * 100}%,${dy * q * 100}%)`, v = Math.sign(dx || 1) * 12;
      setTimeout(() => lyd.dunk(), 240);
      await spill(kropp, [{ transform: "none" }, { transform: f(-.3) + ` rotate(${-v}deg)`, offset: .5, easing: "ease-in" }, { transform: f(.45) + ` rotate(${v}deg)`, offset: .8 }, { transform: "none" }], 400);
    },
    async pek(kropp, a, b, T, navn) {   // vifter med fingeren, og peker så ut av brettet
      const v = grader(b[0] - a[0], b[1] - a[1]), e = legg(a[0], a[1], ting(navn)), ut = b[0] < 3.5 ? 180 : 0, sp = Math.abs(v) > 90 ? " scaleY(-1)" : "";
      setTimeout(() => lyd.svisj(), 420);
      await spill(e.firstChild, [{ transform: `rotate(-90deg) scale(.5)`, opacity: 0 }, { transform: "rotate(-112deg)", opacity: 1, offset: .15 }, { transform: "rotate(-68deg)", offset: .3 }, { transform: "rotate(-112deg)", offset: .45 }, { transform: "rotate(-68deg)", offset: .6 }, { transform: `rotate(${ut ? -180 : 0}deg)${ut ? " scaleY(-1)" : ""} translateX(18%)`, offset: .8 }, { transform: `rotate(${ut ? -180 : 0}deg)${ut ? " scaleY(-1)" : ""} translateX(18%)` }], 760); bort(e);
    }
  };
  function skjerm([x, y]) { const r = document.getElementById("ruter").getBoundingClientRect(), q = r.width / 8; return [r.left + (x + .5) * q, r.top + (y + .5) * q]; }

  // ---- SORTIENE: slik forsvinner den som blir tatt ----
  const UT = {
    async synk(e, k, b, r, T) { lyd.sukk(); k.style.transformOrigin = "50% 95%"; await spill(k, [{ transform: "none" }, { transform: `rotate(${r * 9}deg)`, offset: .2 }, { transform: `rotate(${-r * 7}deg) scale(1.05,.85)`, offset: .4 }, { transform: "scale(1.15,.45)", opacity: 1, offset: .75 }, { transform: "scale(1.3,.05)", opacity: 0 }], 850); Fest.puff(...skjerm(b), T, 10); },
    async royk(e, k, b, r, T) { k.style.transformOrigin = "50% 95%"; await spill(k, [{ transform: "none" }, { transform: `rotate(${r * 80}deg)`, offset: .6, easing: "ease-out" }, { transform: `rotate(${r * 74}deg)` }], 420); lyd.sukk(); for (let i = 0; i < 5; i++) { const p = legg(b[0], b[1], "<u></u>", "prop sky"); spill(p.firstChild, [{ transform: `translate(${(i - 2) * 22}%,20%) scale(.3)`, opacity: .95 }, { transform: `translate(${(i - 2) * 34}%,${-60 - i % 2 * 40}%) scale(1.25)`, opacity: 0 }], 800).then(() => bort(p)); } await spill(k, [{ transform: `rotate(${r * 74}deg)`, opacity: 1 }, { transform: `rotate(${r * 74}deg) scale(.5)`, opacity: 0 }], 260); },
    async frosk(e, k, b, r, T) {
      await spill(k, [{ transform: "none" }, { transform: "rotate(200deg) scale(.1)" }], 230); Fest.puff(...skjerm(b), T, 22); e.innerHTML = FROSK; lyd.kvekk();
      const ut = r > 0 ? 8.4 : -1.4, n = Math.max(2, Math.ceil(Math.abs(ut - b[0]) / 1.6)), p = [];
      for (let i = 0; i <= n * 8; i++) { const u = i / (n * 8); p.push({ transform: prosent(b[0] + (ut - b[0]) * u, b[1] - Math.abs(Math.sin(u * n * Math.PI)) * .7), opacity: u > .85 ? (1 - u) / .15 : 1 }); }
      await spill(e.firstChild, [{ transform: "scale(.2)" }, { transform: "scale(1.15)" }, { transform: "none" }], 220); await spill(e, p, { duration: n * 260, easing: "linear" });
    },
    async lusk(e, k, b, r, T) {
      lyd.sukk(); const ut = r > 0 ? 8.3 : -1.3, l = Math.abs(ut - b[0]), n = Math.max(6, Math.round(l * 4)), p = [], q = [];
      for (let i = 0; i <= n; i++) { const u = i / n; p.push({ transform: prosent(b[0] + (ut - b[0]) * u, b[1] + .06), opacity: u > .88 ? (1 - u) / .12 : 1 }); q.push({ transform: `rotate(${r * 13 + (i % 2 ? 5 : -5)}deg) scale(1,${i % 2 ? .86 : .92})` }); }
      k.style.transformOrigin = "50% 95%"; spill(k, q, { duration: 300 + l * 190, easing: "linear" }); await spill(e, p, { duration: 300 + l * 190, easing: "linear" });
    },
    async velt(e, k, b, r) { lyd.dunk(); const ut = r > 0 ? 8.3 : -1.3, l = Math.abs(ut - b[0]); k.style.transformOrigin = "50% 60%"; spill(k, [{ transform: "none" }, { transform: `rotate(${r * (90 + l * 150)}deg)` }], { duration: 250 + l * 130, easing: "ease-in" }); await spill(e, [{ transform: prosent(...b) }, { transform: prosent(ut, b[1] + .15), opacity: 1, offset: .9 }, { transform: prosent(ut, b[1] + .15), opacity: 0 }], { duration: 250 + l * 130, easing: "ease-in" }); },
    async gli(e, k, b, r) { const ut = r > 0 ? 8.2 : -1.2, l = Math.abs(ut - b[0]); await spill(e, [{ transform: prosent(...b), opacity: 1 }, { transform: prosent(ut, b[1]), opacity: 0 }], { duration: 260 + l * 75, easing: "ease-in" }); },
    async ras(e, k, b, r, T) { lyd.smell(); k.style.transformOrigin = "50% 95%"; for (let i = 0; i < 6; i++) { const p = legg(b[0], b[1], ting("stein")), h = (i - 2.5) * 30; p.firstChild.style.width = "45%"; spill(p.firstChild, [{ transform: `translate(${60 + h * .3}%,20%)` }, { transform: `translate(${60 + h * 2}%,-30%) rotate(${h * 3}deg)`, offset: .4, easing: "ease-in" }, { transform: `translate(${60 + h * 3}%,130%) rotate(${h * 7}deg)`, opacity: 1, offset: .85 }, { transform: `translate(${60 + h * 3}%,130%)`, opacity: 0 }], 800).then(() => bort(p)); } await spill(k, [{ transform: "none" }, { transform: "scale(1.1,.1)", opacity: 0 }], 420); }
  };

  return {
    rygge(T, P) { return ["kast", "trolldom"].includes(VAAPEN[T][P][0]) ? 1.5 : .8; },   // hvor langt unna angriperen stopper
    // Angriper e på plass a tar brikken off på plass b. Løftet er ferdig når angriperen kan gå inn på ruten.
    async angrip(e, off, a, b, P, V, T) {
      const [h, navn, ekstra] = VAAPEN[T][P], kropp = e.firstChild, ok = off.firstChild, dx = b[0] - a[0], r = Math.abs(dx) > .2 ? Math.sign(dx) : b[0] < 3.5 ? -1 : 1;
      off.classList.remove("sj"); off.classList.add("tatt"); e.classList.add("over");
      if (P === V && P !== "P" && T !== "vinter") {   // to like møtes: en liten duell først
        lyd.klang(); setTimeout(() => lyd.klang(), 230);
        const d = q => [{ transform: "none" }, { transform: `translate(${dx * q * 25}%,${(b[1] - a[1]) * q * 25}%) rotate(${q * r * 10}deg)`, offset: .25 }, { transform: `rotate(${-q * r * 8}deg)`, offset: .5 }, { transform: `translate(${dx * q * 25}%,${(b[1] - a[1]) * q * 25}%)`, offset: .75 }, { transform: "none" }];
        spill(ok, d(-1), 460); await spill(kropp, d(1), 460);
      }
      await HANDLING[h](kropp, a, b, T, navn, ekstra);
      const m = V === "R" && ["ridder", "viking", "eventyr"].includes(T) && Math.random() < .6 ? "ras" : SORTI[T];   // tårn kan rase sammen
      if (ORD[V] && Math.random() < .55) boble(b[0], b[1] - .75, m === "frosk" ? "Kvekk!" : ORD[V][Math.random() * ORD[V].length | 0]);
      e.classList.remove("over"); ute.add(off);
      UT[m](off, ok, b, r, T).then(() => bort(off));
    },
    // Brikken på plass a truer dem på plassene i ofre. Den viktigste får gesten, og alle skjelver.
    tru(e, a, ofre, P, T) {
      const kropp = e.firstChild, b = ofre[0].plass, v = grader(b[0] - a[0], b[1] - a[1]), sp = Math.abs(v) > 90 ? " scaleY(-1)" : "", navn = TRUSSEL[T] || VAAPEN[T][P][1];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, f = q => `translate(${(b[0] - a[0]) / l * q}%,${(b[1] - a[1]) / l * q}%)`;
      if (T === "tre") { spill(kropp, [0, 1, 2].flatMap(() => [{ transform: "none" }, { transform: "translateY(-14%) rotate(6deg)" }]).concat({ transform: "none" }), 640); [120, 330, 540].forEach(t => setTimeout(() => ute.size >= 0 && lyd.bank(), t)); }
      else if (T === "standard" || !navn) spill(kropp, [{ transform: "none" }, { transform: f(22) + " scale(1.08)", offset: .35 }, { transform: f(18) + " scale(1.08)", offset: .7 }, { transform: "none" }], 700);
      else {
        const finger = navn === "finger", m = finger ? -90 : v, u = finger ? 20 : 16, q = finger ? "" : sp, x = legg(a[0] + (finger ? .3 : 0), a[1] - (finger ? .15 : 0), ting(navn));
        lyd.svisj();
        spill(x.firstChild, [{ transform: `rotate(${m}deg)${q} scale(.3)`, opacity: 0 }, { transform: `rotate(${m - u}deg)${q} scale(.8)`, opacity: 1, offset: .2 }, { transform: `rotate(${m + u}deg)${q} scale(.8)`, offset: .4 }, { transform: `rotate(${m - u}deg)${q} scale(.8)`, offset: .6 }, { transform: `rotate(${m + u}deg)${q} scale(.8)`, opacity: 1, offset: .8 }, { transform: `rotate(${m}deg)${q} scale(.3)`, opacity: 0 }], 850).then(() => bort(x));
        spill(kropp, [{ transform: "none" }, { transform: f(9), offset: .3 }, { transform: f(9), offset: .75 }, { transform: "none" }], 850);
      }
      for (const o of ofre.slice(0, 3)) {
        spill(o.el.firstChild, [0, 1, 2, 3, 4].flatMap(() => [{ transform: "translateX(-3%) rotate(-3deg)" }, { transform: "translateX(3%) rotate(3deg)" }]), { duration: 560, delay: 260 });
        const d = legg(o.plass[0], o.plass[1], '<svg viewBox="0 0 100 100"><path d="M82 8c9 13 11 18 11 23a11 11 0 0 1-22 0c0-5 2-10 11-23z" fill="#7fd0ff" stroke="#1c4a6e" stroke-width="3"/></svg>');
        spill(d.firstChild, [{ opacity: 0, transform: "none" }, { opacity: 1, transform: "none", offset: .4 }, { opacity: 0, transform: "translateY(35%)" }], 900).then(() => bort(d));
      }
    },
    rydd() { for (const e of [...ute]) if (!e.classList.contains("tatt")) bort(e); },
    kan: (T, P) => VAAPEN[T][P]
  };
})();
