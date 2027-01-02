// SPILLET: forside, nøtter, trekk, feiring og logger.
const VERSJON = "2.0";
const $ = id => document.getElementById(id);
const ord = t;   // oversetteren fra sprak.js. Her heter den ord, for t er ofte et sjakktrekk
// Tekst som kommer underveis, skrives med en funksjon, så den kan skrives om igjen når språket byttes midt i en nøtt
const skrevet = {};
const skriv = (id, f) => { skrevet[id] = f; $(id).textContent = f(); };
const KAT = [
  { navn: "Første gang", om: "Lær hvordan brikkene går. Samle stjerner!", b: "P" },
  { navn: "Nybegynner", om: "Sett sjakkmatt i ett trekk.", b: "R" },
  { navn: "Lett øvet", om: "Matt i to trekk og enkle gevinster.", b: "B" },
  { navn: "Øvet", om: "Matt i tre trekk og mer taktikk.", b: "N" },
  { navn: "God amatør", om: "Her må du tenke deg godt om.", b: "Q" },
  { navn: "Veldig god amatør", om: "Vanskelige nøtter for den som vil bryne seg.", b: "K" }
];
const NAVN = { K: "konge", Q: "dronning", R: "tårn", B: "løper", N: "springer", P: "bonde" };
const BESTEMT = { K: "Kongen", Q: "Dronningen", R: "Tårnet", B: "Løperen", N: "Springeren", P: "Bonden" };
const GANG = {
  P: "Bonden går én rute rett fram. Fra startplassen kan den gå to. Den tar brikker på skrå framover.",
  R: "Tårnet går så langt det vil rett fram, tilbake og til sidene.",
  B: "Løperen går så langt den vil på skrå. Den blir alltid på samme farge.",
  Q: "Dronningen er sterkest. Den går så langt den vil, både rett og på skrå.",
  K: "Kongen går én rute i alle retninger. Mister du kongen, er partiet tapt.",
  N: "Springeren hopper i en L: to ruter fram og én til siden. Den kan hoppe over andre brikker."
};
// Kode i nøttefila -> råd som vises ved første hint
const RAAD = {
  d: "Se etter en dobbeltsjakk.", k: "Motstanderens konge er innesperret på siste rad.", v: "Kongen er sperret inne av sine egne brikker.",
  a: "Flytt en brikke som står i veien for en annen.", o: "Her lønner det seg å gi bort noe.", g: "Én brikke kan true to på én gang.",
  b: "En brikke er bundet og kan ikke flytte fritt.", s: "To brikker står på samme linje. Tru den fremste.", l: "Lokk bort en brikke som passer på noe.",
  t: "Lokk en brikke til en dårlig rute.", f: "En brikke har ingen trygge ruter å gå til.", h: "En brikke står uten vakt.",
  p: "En bonde kan bli til noe større.", r: "Det beste trekket er et rolig trekk, uten sjakk.", m: "Se etter et trekk som truer kongen."
};

// ---------- LAGRING (bare på denne enheten) ----------
const NOKKEL = "sjakknotter-v1";
const tomt = () => ({ lost: {}, tell: {}, ekstra: {}, dager: { sist: "", rad: 0, best: 0, alle: 0 }, tid: {}, bom: [], siste: [], laer: 0, tema: "skift", vanlig: false, anim: true, kamp: true, lyd: true });
let S = tomt();
try { S = { ...tomt(), ...JSON.parse(localStorage.getItem(NOKKEL) || "{}") }; } catch (e) {}
const lagre = () => { try { localStorage.setItem(NOKKEL, JSON.stringify(S)); } catch (e) {} };
const ro = () => !S.anim || matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- NØTTENE ----------
const N = (window.NOTTER || []).map(t => t.split("\n"));   // én liste per kategori 1–5
const PER = c => Math.floor((N[c - 1] || []).length / 12);
const maaned = () => { const d = new Date(); return Math.max(0, (d.getFullYear() - 2026) * 12 + d.getMonth() - 11); };
const bunke = c => maaned() + (S.ekstra[c] || 0);
const losteNaa = c => S.lost[c + ":" + bunke(c)] || [];
function hentNott(c, g) {
  const [fen, u, vansk, koder] = N[c - 1][g].split("|");
  return { c, g, fen, trekk: u.split(" "), vansk: +vansk, koder };
}

// ---------- LYD ----------
let lydK;
function tone(f, start, len, type = "sine", v = .15, til = f) {
  if (!S.lyd) return;
  try {
    lydK = lydK || new (window.AudioContext || webkitAudioContext)(); if (lydK.state === "suspended") lydK.resume();
    const t = lydK.currentTime + start, o = lydK.createOscillator(), g = lydK.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(til, t + len);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + len);
    o.connect(g).connect(lydK.destination); o.start(t); o.stop(t + len);
  } catch (e) {}
}
const lyd = {
  flytt: P => P === "R" ? (tone(90, 0, .22, "triangle", .3, 60), tone(70, .16, .15, "triangle", .3, 50)) : P === "N" ? (tone(300, 0, .16, "triangle", .15, 620), tone(180, .3, .09, "triangle", .3, 90)) : tone(210, 0, .09, "triangle", .3, 110),
  slag: () => { tone(160, 0, .16, "square", .1, 50); tone(420, .02, .12, "triangle", .15, 130); },
  klang: () => { tone(1900, 0, .22, "triangle", .1, 1500); tone(2750, 0, .14, "square", .03, 2400); },
  dunk: () => tone(130, 0, .16, "triangle", .32, 50),
  bank: () => tone(240, 0, .06, "triangle", .22, 140),
  smell: () => { tone(110, 0, .35, "sawtooth", .13, 30); tone(70, 0, .4, "triangle", .3, 28); },
  svisj: () => tone(500, 0, .18, "sine", .09, 1300),
  trylle: ild => ild ? (tone(90, 0, .45, "sawtooth", .1, 220), tone(160, .05, .4, "square", .04, 70)) : [880, 1109, 1319, 1760].forEach((f, i) => tone(f, i * .06, .22, "sine", .1)),
  kvekk: () => { tone(190, .12, .1, "square", .07, 300); tone(170, .28, .15, "square", .07, 330); },
  sukk: () => tone(420, .05, .5, "sine", .12, 150),
  feil: () => { tone(220, 0, .18, "sawtooth", .06, 160); tone(165, .16, .28, "sawtooth", .06, 110); },
  stjerne: n => { tone(660 + n * 110, 0, .15, "sine", .16); tone(990 + n * 110, .08, .25, "sine", .12); },
  seier: c => { const m = c > 3 ? [392, 523, 659, 784, 659, 784, 1047] : [523, 659, 784, 1047]; m.forEach((f, i) => { tone(f, i * .12, .3, "triangle", .18); tone(f / 2, i * .12, .3, "sine", .1); }); }
};

