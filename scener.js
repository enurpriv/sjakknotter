// TEMAENE: farger, bakgrunnsbilder og feiringer.
const Tema = {
  standard: { navn: "Standard", ty: "Klassisk turneringssjakk", lys: "#ecdcbc", mork: "#a9764c", ramme: "#4a2e1d", bak: "#23443b", kort: "#fffaf0", blekk: "#2a2118", pynt: "#e9b53c", gnist: ["#e9b53c", "#fff4cf", "#7fd1a8"], ros: ["Sjakkmester!", "Presist spilt!", "Så ryddig!"] },
  tre: { navn: "Gammelt trebrett", ty: "Bestefars brett ved peisen", lys: "#dfb679", mork: "#8a5329", ramme: "#3f2210", bak: "#2d1b12", kort: "#f7e8cd", blekk: "#33200f", pynt: "#f08a3a", gnist: ["#f08a3a", "#ffd08a", "#c9793a"], ros: ["Godt gammeldags håndverk!", "Bestefar nikker!", "Solid som eik!"] },
  viking: { navn: "Vikingtid", ty: "Langskip og nordlys", lys: "#e3d4ae", mork: "#5f7f80", ramme: "#3a2618", bak: "#0f2434", kort: "#f4ead2", blekk: "#1f1a14", pynt: "#e0663a", gnist: ["#6ff0b4", "#e0a63a", "#d9483b", "#9fe8ff"], ros: ["Skål for deg!", "Skaldene synger om dette!", "Odin er imponert!"] },
  ridder: { navn: "Riddertid", ty: "Borger, bannere og fanfarer", lys: "#efe6d6", mork: "#8b93b5", ramme: "#5a4a3a", bak: "#7db2dd", kort: "#fffaf0", blekk: "#23223a", pynt: "#e2b32f", gnist: ["#c9283e", "#f2c94c", "#5b8def", "#ffffff"], ros: ["Du er slått til ridder!", "Kongen jubler!", "Tappert gjort!"] },
  eventyr: { navn: "Eventyrriket", ty: "Alver, dverger og drager", lys: "#eadcf7", mork: "#8a6fbe", ramme: "#3b2664", bak: "#251546", kort: "#fbf4ff", blekk: "#2a1b48", pynt: "#ffcf5a", gnist: ["#ef6fa8", "#8ff0e4", "#ffcf5a", "#b28cff"], ros: ["Rene trolldommen!", "Dragen bukker for deg!", "Alvene danser!"] },
  vinter: { navn: "Vinter og jul", ty: "Snø, pingviner og reinsdyr", lys: "#eef7ff", mork: "#7eaed6", ramme: "#8c2430", bak: "#173358", kort: "#f8fcff", blekk: "#14304f", pynt: "#ffd05a", gnist: ["#ffffff", "#bfe6ff", "#ff5a66", "#ffd05a"], ros: ["Iskaldt og strålende!", "Snømannen klapper!", "Pingvinene jubler!"] }
};
const nu = new Date();
const erJul = (nu.getMonth() === 11) || (nu.getMonth() === 0 && nu.getDate() <= 13);
const erVinter = [10, 11, 0, 1].includes(nu.getMonth());   // vintertemaet er med i skiftet november–februar

