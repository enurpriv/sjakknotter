// Tester språkvalget i en nettleser, på PC og mobil: node verktoy/sprak-test.js [mappe for skjermbilder]   (trenger Playwright)
const http = require("http"), fs = require("fs"), path = require("path"), assert = require("assert"), { chromium } = require("playwright");
const rot = path.join(__dirname, ".."), bilder = process.argv[2];
const type = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".png": "image/png", ".woff2": "font/woff2" };
const telling = fs.readFileSync(rot + "/.github/workflows/del-cloudflare.yml", "utf8").match(/hjelp='(.*)'/)[1];
const tjener = http.createServer((q, s) => {
  const f = path.join(rot, q.url.split("?")[0] === "/" ? "index.html" : q.url.split("?")[0]);
  if (!f.startsWith(rot) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); }
  let d = fs.readFileSync(f); if (f.endsWith("index.html")) d = d.toString().replace("<!-- telling-hjelp -->", telling);
  s.writeHead(200, { "Content-Type": type[path.extname(f)] || "text/plain" }); s.end(d);
});
let n = 0; const ok = (b, t) => { assert(b, t); n++; console.log("ok  " + t); };
const NORSK = /[æøÆØ]|\b(ikke|og|hvor|hvem|nøtt|nøtter|brikke|brikken|brikker|trekk|trekket|sjakk|sjakkmatt|neste|forrige|løst|dronning|dronningen|tårn|løper|springeren|hvit|uavgjort|oppgave|vanskegrad|hint|stjerne|stjerner|bonden går én|trykk|velg|lukk|lyd|igjen|dager)\b/i;
const svar = (o, status = 200) => ({ status, contentType: "application/json", headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "*" }, body: JSON.stringify(o) });
(async () => {
  await new Promise(r => tjener.listen(0, r)); const adr = `http://localhost:${tjener.address().port}/`, nett = await chromium.launch();
  await Promise.all([["pc", 1280, 800], ["fold", 690, 830], ["mobil", 390, 780], ["liten", 320, 568]].map(async ([navn, b, h]) => {
    const k = await nett.newContext({ viewport: { width: b, height: h }, reducedMotion: "reduce", serviceWorkers: "block" }), s = await k.newPage(), feil = []; s.setDefaultTimeout(20000);
    s.on("pageerror", e => feil.push(e.message));
    const ta = async t => { if (bilder) await s.screenshot({ path: `${bilder}/${navn}-${t}.png` }); };
    const tekst = () => s.evaluate(() => document.body.innerText + " " + [...document.querySelectorAll("[aria-label],[title],[placeholder]")].filter(e => !e.closest("dialog:not([open]),[hidden]")).map(e => ["aria-label", "title", "placeholder"].map(a => e.getAttribute(a) || "").join(" ")).join(" "));
    const sjekk = async hva => { const x = (await tekst()).replace(/Sjakknøtter|Norsk/g, "").match(NORSK); assert(!x, `${navn}, ${hva}: norsk tekst på svensk side, «${x && x.input.slice(Math.max(0, x.index - 40), x.index + 40)}»`); };
    const bredde = async hva => assert.deepEqual(await s.evaluate(() => [...document.querySelectorAll(".topp *,.innrad *,.kat *,.opp *,.meld,.knapper *,.bla *,dialog[open] *")].filter(e => e.getClientRects().length && !e.closest("svg,.b,.to,.gang,.tbfelle") && (e.getBoundingClientRect().right > innerWidth + 1 || e.matches("button,h1,td,th") && e.scrollWidth > e.clientWidth + 2)).map(e => e.id || e.className || e.textContent).concat(document.documentElement.scrollWidth > innerWidth ? ["siden"] : [])), [], `${navn}, ${hva}: stikker ut`);
    const flagg = l => s.evaluate(l => [...document.querySelectorAll(`[data-sprak=${l}]`)].find(e => e.getClientRects().length).click(), l), bytt = async l => { if (await s.evaluate(() => [...document.querySelectorAll("[data-sprak]")].some(e => e.getClientRects().length))) return flagg(l); await s.click("#temaK"); await flagg(l); await s.click("#temaD .x"); };
    const klar = () => s.waitForFunction(() => !laast);
    await s.goto(adr); ok(await s.evaluate(() => document.documentElement.lang) === "no" && (await tekst()).includes("Finn det beste trekket"), navn + ": norsk er standard");
    await bredde("norsk forside"); const norsk = await tekst(); await ta("forside-no");
    await flagg("sv"); await sjekk("forsiden"); await bredde("svensk forside"); await ta("forside-sv");
    await flagg("no"); ok(await tekst() === norsk, navn + ": norsk kommer uendret tilbake");
    await s.goto(adr + "?a#sv"); await sjekk("åpnet med #sv"); ok(!s.url().includes("#"), navn + ": #sv i adressen gir svensk");
    await s.goto(adr); ok(await s.evaluate(() => SPRAK) === "sv", navn + ": språket huskes til neste gang");
    // Første gang: én oppgave for hver brikke, et galt trykk, hint og løsning
    await s.click("[data-c='0']"); await klar(); await sjekk("første gang"); await bredde("første gang"); await ta("laer");
    await s.evaluate(() => { const i = st.b.findIndex(x => !x); ruteEl(i).click(); }); await sjekk("feil rute"); await s.click("#hint"); await sjekk("hint i første gang");
    for (const g of [6, 12, 18, 24, 30]) { await s.evaluate(g => { start(0, g); }, g); await klar(); await sjekk("oppgave " + g); }
    await s.click("#los"); await s.waitForFunction(() => ferdig); await sjekk("løsning i første gang"); await s.click("#tilbake"); await s.waitForSelector("#hjem:not([hidden])");
    // En ekte nøtt: bytt språk midt i, spill feil, be om hint og løs den
    await s.click("[data-c='2']"); await klar(); await sjekk("nøtt"); await bredde("nøtt"); await ta("nott");
    const foer = await s.evaluate(() => JSON.stringify([na.fen, st, steg])); await bytt("no"); ok(await s.evaluate(() => JSON.stringify([na.fen, st, steg])) === foer && /^Din tur!$/.test(await s.innerText("#meld")) && /trekk/.test(await s.innerText(".opp")) && /hvit|svart/.test(await s.getAttribute("#ruter [aria-label*=',']:not([aria-label*=tom])", "aria-label")), navn + ": språket kan byttes midt i en nøtt"); await bredde("nøtt på norsk"); await bytt("sv"); await sjekk("byttet tilbake");
    await s.evaluate(() => { const r = Sjakk.lesTrekk(na.trekk[steg]); for (let i = 0; i < 64; i++) if (egen(i)) { const m = Sjakk.trekk(st, i).find(t => !(t.fra === r.fra && t.til === r.til) && !t.blir && !Sjakk.matt(Sjakk.flytt(st, t))); if (m) return void provTrekk(m); } });
    await s.waitForSelector("#meld.feil"); await sjekk("feil trekk"); await klar(); await s.click("#hint"); await sjekk("råd"); await bredde("råd"); await ta("raad"); await s.click("#hint"); await sjekk("hint");
    while (!await s.evaluate(() => ferdig)) { await s.evaluate(() => { provTrekk(Sjakk.lesTrekk(na.trekk[steg])); }); await sjekk("riktig trekk"); await s.waitForFunction(() => !laast || ferdig); } await sjekk("seier"); await bredde("seier"); ok(/Löst|Schackmatt/.test(await s.innerText("#meld")), navn + ": nøtta er løst på svensk"); await ta("seier");
    for (const [c, g] of [[1, 5], [3, 7], [4, 11], [5, 3], [5, 40]]) { await s.evaluate(([c, g]) => { start(c, g); }, [c, g]); await klar(); await sjekk("kategori " + c); await bredde("kategori " + c); await s.click("#hint"); await sjekk("råd " + c); }
    await s.click("#los"); await s.waitForFunction(() => ferdig); await sjekk("løsning");
    await s.evaluate(() => { const b = S.bom; S.siste.push({ ...S.siste[0], h: 1, m: 2, t: 4000 }); S.siste.unshift({ ...S.siste[0], h: 1, m: 2 }); });
    // Loggen, temaene og hjelpen
    for (const tom of [false, true]) { if (tom) await s.evaluate(() => { S.siste = []; S.bom = []; }); await s.click("#loggK"); for (const f of await s.$$eval("[data-l]", l => l.map(x => x.dataset.l))) { await s.click(`[data-l=${f}]`); await sjekk("loggen, " + f); await bredde("loggen, " + f); if (!tom) await ta("logg-" + f); } await s.click(".null"); await sjekk("nullstill"); await s.click("#loggD .x"); }
    await s.click("#temaK"); await sjekk("temaer"); await bredde("temaer"); await ta("tema"); await flagg("no"); ok(/Temaet|Trykk/.test(await s.innerText("#temaI")), navn + ": temavinduet bytter språk mens det er åpent"); await flagg("sv"); await s.click("[data-t=eventyr]"); await sjekk("låst tema"); await s.click("#temaD .x");
    await s.click("#hjelpK"); for (const f of await s.$$eval("[data-h]", l => l.map(x => x.dataset.h))) { await s.click(`[data-h="${f}"]`); await sjekk("hjelpen, " + f); await bredde("hjelpen, " + f); if (f === "spill") await ta("hjelp"); }
    ok(await s.evaluate(() => document.querySelector(".flere").href.endsWith("#sv")) && /Ett Enur-spel · version 2/.test(await s.innerText("#sig")), navn + ": hjelpen er svensk");
    await s.route("**/tommel", r => r.fulfill(svar({ ok: true }))); await s.click("#tommel"); await s.waitForFunction(() => document.getElementById("tommelSvar").textContent); await sjekk("tommel opp");
    await s.click("#tbKnapp"); await sjekk("tilbakemelding"); await bredde("tilbakemelding"); await s.fill("#tbTekst", "a"); await s.click("#tbSend"); await sjekk("tilbakemelding, feil");
    const sendt = []; await s.route("**/send", r => { const p = r.request().method() === "POST"; if (p) sendt.push(r.request().postDataJSON()); r.fulfill(svar({ feil: "Ikke nå" }, p ? 500 : 200)); });
    await s.fill("#tbTekst", "Hej, det här är ett prov."); await s.click("#tbSend"); await s.waitForSelector("#tbStatus.feil"); await sjekk("tilbakemelding, svar"); ok(sendt[0].program === "Sjakknøtter" && /^2\./.test(sendt[0].versjon) && /svenske utgaven/.test(sendt[0].tekst), navn + ": meldingen sier at den kommer fra den svenske utgaven"); await s.click("#tbLukk");
    // Lenke med språk mens spillet står oppe, og tilbake til forsiden
    await s.evaluate(() => { location.hash = "#no"; }); await s.waitForFunction(() => SPRAK === "no"); ok(await s.isVisible("#spill"), navn + ": #no midt i spillet beholder nøtta"); await s.evaluate(() => { location.hash = "#sv"; }); await s.waitForFunction(() => SPRAK === "sv");
    await s.click("#tilbake"); await s.waitForSelector("#hjem:not([hidden])"); await sjekk("tilbake på forsiden");
    // Alt som bare dukker opp av og til
    const m = await s.evaluate(() => { [...KAT.flatMap(x => [x.navn, x.om]), ...[BESTEMT, NAVN, GANG, RAAD].flatMap(x => Object.values(x)), ...Object.values(Tema).flatMap(x => [x.navn, ...x.ros]), ...Object.values(NULL).map(x => x[0])].forEach(x => t(x)); return [...mangler]; });
    const kode = ["spill.js", "kamp.js", "scener.js", "index.html"].map(f => fs.readFileSync(rot + "/" + f, "utf8")).join("\n") + telling, sv = await s.evaluate(() => Object.keys(SV));
    for (const q of kode.match(/const ORD = .*/)[0].matchAll(/"([^"]+)"/g)) if (!sv.includes(q[1])) m.push(q[1]);
    for (const q of kode.matchAll(/\b(?:ord|meld)\(((?:[^()`]|\([^()]*\))*)\)/g)) for (const x of q[1].matchAll(/"([^"]*[a-zæøå][^"]*)"/gi)) if (!/^(bra|feil|no|sv|skift|tbTekst)$/.test(x[1]) && !sv.includes(x[1])) m.push(x[1]);
    assert(!m.length, "mangler svensk: " + m.join(" / ")); ok(true, navn + ": ingen tekst mangler svensk");
    assert.deepEqual(sv.filter(x => !kode.includes(x)), [], "svensk uten norsk i spillet");
    assert.deepEqual(feil, []); ok(true, navn + ": ingen feil på siden"); await k.close();
  }));
  await nett.close(); tjener.close(); console.log(n + " kontroller. Alt i orden.");
})().catch(e => { console.error(e.message, e.actual || ""); process.exit(1); });