// ---------- TEMA ----------
let tema = "standard";
function velgTema() {
  if (S.tema !== "skift") return S.tema;
  const mulige = Object.keys(Tema).filter(t => t !== tema && (t !== "vinter" || erVinter));
  return mulige[Math.random() * mulige.length | 0];
}
function brukTema(t) {
  tema = t; const T = Tema[t], r = document.documentElement.style;
  for (const k of ["lys", "mork", "ramme", "bak", "kort", "blekk", "pynt"]) r.setProperty("--" + k, T[k]);
  document.querySelector("meta[name=theme-color]").content = T.bak;
  document.body.classList.toggle("ro", ro());
  Scene.bevegelse(!ro()); Scene.sett(t);
}
const bilde = (p, t = tema) => Brikker.tegn(S.vanlig ? "standard" : t, p, erJul);

// ---------- FORSIDEN ----------
function rydd() { Fest.tom(); Kamp.rydd(); document.querySelectorAll(".ros,.tur").forEach(e => e.remove()); }
function visHjem() {
  kjoring++; rydd(); $("topp").classList.remove("i"); $("spill").hidden = true; $("hjem").hidden = false; $("tilbake").hidden = true; skriv("tittel", () => ord("Sjakknøtter"));
  $("kat").innerHTML = KAT.map((k, c) => {
    const n = c ? losteNaa(c).length : Math.min(36, S.laer), av = c ? PER(c) : 36;
    return `<button data-c="${c}"><span class="b">${bilde(k.b)}</span><span><strong>${ord(k.navn)}</strong><small>${ord(k.om)}</small><div class="maal"><i style="width:${av ? n / av * 100 : 0}%"></i></div><em>${ord(c ? "{0} av {1} løst denne måneden" : "{0} av {1} løst", n, av)}</em></span></button>`;
  }).join("");
}
$("kat").onclick = e => { const b = e.target.closest("button"); if (b) { location.hash = "spill"; aapne(+b.dataset.c); } };

// ---------- SPILLTILSTAND ----------
let kjoring = 0;      // øker for hver ny nøtt, så gamle tidsur ikke forstyrrer
let na = null;        // nøtta som er oppe
let st, brikkeEl = {}, valgt = -1, snudd = false, laast = true, steg = 0, feil = 0, hinter = 0, vist = false, ferdig = false, talt = false, t0 = 0;
let stjerner = new Set(), stjEl = {}, helt = -1, antTrekk = 0;
const vent = ms => new Promise(r => setTimeout(r, ro() ? Math.min(ms, 250) : ms));