const Scene = (() => {
  const c = document.getElementById("bak"), x = c.getContext("2d");
  let W, H, fast, bits = [], tema = "standard", paa = true, sist = 0;
  const R = (a, b) => a + Math.random() * (b - a);
  const grad = (g, ...f) => { const q = g.createLinearGradient(0, 0, 0, H); f.forEach((k, i) => q.addColorStop(i / (f.length - 1), k)); g.fillStyle = q; g.fillRect(0, 0, W, H); };
  const fjell = (g, y, h, farge, n, fro) => {
    g.fillStyle = farge; g.beginPath(); g.moveTo(0, H);
    for (let i = 0; i <= n; i++) g.lineTo(W * i / n, y - h * (i % 2 ? .45 + .55 * Math.abs(Math.sin(i * fro)) : .1 * Math.abs(Math.cos(i * fro))));
    g.lineTo(W, H); g.fill();
  };
  const stjerner = (g, n) => { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(255,255,255,${R(.3, .9)})`; g.beginPath(); g.arc(R(0, W), R(0, H * .6), R(.5, 1.5), 0, 7); g.fill(); } };
  const gran = (g, X, Y, s, farge, sno) => { for (let k = 0; k < 3; k++) { const w = s * (.28 + .13 * k), y = Y - s + s * .27 * k; g.fillStyle = farge; g.beginPath(); g.moveTo(X, y); g.lineTo(X + w, y + s * .42); g.lineTo(X - w, y + s * .42); g.fill(); if (sno) { g.fillStyle = "#e9f5ff"; g.beginPath(); g.moveTo(X, y); g.lineTo(X + w * .45, y + s * .19); g.lineTo(X, y + s * .14); g.lineTo(X - w * .45, y + s * .19); g.fill(); } } };
  const borg = (g, X, Y, s, farge, flagg) => {
    g.fillStyle = farge; g.fillRect(X - s, Y - s * .7, s * 2, s * .7);
    for (const [dx, h] of [[-1, 1.15], [-.35, 1.6], [.4, 1.35], [1, 1.05]]) {
      const w = s * .34, l = X + dx * s - w / 2, t = Y - h * s;
      g.fillStyle = farge; g.fillRect(l, t, w, h * s);
      for (let k = 0; k < 3; k++) g.fillRect(l - 2 + k * (w + 4) * .38, t - s * .09, (w + 4) * .24, s * .1);
      g.fillStyle = flagg; g.beginPath(); g.moveTo(l + w / 2, t - s * .4); g.lineTo(l + w / 2 + s * .24, t - s * .32); g.lineTo(l + w / 2, t - s * .24); g.fill(); g.fillRect(l + w / 2 - 1, t - s * .4, 2, s * .35);
    }
  };
  const mal = {
    standard(g) { grad(g, "#2f5a4d", "#17332c"); g.globalAlpha = .06; g.fillStyle = "#fff"; const s = Math.max(60, W / 9); for (let i = 0; i < W / s; i++) for (let j = 0; j < H / s; j++) if ((i + j) % 2) g.fillRect(i * s, j * s, s, s); g.globalAlpha = 1; },
    tre(g) { grad(g, "#4a2c1a", "#24140c"); for (let y = 0; y < H; y += 74) { g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(0, y, W, 3); for (let i = 0; i < 9; i++) { g.strokeStyle = `rgba(255,190,120,${R(.03, .08)})`; g.beginPath(); const Y = y + R(6, 70); g.moveTo(0, Y); g.bezierCurveTo(W * .3, Y + R(-8, 8), W * .6, Y + R(-8, 8), W, Y); g.stroke(); } } const q = g.createRadialGradient(W / 2, H * 1.05, 10, W / 2, H, H * .8); q.addColorStop(0, "rgba(255,140,50,.5)"); q.addColorStop(1, "rgba(255,120,40,0)"); g.fillStyle = q; g.fillRect(0, 0, W, H); },
    viking(g) { grad(g, "#0a1730", "#14405a", "#1d5a6a"); stjerner(g, 90); fjell(g, H * .8, H * .3, "#12303f", 8, 2.3); fjell(g, H * .82, H * .16, "#0c2430", 11, 1.4); g.fillStyle = "#0b3347"; g.fillRect(0, H * .81, W, H); },
    ridder(g) { grad(g, "#6aa9dc", "#cfe8f5", "#a9cf7c"); g.fillStyle = "#e4f0fa"; for (let i = 0; i < 5; i++) { const X = R(0, W), Y = R(H * .04, H * .3); for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(X + k * 22, Y + (k % 2) * -9, 20, 0, 7); g.fill(); } } g.fillStyle = "#86b76a"; g.beginPath(); g.ellipse(W * .2, H * .98, W * .7, H * .2, 0, 0, 7); g.fill(); borg(g, W * .72, H * .86, Math.min(W * .2, 130), "#8f93a8", "#c9283e"); g.fillStyle = "#6ba054"; g.beginPath(); g.ellipse(W * .75, H * 1.02, W * .8, H * .18, 0, 0, 7); g.fill(); },
    eventyr(g) { grad(g, "#1a0e3a", "#4b2a7d", "#b0609a"); stjerner(g, 110); g.fillStyle = "#ffeec4"; g.beginPath(); g.arc(W * .82, H * .1, 34, 0, 7); g.fill(); fjell(g, H * .86, H * .34, "#3a2168", 7, 1.9); borg(g, W * .2, H * .82, Math.min(W * .13, 90), "#2c184f", "#ffcf5a"); fjell(g, H * .93, H * .16, "#24123f", 10, 2.7); for (let i = 0; i < 12; i++) gran(g, R(0, W), H + 8, R(60, 130), "#170a2c"); },
    vinter(g) { grad(g, "#0f2447", "#2d5f95", "#a9d3ee"); stjerner(g, 80); fjell(g, H * .84, H * .28, "#6f9cc4", 7, 2.1); g.fillStyle = "#dceefb"; g.beginPath(); g.ellipse(W * .3, H * 1.02, W * .9, H * .2, 0, 0, 7); g.fill(); for (let i = 0; i < 9; i++) gran(g, W * (i + .5) / 9 + R(-15, 15), H * .94 + R(-15, 25), R(70, 140), "#1f5146", true); g.fillStyle = "#f4fbff"; g.beginPath(); g.ellipse(W * .75, H * 1.07, W * .9, H * .15, 0, 0, 7); g.fill(); }
  };
  const antall = { standard: 14, tre: 26, viking: 0, ridder: 10, eventyr: 34, vinter: 90 };
  function ny() { return { x: R(0, W), y: R(0, H), v: R(.3, 1), f: R(0, 7), r: R(1, 3.2) }; }
  function bygg() {
    const d = Math.min(1.5, devicePixelRatio || 1);
    W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d;
    fast = document.createElement("canvas"); fast.width = c.width; fast.height = c.height;
    const g = fast.getContext("2d"); g.scale(d, d); mal[tema](g);
    bits = Array.from({ length: antall[tema] }, ny); ramme(performance.now(), true);
  }
  function ramme(t) {
    x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(fast, 0, 0); x.setTransform(c.width / W, 0, 0, c.height / H, 0, 0);
    const s = t / 1000;
    if (tema === "viking") {
      // nordlys
      x.globalCompositeOperation = "lighter";
      for (let k = 0; k < 3; k++) for (let X = 0; X < W; X += 14) {
        const y = H * (.1 + .07 * k) + Math.sin(X / 130 + s * .4 + k * 2) * 30 + Math.sin(X / 47 - s * .3) * 9, h = H * .2;
        const q = x.createLinearGradient(0, y, 0, y + h); q.addColorStop(0, "rgba(0,0,0,0)"); q.addColorStop(.3, ["rgba(70,240,160,.2)", "rgba(90,200,255,.13)", "rgba(190,110,255,.12)"][k]); q.addColorStop(1, "rgba(0,0,0,0)");
        x.fillStyle = q; x.fillRect(X, y, 14, h);
      }
      x.globalCompositeOperation = "source-over";
      // langskip
      const X = (s * 12) % (W + 260) - 130, Y = H * .88 + Math.sin(s) * 3;
      x.fillStyle = "#5a3218"; x.beginPath(); x.moveTo(X - 74, Y - 32); x.quadraticCurveTo(X - 62, Y + 14, X, Y + 14); x.quadraticCurveTo(X + 62, Y + 14, X + 78, Y - 38); x.quadraticCurveTo(X + 50, Y - 4, X, Y - 4); x.quadraticCurveTo(X - 52, Y - 4, X - 74, Y - 32); x.fill();
      x.fillRect(X - 2, Y - 68, 4, 66); for (let i = 0; i < 6; i++) { x.fillStyle = i % 2 ? "#c23b2e" : "#f3e2b6"; x.fillRect(X - 33 + i * 11, Y - 64, 11, 42); }
      for (let i = -2; i < 3; i++) { x.fillStyle = i % 2 ? "#e0a63a" : "#c23b2e"; x.beginPath(); x.arc(X + i * 17, Y, 7, 0, 7); x.fill(); }
      x.strokeStyle = "rgba(170,225,240,.25)"; x.lineWidth = 2; for (let k = 0; k < 6; k++) { x.beginPath(); for (let q = 0; q <= W; q += 16) x.lineTo(q, H * (.85 + k * .028) + Math.sin(q / 40 + s * (1 + k * .1) + k) * 3); x.stroke(); }
      return;
    }
    for (const b of bits) {
      if (tema === "vinter") { b.y += b.v * 1.6; b.x += Math.sin(s + b.f) * .5; if (b.y > H) { b.y = -5; b.x = R(0, W); } x.fillStyle = `rgba(255,255,255,${.4 + b.v * .5})`; x.beginPath(); x.arc(b.x, b.y, b.r * 1.1, 0, 7); x.fill(); }
      else if (tema === "tre") { b.y -= b.v * 1.3; b.x += Math.sin(s * 2 + b.f) * .7; if (b.y < H * .3) { b.y = H + 5; b.x = R(0, W); } x.fillStyle = `rgba(255,${130 + b.v * 90 | 0},60,${Math.max(0, (b.y / H - .3)) * 1.2})`; x.beginPath(); x.arc(b.x, b.y, b.r * .9, 0, 7); x.fill(); }
      else if (tema === "eventyr") { b.x += Math.cos(s * .5 + b.f) * .5; b.y += Math.sin(s * .7 + b.f) * .5; const a = .5 + .5 * Math.sin(s * 2 + b.f * 3); x.fillStyle = `rgba(255,235,140,${a * .25})`; x.beginPath(); x.arc(b.x, b.y, b.r * 3.5, 0, 7); x.fill(); x.fillStyle = `rgba(255,250,210,${a})`; x.beginPath(); x.arc(b.x, b.y, b.r * .8, 0, 7); x.fill(); }
      else if (tema === "ridder") { b.x += b.v * .9; const y = b.y * .35 + Math.sin(s + b.f) * 6; if (b.x > W + 10) b.x = -10; const v = Math.sin(s * 8 + b.f) * 4; x.strokeStyle = "#34405a"; x.lineWidth = 1.8; x.beginPath(); x.moveTo(b.x - 7, y - v); x.lineTo(b.x, y); x.lineTo(b.x + 7, y - v); x.stroke(); }
      else { b.y -= b.v * .25; if (b.y < 0) b.y = H; x.fillStyle = "rgba(255,240,200,.16)"; x.beginPath(); x.arc(b.x, b.y, b.r * 1.5, 0, 7); x.fill(); }
    }
    if (tema === "vinter" && erJul) for (let X = 10, i = 0; X < W; X += 34, i++) { const y = 6 + Math.abs(Math.sin(X / 110)) * 12, a = Math.sin(s * 3 + i * 2) > -.2; x.globalAlpha = a ? 1 : .3; x.fillStyle = ["#ff5a66", "#ffd05a", "#6fe39a", "#6fc3ff"][i % 4]; x.beginPath(); x.ellipse(X, y, 4, 6, 0, 0, 7); x.fill(); x.globalAlpha = 1; }
  }
  function loop(t) { if (paa && !document.hidden && t - sist > 33) { sist = t; ramme(t); } requestAnimationFrame(loop); }
  addEventListener("resize", () => bygg());
  return { sett(t) { if (t === tema && fast) return; tema = t; bygg(); }, bevegelse(b) { paa = b; }, start() { requestAnimationFrame(loop); } };
})();

// FEIRING: partikler på et lerret som ligger over alt annet
const Fest = (() => {
  const c = document.getElementById("fest"), x = c.getContext("2d"); let d = [], gaar = false;
  const R = (a, b) => a + Math.random() * (b - a);
  function form(b, T) {
    x.fillStyle = x.strokeStyle = b.f;
    if (b.k === "sno") { x.lineWidth = 2; for (let i = 0; i < 3; i++) { x.rotate(Math.PI / 3); x.beginPath(); x.moveTo(-b.r, 0); x.lineTo(b.r, 0); x.stroke(); } }
    else if (b.k === "stjerne") { x.beginPath(); for (let i = 0; i < 10; i++) { const q = i % 2 ? b.r * .45 : b.r; x.lineTo(Math.cos(i * .628) * q, Math.sin(i * .628) * q); } x.fill(); }
    else if (b.k === "rune") { x.font = `bold ${b.r * 2.6}px serif`; x.fillText(b.tegn, -b.r, b.r); }
    else if (b.k === "papir") x.fillRect(-b.r, -b.r * .5, b.r * 2, b.r * Math.cos(T / 120 + b.v));
    else { x.beginPath(); x.arc(0, 0, b.r * .5, 0, 7); x.fill(); }
  }
  let sist = 0;
  function loop(t) {
    const dt = Math.min(3, (t - sist) / 16.7 || 1); sist = t;
    x.clearRect(0, 0, c.width, c.height);
    d = d.filter(b => (b.l -= dt) > 0 && b.y < c.height + 40);
    for (const b of d) { if (b.vent > 0) { b.vent -= dt; b.l += dt; continue; } b.x += b.vx * dt; b.y += b.vy * dt; b.vy += b.g * dt; b.vx *= .985; b.v += .06 * dt; x.save(); x.globalAlpha = Math.min(1, b.l / 25); x.translate(b.x, b.y); x.rotate(b.v); form(b, t); x.restore(); }
    if (d.length) requestAnimationFrame(loop); else { gaar = false; x.clearRect(0, 0, c.width, c.height); }
  }
  function kjor() { if (!gaar) { gaar = true; sist = performance.now(); requestAnimationFrame(loop); } }
  function storrelse() { if (!d.length) { c.width = innerWidth; c.height = innerHeight; } }
  const typer = { viking: ["rune", "prikk"], ridder: ["papir", "stjerne"], eventyr: ["stjerne", "prikk"], vinter: ["sno", "stjerne"], tre: ["prikk", "papir"], standard: ["papir", "stjerne"] };
  const bit = (t, o) => { const k = typer[t]; return { k: k[Math.random() * k.length | 0], f: Tema[t].gnist[Math.random() * Tema[t].gnist.length | 0], tegn: "ᚠᚢᚦᚨᚱᚲᛏᛒ"[Math.random() * 8 | 0], r: R(5, 11), v: R(0, 6), l: R(80, 150), g: .06, vent: 0, ...o }; };
  return {
    tom() { d = []; },
    puff(X, Y, t, n = 16) { storrelse(); for (let i = 0; i < n; i++) { const a = R(0, 7), v = R(1, 4.5); d.push(bit(t, { k: "prikk", x: X, y: Y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: R(18, 38), r: R(5, 12) })); } kjor(); },
    regn(t, n) { storrelse(); for (let i = 0; i < n; i++) d.push(bit(t, { x: R(0, innerWidth), y: R(-160, -10), vx: R(-1, 1), vy: R(1, 3.5), l: R(170, 280), g: .02, vent: R(0, 60) })); kjor(); },
    fyr(t, salver) { storrelse(); for (let s = 0; s < salver; s++) { const X = R(innerWidth * .15, innerWidth * .85), Y = R(innerHeight * .12, innerHeight * .5), v0 = s * 24; for (let i = 0; i < 46; i++) { const a = i / 46 * 6.283, v = R(3, 6); d.push(bit(t, { x: X, y: Y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: R(50, 85), r: R(4, 9), vent: v0 })); } } kjor(); }
  };
})();