const plass = i => { const x = i % 8, y = i >> 3; return snudd ? [7 - x, 7 - y] : [x, y]; };
const pos = q => Array.isArray(q) ? q : plass(q);   // rutenummer, eller en plass midt mellom ruter
const css = i => { const [x, y] = pos(i); return `translate(${x * 100}%,${y * 100}%)`; };
function lagRuter() {
  $("ruter").innerHTML = Array.from({ length: 64 }, (_, v) => {
    const i = snudd ? 63 - v : v, m = ((i % 8) + (i >> 3)) % 2, r = Sjakk.rute(i);
    return `<button class="${m ? "m" : ""}" data-i="${i}">${v % 8 === 0 ? `<span class="t">${r[1]}</span>` : ""}${v > 55 ? `<span class="bo">${r[0]}</span>` : ""}</button>`;
  }).join("");
}
const ruteEl = i => $("ruter").children[snudd ? 63 - i : i];
function lagBrikke(i, p) {
  const e = document.createElement("div"); e.className = "br"; e.style.cssText = `transform:${css(i)};--v:${-Math.random() * 5}s`; e.innerHTML = bilde(p); $("brett").append(e); return e;
}
function tegnAlt() {
  document.querySelectorAll(".br,.stj,.velg").forEach(e => e.remove()); brikkeEl = {}; stjEl = {};
  st.b.forEach((p, i) => { if (p) brikkeEl[i] = lagBrikke(i, p); });
  for (const i of stjerner) if (!st.b[i]) {
    const e = document.createElement("div"); e.className = "stj"; e.style.transform = css(i);
    e.innerHTML = `<svg viewBox="0 0 24 24"><path d="M12 1.500l3.200 6.800 7.300.9-5.400 5.100 1.400 7.400L12 18l-6.500 3.700 1.400-7.400L1.500 9.200l7.300-.9z" fill="#ffd23f" stroke="#a86400" stroke-width="1.500" stroke-linejoin="round"/></svg>`;
    $("brett").append(e); stjEl[i] = e;
  } else ruteEl(i).classList.add("maalrute");
  merk();
}
function merk() {
  st.b.forEach((p, i) => ruteEl(i).setAttribute("aria-label", Sjakk.rute(i) + (p ? `, ${ord(Sjakk.erHvit(p) ? "hvit" : "svart")} ${ord(NAVN[p.toUpperCase()])}` : stjerner.has(i) ? ord(", stjerne") : ord(", tom"))));
  const k = st.b.indexOf(st.hvit ? "K" : "k");
  Object.entries(brikkeEl).forEach(([i, e]) => e.classList.toggle("sj", na.c > 0 && +i === k && Sjakk.iSjakk(st)));
}
const rens = (...k) => { for (const e of $("ruter").children) e.classList.remove(...k); };
// tekst: norsk tekst som oversettes, eller en funksjon når den har tall eller navn i seg
function meld(tekst, type = "") { skriv("meld", typeof tekst === "function" ? tekst : () => ord(tekst)); $("meld").className = "meld " + type; }
const midt = i => { const r = ruteEl(i).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

// ---------- ANIMERTE TREKK: hver brikketype beveger seg på sin måte ----------
async function animer(e, fra, til, P) {
  e.style.transform = css(til);
  if (ro()) return;
  const [ax, ay] = pos(fra), [bx, by] = pos(til), lengde = Math.max(Math.abs(bx - ax), Math.abs(by - ay)), k = [], n = 24;
  const tid = { N: 560, R: 300 + lengde * 75, B: 280 + lengde * 60, Q: 330 + lengde * 45, K: 620, P: 260 + lengde * 170 }[P];
  for (let i = 0; i <= n; i++) {
    const u = i / n, f = u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2, s = Math.sin(Math.PI * u);
    let x = ax + (bx - ax) * f, y = ay + (by - ay) * f, r = 0, z = 1;
    if (P === "N") { y -= s * .9; z = 1 + s * .3; r = Math.sin(u * 6.28) * -14; }             // hopper i bue
    if (P === "R") { r = Math.sin(u * 40) * 2.5 * s; y += Math.sin(u * 50) * .025 * s; }       // ruller tungt og rister
    if (P === "B") { r = s * 13 * Math.sign(bx - ax || 1); z = 1 + s * .08; }                  // glir og heller
    if (P === "Q") { z = 1 + s * .22; r = Math.sin(u * 6.28) * 10; }                           // feier av gårde
    if (P === "K") { r = Math.sin(u * 12.56) * 7; y -= Math.abs(Math.sin(u * 6.28)) * .06; }   // vagger verdig
    if (P === "P") { y -= Math.abs(Math.sin(u * Math.PI * 2 * lengde)) * .12; r = Math.sin(u * 6.28 * lengde) * 6; } // tripper
    k.push({ transform: `translate(${x * 100}%,${y * 100}%) rotate(${r}deg) scale(${z})` });
  }
  e.classList.add("over");
  let spor; if (P === "Q") spor = setInterval(() => { const q = e.getBoundingClientRect(); Fest.puff(q.left + q.width / 2, q.top + q.height * .7, tema, 3); }, 55);
  await e.animate(k, { duration: tid }).finished.catch(() => {});
  clearInterval(spor); e.classList.remove("over");
  if (P === "R") $("brett").animate([{ transform: "none" }, { transform: "translateY(3px)" }, { transform: "none" }], 130);
}

async function utfor(t, dratt = false) {
  const kj = kjoring, p = st.b[t.fra], P = p.toUpperCase(), e = brikkeEl[t.fra], passant = P === "P" && t.til === st.ep;
  const tatt = passant ? t.til + (Sjakk.erHvit(p) ? 8 : -8) : t.til, off = tatt !== t.fra ? brikkeEl[tatt] : null;
  const ny = Sjakk.flytt(st, t), p0 = st.b[tatt];
  rens("sist", "valgt", "kan", "tar", "hint"); ruteEl(t.fra).classList.add("sist"); ruteEl(t.til).classList.add("sist");
  delete brikkeEl[t.fra]; if (off) delete brikkeEl[tatt]; brikkeEl[t.til] = e;
  const rokade = P === "K" && Math.abs(t.til - t.fra) === 2;
  if (rokade) { const h = t.til > t.fra, f = h ? t.til + 1 : t.til - 2, m = h ? t.til - 1 : t.til + 1, r = brikkeEl[f]; delete brikkeEl[f]; brikkeEl[m] = r; setTimeout(() => animer(r, f, m, "R"), 200); }
  st = ny; lyd.flytt(P);
  Kamp.rydd();
  const kamp = off && S.kamp && !ro();
  if (kamp) {
    // Gå nesten fram, spill kampscenen, og gå så inn på ruten
    const a = plass(t.fra), b = plass(tatt), l = Math.hypot(b[0] - a[0], b[1] - a[1]), g = Math.min(l, Kamp.rygge(tema, P)) / l;
    const nar = passant ? plass(t.til) : [b[0] + (a[0] - b[0]) * g, b[1] + (a[1] - b[1]) * g], V = p0.toUpperCase();
    if (dratt) e.style.transform = css(nar); else if (g < .99) await animer(e, t.fra, nar, P);
    if (kj !== kjoring) return false;
    await Kamp.angrip(e, off, nar, b, P, V, tema);
    if (kj !== kjoring) return false;
    const til = css(t.til), na0 = css(nar); e.style.transform = til;
    await e.animate([{ transform: na0 }, { transform: til }], { duration: 190, easing: "ease-out" }).finished.catch(() => {});
  } else if (dratt) e.style.transform = css(t.til); else await animer(e, t.fra, t.til, P);
  if (kj !== kjoring) return false;
  if (off && !kamp) {
    off.remove(); lyd.slag(); if (!ro()) { Fest.puff(...midt(tatt), tema, 18); }
  }
  if (t.blir) { e.innerHTML = bilde(st.b[t.til]); if (!ro()) Fest.puff(...midt(t.til), tema, 26); }
  merk(); if (na.c) visTrussel(t.til); return true;
}
// Brikken som nettopp flyttet, gjør en gest mot dem den nå kan ta
function visTrussel(i) {
  if (!S.kamp || ro() || Sjakk.matt(st)) return;
  const verdi = p => "PNBRQK".indexOf(p.toUpperCase()), p = st.b[i];
  const ofre = [...new Set(Sjakk.trekk({ ...st, hvit: Sjakk.erHvit(p), ep: -1 }, i).map(t => t.til))].filter(q => st.b[q]).sort((a, b) => verdi(st.b[b]) - verdi(st.b[a]));
  if (ofre.length) Kamp.tru(brikkeEl[i], plass(i), ofre.map(q => ({ plass: plass(q), el: brikkeEl[q] })), p.toUpperCase(), tema);
}

// ---------- VANLIGE NØTTER ----------
async function start(c, g, omigjen = false) {
  const kj = ++kjoring; rydd(); $("topp").classList.add("i");
  if (!omigjen) { brukTema(velgTema()); feil = 0; hinter = 0; vist = false; talt = false; }
  na = c ? hentNott(c, g) : leksjon(g);
  valgt = -1; steg = 0; ferdig = false; laast = true; antTrekk = 0;
  $("hjem").hidden = true; $("spill").hidden = false; $("tilbake").hidden = false; skriv("tittel", () => ord(KAT[c].navn));
  $("neste").hidden = true; $("hint").hidden = $("los").hidden = $("om").hidden = false;
  skriv("fram", () => ord("Hopp over ›")); skriv("neste", () => ord("Neste nøtt"));
  st = Sjakk.les(na.fen); 
  if (!c) return startLeksjon();
  stjerner = new Set(); snudd = st.hvit;       // motstanderen flytter først, og du har den andre fargen
  lagRuter(); tegnAlt();
  const svart = st.hvit, vansk = na.vansk, n = Math.ceil((na.trekk.length - 1) / 2), M = /M/.test(na.koder);
  $("side").className = st.hvit ? "s" : "";
  const maal = M ? svart ? "Svart setter matt i {0} trekk" : "Hvit setter matt i {0} trekk" : /u/.test(na.koder) ? svart ? "Svart redder uavgjort" : "Hvit redder uavgjort"
    : /p/.test(na.koder) ? svart ? "Svart finner beste trekk" : "Hvit finner beste trekk" : svart ? "Svart vinner en fordel" : "Hvit vinner en fordel";
  skriv("maal", () => ord(maal, n));
  skriv("under", () => ord(svart ? "Du har svart." : "Du har hvit.") + (M ? "" : " " + (n === 1 ? ord("Ett trekk.") : ord("{0} trekk.", n))) + " " + ord("Vanskegrad {0}.", vansk));
  const nr = g % PER(c) + 1; if (na.ekstern) skriv("hvor", () => ord("Fra listen")); else skriv("hvor", () => ord("Nøtt {0} av {1}", nr, PER(c)));
  meld("Se hva motstanderen gjør …");
  await vent(650); if (kj !== kjoring) return;
  if (!await utfor(Sjakk.lesTrekk(na.trekk[0]))) return;
  steg = 1; laast = false; if (!omigjen) t0 = Date.now(); meld("Din tur!");
}
async function provTrekk(t, dratt) {
  if (!na.c) return leksjonTrekk(t, dratt);
  const u = Sjakk.rute(t.fra) + Sjakk.rute(t.til) + t.blir, kj = kjoring, etter = Sjakk.flytt(st, t);
  const matt = Sjakk.matt(etter);
  if (u !== na.trekk[steg] && !matt) {
    // Feil trekk: brikken går dit, og så tilbake igjen
    laast = true; feil++; if (feil === 1) leggBom();
    const e = brikkeEl[t.fra], P = st.b[t.fra].toUpperCase(); rens("valgt", "kan", "tar", "hint"); valgt = -1;
    if (!dratt) await animer(e, t.fra, t.til, P);
    if (kj !== kjoring) return;
    lyd.feil(); meld(["Ikke helt. Prøv igjen!", "Nei, det finnes et bedre trekk.", "God tanke, men ikke den.", "Nesten? Se en gang til."][Math.random() * 4 | 0], "feil");
    await vent(420); if (kj !== kjoring) return;
    e.style.transform = css(t.fra); if (!ro()) await e.animate([{ transform: css(t.til) }, { transform: css(t.fra) }], { duration: 260, easing: "ease-out" }).finished.catch(() => {});
    if (kj === kjoring) laast = false;
    return;
  }
  laast = true; valgt = -1;
  if (!await utfor(t, dratt)) return;
  steg++; hintTrinn = 0;
  if (matt || steg >= na.trekk.length) return seier();
  meld("Riktig! Fortsett …", "bra");
  await vent(S.kamp ? 850 : 420); if (kj !== kjoring) return;
  if (!await utfor(Sjakk.lesTrekk(na.trekk[steg]))) return;
  steg++; laast = false; meld("Din tur igjen!");
}

// ---------- SEIER ----------
function dagensDato(d = new Date()) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
function tellDag() {
  const i = dagensDato(), g = new Date(); g.setDate(g.getDate() - 1); const D = S.dager;
  if (D.sist === i) return; D.rad = D.sist === dagensDato(g) ? D.rad + 1 : 1; D.best = Math.max(D.best, D.rad); D.alle++; D.sist = i;
}
function leggBom() { const k = na.c + ":" + na.g; if (!S.bom.includes(k)) { S.bom.unshift(k); S.bom.length = Math.min(S.bom.length, 100); lagre(); } }
function seier() {
  ferdig = true; const sek = Math.max(1, Math.round((Date.now() - t0) / 1000)), { c, g } = na;
  if (!vist && !talt) {   // en nøtt telles bare én gang, selv om du spiller den om igjen
    talt = true;
    const T = S.tell[c] = S.tell[c] || { l: 0, u: 0, f: 0 };
    T.l++; if (!hinter) T.u++; if (!hinter && !feil) T.f++;
    if (c) {
      if (!na.ekstern) { const k = c + ":" + bunke(c); (S.lost[k] = S.lost[k] || []).includes(g % PER(c)) || S.lost[k].push(g % PER(c)); }
      if (!hinter && !feil && !(S.tid[c] <= sek)) S.tid[c] = sek;
      if (na.ekstern && !hinter && !feil) S.bom = S.bom.filter(k => k !== c + ":" + g);
    } else S.laer = Math.max(S.laer, g + 1);
    S.siste.unshift({ c, g, t: sek, h: hinter, m: feil, d: Date.now() }); S.siste.length = Math.min(S.siste.length, 60);
    tellDag(); lagre();
  }
  $("neste").hidden = false; $("hint").hidden = $("los").hidden = true; skriv("fram", () => ord("Neste ›"));
  if (vist) return meld("Slik løses den. Du finner den igjen under «Prøv igjen» i loggen.");
  const matt = c && Sjakk.matt(st), ros = Tema[tema].ros;
  const rett = !hinter && !feil, faerrest = antTrekk <= na.minst, minst = na.minst;
  meld(() => c ? ord(matt ? "Sjakkmatt!" : "Løst!") + (rett ? " " + ord("På første forsøk.") : "") : ord("Alle stjernene!") + " " + (faerrest ? ord("Færrest mulig trekk.") : ord("Det kan gjøres på {0} trekk.", minst)), "bra");
  if (matt) velt(st.b.indexOf(st.hvit ? "K" : "k"));
  lyd.seier(c); feir(c, ord(ros[Math.random() * ros.length | 0]));
}
function velt(i) { const e = brikkeEl[i]; if (!e) return; e.classList.remove("sj"); const s = e.firstChild; s.style.transformOrigin = "75% 92%"; s.style.transform = "rotate(82deg)"; if (!ro()) s.animate([{ transform: "none" }, { transform: "rotate(-9deg)" }, { transform: "rotate(92deg)", offset: .75 }, { transform: "rotate(82deg)" }], { duration: 800, easing: "ease-in" }); }
// Fire slags feiring. Vanskelige nøtter får flere på én gang.
const FEIR = [
  s => Fest.regn(tema, 60 + s * 30),
  s => Fest.fyr(tema, 2 + s),
  () => { // en rytter farer over skjermen
    const e = document.createElement("div"); e.className = "tur"; e.innerHTML = bilde("N"); document.body.append(e);
    const k = []; for (let i = 0; i <= 40; i++) k.push({ transform: `translate(${105 - i * 4}vw,${-Math.abs(Math.sin(i * .5)) * 80}px) rotate(${Math.sin(i) * 7}deg)` });
    const spor = setInterval(() => { const q = e.getBoundingClientRect(); Fest.puff(q.right - 20, q.bottom - 30, tema, 5); }, 90);
    e.animate(k, 2900).finished.finally(() => { clearInterval(spor); e.remove(); });
  },
  () => { // dine egne brikker danser
    const hv = !snudd; Object.entries(brikkeEl).forEach(([i, e]) => { if (Sjakk.erHvit(st.b[i]) === hv) e.firstChild.animate([{ transform: "none" }, { transform: "translateY(-34%) rotate(-12deg)" }, { transform: "none" }, { transform: "translateY(-34%) rotate(12deg)" }, { transform: "none" }], { duration: 780, delay: plass(+i)[0] * 90, iterations: 2 }); });
  }
];
let sistFeir = -1;
function feir(c, tekst) {
  if (ro()) return;
  const e = document.createElement("div"); e.className = "ros"; e.textContent = tekst; document.body.append(e);
  const m = "translate(-50%,-50%)";
  e.animate([{ opacity: 0, transform: m + " scale(.3) rotate(-8deg)" }, { opacity: 1, transform: m + " scale(1.12)", offset: .14 }, { transform: m, offset: .22 }, { opacity: 1, transform: m, offset: .78 }, { opacity: 0, transform: "translate(-50%,-90%)" }], 2300).finished.finally(() => e.remove());
  const rekke = [0, 1, 2, 3].filter(i => i !== sistFeir).sort(() => Math.random() - .5).slice(0, c >= 4 ? 3 : c >= 2 ? 2 : 1);
  sistFeir = rekke[0]; rekke.forEach(i => FEIR[i](c));
}

// ---------- HINT OG LØSNING ----------
let hintTrinn = 0;
$("hint").onclick = () => {
  if (laast) return; hinter++; rens("hint");
  const t = na.c ? Sjakk.lesTrekk(na.trekk[steg]) : besteVei()?.[0];
  if (!t) return meld("Herfra går det ikke. Trykk «Start på nytt».", "feil");
  ruteEl(t.fra).classList.add("hint"); const P = st.b[t.fra].toUpperCase();
  if (hintTrinn++) { ruteEl(t.til).classList.add("hint"); meld(() => ord("{0} skal til {1}.", ord(BESTEMT[P]), Sjakk.rute(t.til))); }
  else { const k = [...(na.koder || "")].find(k => RAAD[k]); const raad = k ? RAAD[k] : /M/.test(na.koder) ? RAAD.m : "Se etter sjakker og slag."; meld(na.c ? () => ord(raad) + " " + ord("Bruk {0}.", ord(BESTEMT[P]).toLowerCase()) : "Se på rutene som lyser."); if (!na.c) ruteEl(t.til).classList.add("hint"); }
};
$("los").onclick = async () => {
  if (laast) return; vist = true; laast = true; const kj = kjoring; if (na.c) leggBom(); meld("Følg med …");
  if (!na.c) { for (const t of besteVei() || []) { if (kj !== kjoring) return; if (!await leksjonFlytt(t)) return; await vent(250); } if (kj === kjoring) { if (stjerner.size) { meld("Trykk «Start på nytt» først.", "feil"); laast = false; vist = false; } else { ferdig = true; $("neste").hidden = false; $("hint").hidden = $("los").hidden = true; meld("Slik kan det gjøres."); } } return; }
  while (steg < na.trekk.length) { if (!await utfor(Sjakk.lesTrekk(na.trekk[steg++]))) return; await vent(S.kamp ? 900 : 600); if (kj !== kjoring) return; }
  seier();
};
$("om").onclick = () => { hintTrinn = 0; const e = na.ekstern; start(na.c, na.g, true); if (na) na.ekstern = e; if (e) skriv("hvor", () => ord("Fra listen")); };

// ---------- FØRSTE GANG: samle stjerner ----------
function tilfeldig(fro) { let a = fro * 7919 + 13; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const REKKE = ["R", "B", "Q", "K", "N", "P"];
function leksjon(g) {
  const P = REKKE[Math.floor(g / 6) % 6], trinn = g % 6;
  for (let forsok = 0; ; forsok++) {
    const r = tilfeldig(g * 100 + forsok), b = Array(64).fill(""), til = n => r() * n | 0;
    let i = P === "P" ? 48 + til(8) : til(64); b[i] = P; const start0 = i, maal = new Set(), gaatt = new Set([i]);
    if (trinn > 2 && P !== "P") for (let k = 0; k < trinn * 2; k++) { const q = til(64); if (!b[q] && q > 7 && q < 56) { b[q] = "P"; gaatt.add(q); } }
    const ant = P === "P" ? Math.min(4, 2 + (trinn >> 1)) : [1, 2, 2, 3, 3, 4][trinn], fi = b.slice(); let s = { b: b.slice(), hvit: true, rok: "-", ep: -1 };
    for (let k = 0; k < ant * 3 && maal.size < ant; k++) {
      if (P === "P" && r() < .55) { const x = i % 8, d = x === 0 ? 1 : x === 7 ? -1 : r() < .5 ? -1 : 1, m = i - 8 + d; if (m >= 8 && !s.b[m]) { s.b[m] = "p"; fi[m] = "p"; s = lett(s, { fra: i, til: m, blir: "" }); i = m; maal.add(m); gaatt.add(m); continue; } }
      const v = Sjakk.trekk(s, i).filter(t => !gaatt.has(t.til) && t.til > (P === "P" ? 7 : -1)); if (!v.length) break;
      const t = v[til(v.length)]; s = lett(s, t); i = t.til; gaatt.add(i); if (P === "P" || r() < .75) maal.add(i);
    }
    if (maal.size < ant) continue;
    const n = { c: 0, g, P, b: fi, maal: [...maal], helt: start0, koder: "" };
    const vei = sok({ b: fi, hvit: true, rok: "-", ep: -1 }, start0, new Set(maal)); if (!vei) continue;
    n.minst = vei.length; n.fen = "8/8/8/8/8/8/8/8 w - -"; return n;
  }
}
const lett = (s, t) => ({ ...Sjakk.flytt(s, t), hvit: true, ep: -1 });
// Finner korteste vei til alle stjernene
function sok(s, fra, maal) {
  const ko = [{ s, i: fra, m: [...maal].sort(), v: [] }], sett = new Set();
  while (ko.length) {
    const q = ko.shift(); if (!q.m.length) return q.v; if (q.v.length > 14) return null;
    for (const t of Sjakk.trekk(q.s, q.i)) { if (t.blir && t.blir !== "q") continue; const m = q.m.filter(x => x !== t.til), k = t.til + ":" + m; if (sett.has(k) || q.s.b[t.til] && !q.m.includes(t.til)) continue; sett.add(k); ko.push({ s: lett(q.s, t), i: t.til, m, v: [...q.v, t] }); }
  }
  return null;
}
const besteVei = () => sok(st, helt, stjerner);
function startLeksjon() {
  st = { b: na.b.slice(), hvit: true, rok: "-", ep: -1 }; stjerner = new Set(na.maal); helt = na.helt; snudd = false;
  lagRuter(); tegnAlt(); t0 = Date.now(); laast = false; $("side").className = "";
  const slag = na.b.includes("p");
  const ant = stjerner.size, { P, g } = na;
  skriv("maal", () => slag ? ord("Samle stjernene og ta brikkene") : ant > 1 ? ord("Samle {0} stjerner", ant) : ord("Ta stjernen"));
  skriv("under", () => ord(GANG[P])); skriv("hvor", () => ord("Oppgave {0}", g + 1)); skriv("neste", () => ord("Neste oppgave"));
  meld(() => ord("Flytt {0}!", ord(BESTEMT[P]).toLowerCase()));
}
async function leksjonFlytt(t, dratt) {
  const kj = kjoring; if (t.blir) t = { ...t, blir: "q" };
  if (!await utfor(t, dratt) || kj !== kjoring) return false;
  st = { ...st, hvit: true, ep: -1 }; helt = t.til; antTrekk++;
  if (stjerner.delete(t.til)) { lyd.stjerne(na.maal.length - stjerner.size); if (stjEl[t.til]) { stjEl[t.til].remove(); delete stjEl[t.til]; } if (!ro()) Fest.puff(...midt(t.til), tema, 14); }
  merk(); return true;
}
async function leksjonTrekk(t, dratt) {
  laast = true; valgt = -1; if (!await leksjonFlytt(t, dratt)) return;
  if (!stjerner.size) return seier();
  laast = false; if (!besteVei()) { feil++; lyd.feil(); return meld("Nå kommer du ikke fram til resten. Trykk «Start på nytt».", "feil"); }
  const igjen = stjerner.size; meld(() => ord("{0} igjen!", igjen));
}

// ---------- TRYKK OG DRA ----------
const egen = i => { const p = st.b[i]; return p && Sjakk.erHvit(p) === st.hvit && (na.c || i === helt); };
let mulige = [];
function velg(i) {
  valgt = i; rens("valgt", "kan", "tar"); ruteEl(i).classList.add("valgt");
  mulige = Sjakk.trekk(st, i);
  for (const t of mulige) ruteEl(t.til).classList.add("kan", ...(st.b[t.til] || t.til === st.ep && st.b[i].toUpperCase() === "P" ? ["tar"] : []));
}
function tilRute(i, dratt) {
  const v = mulige.filter(t => t.til === i);
  if (!v.length) { if (dratt) brikkeEl[valgt].style.transform = css(valgt); if (i !== valgt) meld("Dit kan ikke den brikken gå. Se etter prikkene."); return; }
  if (v.length > 1 && na.c) { // bonden er framme: velg ny brikke
    const d = document.createElement("div"); d.className = "velg"; const hv = st.hvit, fra = valgt;
    d.innerHTML = v.map((t, k) => `<button data-k="${k}" aria-label="${ord(NAVN[t.blir.toUpperCase()])}">${bilde(hv ? t.blir.toUpperCase() : t.blir)}</button>`).join("");
    d.onclick = e => { e.stopPropagation(); const b = e.target.closest("button"); d.remove(); if (b) provTrekk(v[b.dataset.k], dratt); else if (dratt) brikkeEl[fra].style.transform = css(fra); };
    $("brett").append(d); return;
  }
  provTrekk(v[0], dratt);
}
let dra = null, sperrKlikk = false;
$("ruter").addEventListener("pointerdown", e => {
  const b = e.target.closest("button"); sperrKlikk = false; if (!b || laast || ferdig) return; const i = +b.dataset.i;
  if (egen(i)) { const var0 = valgt === i; velg(i); dra = { i, x: e.clientX, y: e.clientY, paa: false, var0, id: e.pointerId }; sperrKlikk = true; }
});
addEventListener("pointermove", e => {
  if (!dra || e.pointerId !== dra.id) return; const el = brikkeEl[dra.i]; if (!el) return void (dra = null);
  if (!dra.paa && Math.hypot(e.clientX - dra.x, e.clientY - dra.y) > 8) { dra.paa = true; el.classList.add("dra"); }
  if (dra.paa) { const r = $("ruter").getBoundingClientRect(), s = r.width / 8; el.style.transform = `translate(${e.clientX - r.left - s / 2}px,${e.clientY - r.top - s / 2}px)`; }
});
function slipp(e, avbrutt) {
  if (!dra || e.pointerId !== dra.id) return; const d = dra, el = brikkeEl[d.i]; dra = null; if (!el) return; el.classList.remove("dra");
  if (!d.paa) { if (d.var0) { valgt = -1; rens("valgt", "kan", "tar"); } return; }
  const r = $("ruter").getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / r.width * 8), y = Math.floor((e.clientY - r.top) / r.height * 8);
  if (avbrutt || x < 0 || y < 0 || x > 7 || y > 7) { el.style.transform = css(d.i); return; }
  const v = y * 8 + x; tilRute(snudd ? 63 - v : v, true);
}
addEventListener("pointerup", e => slipp(e)); addEventListener("pointercancel", e => slipp(e, true));
$("ruter").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b || laast || ferdig) return; if (sperrKlikk && e.detail) { sperrKlikk = false; return; } const i = +b.dataset.i;
  if (valgt === i) { valgt = -1; rens("valgt", "kan", "tar"); } else if (egen(i)) velg(i); else if (valgt >= 0) tilRute(i, false); else meld(st.b[i] ? "Det er ikke din brikke." : "Trykk på en av dine egne brikker først.");
});
$("ruter").addEventListener("keydown", e => {
  const d = { ArrowUp: -8, ArrowDown: 8, ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!d) return; e.preventDefault();
  const l = $("ruter").children, k = [...l].indexOf(e.target) + d; l[k]?.focus();
});

// ---------- BLA MELLOM NØTTER ----------
function aapne(c) { hintTrinn = 0; if (!c) return start(0, S.laer); nesteUloest(c, -1); }
function nesteUloest(c, etter) {
  const n = PER(c), l = losteNaa(c); hintTrinn = 0;
  for (let k = 1; k <= n; k++) { const i = (etter + k + n) % n; if (!l.includes(i)) return start(c, (bunke(c) % 12) * n + i); }
  // Alt er løst: hent neste bunke
  S.ekstra[c] = (S.ekstra[c] || 0) + 1; lagre(); start(c, (bunke(c) % 12) * n); const under = skrevet.under; skriv("under", () => under() + " " + ord("Du løste hele bunken, så her er en ny!"));
}
const etterNaa = () => na.c ? (na.ekstern ? -1 : na.g % PER(na.c)) : na.g;
$("neste").onclick = $("fram").onclick = () => na.c ? nesteUloest(na.c, etterNaa()) : (hintTrinn = 0, start(0, na.g + 1));
$("forr").onclick = () => { hintTrinn = 0; if (!na.c) return start(0, Math.max(0, na.g - 1)); const n = PER(na.c); start(na.c, (bunke(na.c) % 12) * n + (na.ekstern ? 0 : (na.g % n + n - 1) % n)); };
$("tilbake").onclick = () => { if (location.hash) history.back(); else visHjem(); };
addEventListener("hashchange", () => { if (sprakFraAdressen()) { visAlt(); if ($("spill").hidden) return; return history.back(); } if (!location.hash) visHjem(); else if (!$("hjem").hidden) na ? start(na.c, na.g) : history.back(); });

// ---------- TEMA OG INNSTILLINGER ----------
function visTema() {
  const kn = (id, navn, ty, inn, bak) => `<button data-t="${id}" aria-pressed="${S.tema === id}" style="background:${bak}">${inn}${ord(navn)}</button>`;
  $("temaI").innerHTML = `<p>${ord(S.tema === "skift" ? "Temaet skifter for hver nøtt." : "Temaet er låst.")} ${ord("Trykk for å velge.")}</p><div class="temaer">` +
    kn("skift", "Skift hver gang", "", `<span class="to mix" style="aspect-ratio:2"><svg viewBox="0 0 24 24" style="width:44px;height:44px" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h4l10 10h4M18 14l3 3-3 3M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3"/></svg></span>`, "#3a3550") +
    Object.entries(Tema).map(([id, T]) => kn(id, T.navn, T.ty, `<span class="to"><span style="background:${T.lys}">${Brikker.tegn(id, "K", erJul)}</span><span style="background:${T.mork}">${Brikker.tegn(id, "n", erJul)}</span></span>`, T.ramme)).join("") + `</div>` +
    [["vanlig", "Vanlige brikker i alle temaer"], ["anim", "Animasjon og feiring"], ["kamp", "Brikkene truer og angriper"], ["lyd", "Lyd"]].map(([k, navn]) => `<label class="valg">${ord(navn)}<input type="checkbox" data-k="${k}" ${S[k] ? "checked" : ""}></label>`).join("") +
    (erVinter ? "" : `<p>${ord("Vintertemaet er bare med i skiftet fra november til februar, men du kan låse det når som helst.")}</p>`);
}
function friskOpp() { if ($("spill").hidden) visHjem(); else for (const [i, e] of Object.entries(brikkeEl)) e.innerHTML = bilde(st.b[i]); }
$("temaI").onclick = e => { const b = e.target.closest("[data-t]"); if (!b) return; S.tema = b.dataset.t; lagre(); brukTema(velgTema()); friskOpp(); visTema(); };
$("temaI").onchange = e => { S[e.target.dataset.k] = e.target.checked; lagre(); brukTema(tema); friskOpp(); };

// ---------- LOGGEN ----------
let fane = "lost";
const kl = s => s < 60 ? `${s} s` : s < 3600 ? `${s / 60 | 0} min ${s % 60} s` : `${s / 3600 | 0} ${ord("t")} ${s % 3600 / 60 | 0} min`;
const NULL = {
  lost: ["Nullstill løste nøtter", () => { S.lost = {}; S.tell = {}; S.ekstra = {}; S.laer = 0; }], dager: ["Nullstill dager på rad", () => { S.dager = tomt().dager; }],
  tid: ["Nullstill beste tider", () => { S.tid = {}; }], bom: ["Tøm listen", () => { S.bom = []; }], siste: ["Tøm siste nøtter", () => { S.siste = []; }]
};
function visLogg() {
  document.querySelectorAll("[data-l]").forEach(b => b.setAttribute("aria-selected", b.dataset.l === fane));
  const D = S.dager, g = new Date(); g.setDate(g.getDate() - 1); const rad = [dagensDato(), dagensDato(g)].includes(D.sist) ? D.rad : 0;
  $("loggI").innerHTML = {
    lost: () => { const s = Object.values(S.tell).reduce((a, t) => a + t.l, 0); return `<div class="tall"><div><b>${s}</b>${ord("løst i alt")}</div><div><b>${Object.values(S.tell).reduce((a, t) => a + t.f, 0)}</b>${ord("på første forsøk")}</div></div><table><tr><th>${ord("Kategori")}</th><th>${ord("Løst")}</th><th>${ord("Uten hint")}</th><th>${ord("Første forsøk")}</th></tr>${KAT.map((k, c) => { const t = S.tell[c] || { l: 0, u: 0, f: 0 }; return `<tr><td>${ord(k.navn)}</td><td>${t.l}</td><td>${t.u}</td><td>${t.f}</td></tr>`; }).join("")}</table>`; },
    dager: () => `<div class="tall"><div><b>${rad}</b>${ord("dager på rad nå")}</div><div><b>${D.best}</b>${ord("lengste rekke")}</div><div><b>${D.alle}</b>${ord("dager spilt i alt")}</div></div><p>${ord("Løs minst én nøtt hver dag for å holde rekken i live.")}</p>`,
    tid: () => `<p>${ord("Raskeste løsning på første forsøk uten hint.")}</p><table><tr><th>${ord("Kategori")}</th><th>${ord("Beste tid")}</th></tr>${KAT.slice(1).map((k, i) => `<tr><td>${ord(k.navn)}</td><td>${S.tid[i + 1] ? kl(S.tid[i + 1]) : "–"}</td></tr>`).join("")}</table>`,
    bom: () => S.bom.length ? `<p>${ord("Nøtter du bommet på. Klarer du en på første forsøk, forsvinner den fra listen.")}</p>` + S.bom.map(k => { const [c, g] = k.split(":"); return N[c - 1]?.[g] ? `<button class="rad" data-bom="${k}"><span>${ord(KAT[c].navn)}</span><span>${ord("vanskegrad {0} ›", N[c - 1][g].split("|")[2])}</span></button>` : ""; }).join("") : `<p>${ord("Listen er tom. Nøtter du bommer på, havner her så du kan prøve dem igjen.")}</p>`,
    siste: () => S.siste.length ? S.siste.map(q => `<div class="rad"><span>${ord(KAT[q.c].navn)}</span><span>${new Date(q.d).toLocaleDateString(SPRAK === "sv" ? "sv-SE" : "nb-NO", { day: "numeric", month: "short" })} · ${kl(q.t)}${q.h ? " · " + ord("hint") : ""}${q.m ? " · " + ord("{0} bom", q.m) : ""}</span></div>`).join("") : `<p>${ord("Ingen nøtter løst ennå.")}</p>`
  }[fane]() + `<button class="null" data-null="${fane}">${ord(NULL[fane][0])}</button> <button class="null" data-null="alt">${ord("Nullstill alle logger")}</button>`;
}
$("loggI").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.bom) { const [c, g] = b.dataset.bom.split(":").map(Number); $("loggD").close(); if (!location.hash) location.hash = "spill"; hintTrinn = 0; start(c, g); na.ekstern = true; skriv("hvor", () => ord("Fra listen")); return; }
  if (!b.classList.contains("sik")) { b.classList.add("sik"); b.textContent = ord("Sikker? Trykk igjen"); return; }
  if (b.dataset.null === "alt") Object.values(NULL).forEach(n => n[1]()); else NULL[b.dataset.null][1]();
  lagre(); visLogg(); if ($("spill").hidden) visHjem();
};
document.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { fane = b.dataset.l; visLogg(); });

// ---------- HJELP ----------
let hjelpNaa = "spill";
function visHjelp(f = "spill") {
  hjelpNaa = f;
  $("gang").innerHTML = "KQRBNP".split("").map(P => `<div class="gang">${bilde(P)}<div><b>${ord(NAVN[P])[0].toUpperCase() + ord(NAVN[P]).slice(1)}.</b> ${ord(GANG[P])}</div></div>`).join("");
  document.querySelectorAll("[data-h]").forEach(b => b.setAttribute("aria-selected", b.dataset.h === f)); document.querySelectorAll("[data-p]").forEach(p => p.hidden = p.dataset.p !== f);
}
document.querySelectorAll("[data-h]").forEach(b => b.onclick = () => visHjelp(b.dataset.h));
for (const [k, d, f] of [["temaK", "temaD", visTema], ["loggK", "loggD", visLogg], ["hjelpK", "hjelpD", () => visHjelp()]]) $(k).onclick = () => { f(); $(d).showModal(); };
document.querySelectorAll("dialog").forEach(d => { d.querySelector(".x").onclick = () => d.close(); d.addEventListener("click", e => { if (e.target === d) d.close(); }); });

// ---------- TILBAKEMELDING ----------
// ---------- Tommel opp ----------
// Bare programnavnet sendes. Nettleseren husker at tommelen er gitt, og et nytt trykk tar den tilbake.
const TOMMEL_ADRESSE = "https://tilbakemelding.enurr.workers.dev/tommel", TOMMEL_NOKKEL = "sjakknotter-tommel";
let tommelGitt = false, tommelSender = false;
try { tommelGitt = localStorage.getItem(TOMMEL_NOKKEL) === "1"; } catch (e) {}
function visTommel(tekst) {
  const knapp = document.getElementById("tommel"), felt = document.getElementById("tommelSvar");
  if (knapp) knapp.setAttribute("aria-pressed", tommelGitt);
  if (felt) felt.textContent = tekst;
}
async function giTommel() {
  if (tommelSender) return;
  tommelSender = true;
  try {
    const svar = await fetch(TOMMEL_ADRESSE, { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ program: "sjakknotter", angre: tommelGitt }) });
    const d = await svar.json().catch(() => ({}));
    if (!svar.ok || !d.ok) throw new Error(SPRAK === "no" && d.feil || ord("Tommelen kom ikke fram."));
    tommelGitt = !tommelGitt;
    try { if (tommelGitt) localStorage.setItem(TOMMEL_NOKKEL, "1"); else localStorage.removeItem(TOMMEL_NOKKEL); } catch (e) {}
    visTommel(ord(tommelGitt ? "Takk for tommelen!" : "Tommelen er tatt tilbake."));
  } catch (e) {
    visTommel(e instanceof TypeError ? ord("Fikk ikke kontakt. Sjekk nettet og prøv igjen.") : e.message);
  } finally { tommelSender = false; }
}
document.addEventListener("click", e => { if (e.target.closest("#tommel")) giTommel(); });
visTommel("");

const TB_ADRESSE = "https://tilbakemelding.enurr.workers.dev/send";
function aapneTilbake() {
  $("tbSkjema").hidden = false; $("tbTakk").hidden = true; $("tbSend").hidden = false;
  $("tbAvbryt").textContent = ord("Avbryt"); $("tbStatus").textContent = ""; $("tbStatus").className = "";
  $("tbSend").disabled = false; $("tbVindu").showModal(); $("tbTekst").focus();
}
$("tbKnapp").onclick = () => { $("hjelpD").close(); aapneTilbake(); };
$("tbLukk").onclick = $("tbAvbryt").onclick = () => $("tbVindu").close();
$("tbTekst").oninput = () => { $("tbTeller").textContent = ord("{0} av 4000 tegn", $("tbTekst").value.length); };
$("tbSend").onclick = async () => {
  const st = $("tbStatus"), tekst = $("tbTekst").value.trim(), epost = $("tbEpost").value.trim();
  st.className = "feil";
  if (tekst.length < 5) { st.textContent = ord("Skriv litt mer før du sender."); $("tbTekst").focus(); return; }
  if (epost && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(epost)) { st.textContent = ord("E-postadressen ser ikke riktig ut. Rett den, eller la feltet stå tomt."); return; }
  st.className = ""; st.textContent = ord("Sender …"); $("tbSend").disabled = true;
  const type = (document.querySelector('input[name="tbType"]:checked') || {}).value || "annet";
  try {
    const svar = await fetch(TB_ADRESSE, { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ program: "Sjakknøtter", versjon: VERSJON, type, tekst: tekst + (SPRAK === "sv" ? "\n\n(Skrevet i den svenske utgaven)" : ""), epost,
                             nettleser: navigator.userAgent.slice(0, 200), nettside: $("tbFelle").value }) });
    const d = await svar.json().catch(() => ({}));
    if (!svar.ok || !d.ok) throw new Error(SPRAK === "no" && d.feil || ord("Meldingen kom ikke fram."));
    $("tbTekst").value = ""; $("tbEpost").value = ""; $("tbTekst").oninput();
    $("tbSkjema").hidden = true; $("tbTakk").hidden = false; $("tbSend").hidden = true; $("tbAvbryt").textContent = ord("Lukk");
  } catch (e) {
    st.className = "feil";
    st.textContent = (e instanceof TypeError ? ord("Fikk ikke kontakt. Sjekk nettet og prøv igjen.") : e.message) + ord(" Teksten din er tatt vare på.");
  } finally { $("tbSend").disabled = false; }
};

// ---------- SPRÅK: flaggene ----------
function visAlt() {
  fastTekst(); $("sig").textContent = ord("Et Enur-spill · versjon {0}", VERSJON);
  document.querySelector(".flere").href = "https://verksted.enurr.workers.dev/" + (SPRAK === "sv" ? "#sv" : "");
  document.querySelectorAll(".spr").forEach(d => d.innerHTML = [["no", "Norsk"], ["sv", "Svenska"]].map(([l, navn]) => `<button data-sprak="${l}" lang="${l}" aria-pressed="${SPRAK === l}" aria-label="${navn}" title="${navn}"><svg viewBox="0 0 22 16" aria-hidden="true">${FLAGG[l]}</svg><span>${navn}</span></button>`).join(""));
  $("tbTekst").oninput(); visTommel("");
  for (const id in skrevet) $(id).textContent = skrevet[id]();
  if (!$("hjem").hidden) { if (na || $("kat").innerHTML) visHjem(); } else merk();
  if ($("temaD").open) visTema();
  if ($("loggD").open) visLogg();
  if ($("hjelpD").open) visHjelp(hjelpNaa);
}
document.addEventListener("click", e => {
  const k = e.target.closest("[data-sprak]"); if (!k) return; const gruppe = k.closest(".spr");
  settSprak(k.dataset.sprak); visAlt(); gruppe.querySelector(`[data-sprak="${SPRAK}"]`).focus();
});

// ---------- START ----------
visAlt();
if (location.hash) history.replaceState(null, "", location.pathname + location.search);
brukTema(velgTema()); Scene.start(); visHjem();
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
