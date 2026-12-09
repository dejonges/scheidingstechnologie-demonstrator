"use strict";
// =====================================================================
// Tabblad diffusie: equimolaire (EMD) en unimoleculaire (UMD) diffusie door een stilstaande film
// Notatie cursus (H2): z = 0 aan het grensvlak (y_Ai), z = Z_T aan de bulk (y_A).
// N_A = y_A·N − Dρ_M·dy_A/dz. EMD: N = 0. UMD: N_B = 0, N = N_A.
// Positieve flux = weg van het grensvlak (in de zin van +z).
// =====================================================================
const MODI = {};   // extra modi (diffusie, extractie) registreren zich hier; ui.js gebruikt dit register

const DSTD = { model: "beide", yi: 0.5, yb: 0, Z: 1, D: 0.1, T: 25, P: 101.325, pos: 0.5 };
const DPRESETS = [
  { naam: "Vergelijk EMD en UMD: y_Ai = 0.5, y_A = 0 (factor 1.39)", s: {} },
  { naam: "Vb 2.1: equimolaire diffusie benzeen – tolueen (77 °C, 3 mm)", s: { model: "emd", yi: 0.2104, yb: 0.30, Z: 3, D: 186 / 3600, T: 77 } },
  { naam: "Vb 2.2: benzeen verdampt in stilstaande lucht (UMD, 25 °C, 6 mm)", s: { model: "umd", yi: 0.1283, yb: 0, Z: 6, D: 0.08, T: 25 } },
  { naam: "Verdund: y_Ai = 0.05, verschil EMD/UMD verwaarloosbaar", s: { yi: 0.05 } },
  { naam: "Bijna kokend: y_Ai = 0.95 (p_A* nadert P)", s: { model: "umd", yi: 0.95 } },
  { naam: "Absorptie: A diffundeert naar het grensvlak (y_A = 0.4, y_Ai = 0.05)", s: { model: "umd", yi: 0.05, yb: 0.4 } },
];
let DS = Object.assign({}, DSTD), DREF = null, dLaatste = null, dTab = "prof";
const DVELDEN = {};
const R_GAS = 8.314;

// ---------------------------------------------------------------- rekenkern
function lmGem(a, b) { return Math.abs(a - b) < 1e-12 * Math.max(a, b) ? (a + b) / 2 : (a - b) / Math.log(a / b); }
function berekenDif(p) {
  const out = { p, fouten: [], info: [] };
  if (!(p.yi >= 0 && p.yi < 1) || !(p.yb >= 0 && p.yb < 1)) { out.fouten.push("De molfracties moeten tussen 0 en 1 liggen (en kleiner dan 1)."); return out; }
  if (!(p.Z > 0) || !(p.D > 0) || !(p.P > 0)) { out.fouten.push("Z<sub>T</sub>, D en P moeten positief zijn."); return out; }
  out.rho = p.P * 1000 / (R_GAS * (p.T + 273.15));            // mol/m³
  out.ky = p.D * 1e-4 * out.rho / (p.Z * 1e-3);               // k_y = Dρ_M/Z_T in mol/(m²·s)
  out.dy = p.yi - p.yb;
  out.lm = lmGem(1 - p.yb, 1 - p.yi);                          // (1 − y_A)_LM
  out.NE = out.ky * out.dy;                                    // EMD
  out.NU = out.ky * Math.log((1 - p.yb) / (1 - p.yi));         // UMD
  out.fac = 1 / out.lm;
  // profielen y_A(z), z in fractie van Z_T
  out.yE = (s) => p.yi + (p.yb - p.yi) * s;
  out.yU = (s) => 1 - (1 - p.yi) * Math.pow((1 - p.yb) / (1 - p.yi), s);
  // fluxen op positie s (fractie van Z_T)
  out.flux = (model, s) => {
    if (model === "emd") { const y = out.yE(s), NA = out.NE; return { y, NA, NB: -NA, N: 0, JA: NA, JB: -NA, cA: 0, cB: 0, grad: (p.yb - p.yi) / p.Z }; }
    const y = out.yU(s), NA = out.NU;
    return { y, NA, NB: 0, N: NA, JA: NA * (1 - y), JB: -NA * (1 - y), cA: y * NA, cB: (1 - y) * NA, grad: -NA * (1 - y) / out.ky / p.Z };
  };
  if (Math.abs(out.dy) < 1e-12) out.info.push("y<sub>Ai</sub> = y<sub>A</sub>: geen drijvende kracht, dus geen transport.");
  return out;
}

// ---------------------------------------------------------------- invoer
function bouwDifInvoer() {
  const p = $("#dinvoer"); p.innerHTML = "<h2>Invoer diffusie</h2>";
  const opt = { st: () => DS, upd: (snel) => dUpdate(snel), reg: DVELDEN, pref: "d" };
  const veld = (fs, id, lab, def) => maakVeld(fs, id, lab, Object.assign({}, opt, def));
  let fs = document.createElement("fieldset"); fs.innerHTML = "<legend>Model</legend>";
  const k = document.createElement("div"); k.className = "keuze";
  k.innerHTML = [["emd", "EMD (equimolair)"], ["umd", "UMD (unimoleculair)"], ["beide", "beide vergelijken"]]
    .map(([v, t]) => `<label><input type="radio" name="dmodel" value="${v}"> <span>${t}</span></label>`).join("");
  k.querySelectorAll("input").forEach((r) => r.addEventListener("change", () => { DS.model = r.value; dUpdate(); }));
  fs.appendChild(k);
  const u0 = document.createElement("div"); u0.className = "uitleg";
  u0.innerHTML = "EMD: N<sub>B</sub> = −N<sub>A</sub>, geen bulkstroom (destillatie). UMD: enkel A beweegt, N<sub>B</sub> = 0 (absorptie, strippen, verdamping in stilstaande lucht).";
  fs.appendChild(u0); p.appendChild(fs);

  fs = document.createElement("fieldset"); fs.innerHTML = "<legend>Samenstellingen (gasfase)</legend>";
  veld(fs, "yi", "y<sub>Ai</sub> (grensvlak)", { min: 0, max: 0.99, dstep: 0.01, rond: (v) => +v.toFixed(4) });
  veld(fs, "yb", "y<sub>A</sub> (bulk)", { min: 0, max: 0.99, dstep: 0.01, rond: (v) => +v.toFixed(4) });
  const u1 = document.createElement("div"); u1.className = "uitleg";
  u1.innerHTML = "Aan het grensvlak is het gas in evenwicht met de vloeistof: y<sub>Ai</sub> = p<sub>A</sub>/P (bv. y<sub>Ai</sub> = p<sub>A</sub>*/P boven zuiver A). y<sub>Ai</sub> &gt; y<sub>A</sub>: A gaat van het grensvlak naar de bulk (verdamping, strippen); y<sub>Ai</sub> &lt; y<sub>A</sub>: A gaat naar het grensvlak (absorptie).";
  fs.appendChild(u1); p.appendChild(fs);

  fs = document.createElement("fieldset"); fs.innerHTML = "<legend>Film en gas</legend>";
  veld(fs, "Z", "Z<sub>T</sub> (mm)", { min: 0.1, max: 20, log: true, rond: (v) => +v.toPrecision(3) });
  veld(fs, "D", "D (cm²/s)", { min: 0.005, max: 1, log: true, rond: (v) => +v.toPrecision(3) });
  veld(fs, "T", "T (°C)", { min: -20, max: 300, dstep: 1, rond: (v) => +v.toFixed(1) });
  veld(fs, "P", "P (kPa)", { min: 10, max: 1000, log: true, rond: (v) => +v.toPrecision(4) });
  const u2 = document.createElement("div"); u2.className = "uitleg"; u2.id = "dGasUitleg"; fs.appendChild(u2);
  p.appendChild(fs);

  fs = document.createElement("fieldset"); fs.innerHTML = "<legend>Fluxpijlen</legend>";
  veld(fs, "pos", "positie z/Z<sub>T</sub>", { min: 0, max: 1, dstep: 0.05, rond: (v) => +v.toFixed(3) });
  const u3 = document.createElement("div"); u3.className = "uitleg";
  u3.innerHTML = "Positie in de film waarop de pijlen rechts (diffusie, bulkstroom en totale flux) getekend worden. Bij UMD verandert de verdeling diffusie/bulkstroom met de positie, het totaal niet.";
  fs.appendChild(u3); p.appendChild(fs);
  dSync();
}
function dSync() {
  for (const [id, v] of Object.entries(DVELDEN)) v.set(DS[id]);
  document.querySelectorAll("input[name=dmodel]").forEach((r) => { r.checked = r.value === DS.model; });
}

// ---------------------------------------------------------------- update
function dUpdate(snel) {
  dSync();
  const r = berekenDif(Object.assign({}, DS));
  dLaatste = r;
  $("#dGasUitleg").innerHTML = r.rho ? `ρ<sub>M</sub> = P/(RT) = ${f(r.rho, 2)} mol/m³; k<sub>y</sub> = Dρ<sub>M</sub>/Z<sub>T</sub> = ${fdif(r.ky)} mol/(m²·s).` : "";
  dTekenKern(r); dTekenMeldingen(r); dTekenFilm(r);
  if (dTab === "prof") dTekenProfiel(r);
  if (dTab === "flux") dTekenFluxGrafiek(r);
  if (dTab === "fac") dTekenFactor(r);
  dTekenTabel(r);
  if (!snel) schrijfHash();
}
const fdif = (v) => !isFinite(v) ? "–" : v === 0 ? "0" : Math.abs(v) < 0.01 || Math.abs(v) >= 1000 ? v.toExponential(3).replace("e", "·10^").replace(/\^([-+]?)(\d+)/, (m, s, d) => "<sup>" + (s === "-" ? "−" : "") + d + "</sup>") : v.toFixed(4);
const fdifPlat = (v) => !isFinite(v) ? "–" : v === 0 ? "0" : Math.abs(v) < 0.01 ? v.toExponential(2) : v.toFixed(4);

function dTekenKern(r) {
  const ok = !r.fouten.length, ref = DREF, rok = ref && !ref.fouten.length;
  const chip = (l, fn, cls) => `<div class="chip${cls ? " " + cls : ""}"><span class="l">${l}</span><span class="v">${ok ? fn(r) : "–"}</span>${DREF ? `<span class="ref">ref. ${rok ? fn(ref) : "–"}</span>` : ""}</div>`;
  const m = DS.model;
  let h = `<div class="status ${ok ? "ok" : "nok"}">${{ emd: "EMD", umd: "UMD", beide: "EMD en UMD" }[m]}</div>`;
  if (m !== "umd") h += chip("N<sub>A</sub> EMD <small>mol/(m²·s)</small>", (x) => fdif(x.NE));
  if (m !== "emd") h += chip("N<sub>A</sub> UMD <small>mol/(m²·s)</small>", (x) => fdif(x.NU), "warm");
  h += chip("y<sub>Ai</sub> − y<sub>A</sub>", (x) => f(x.dy, 4)) + chip("(1 − y<sub>A</sub>)<sub>LM</sub>", (x) => f(x.lm, 4)) +
    chip("UMD/EMD = 1/(1 − y<sub>A</sub>)<sub>LM</sub>", (x) => f(x.fac, 3));
  if (m === "emd") h += chip("N<sub>B</sub> <small>mol/(m²·s)</small>", (x) => fdif(-x.NE)) + chip("bulkstroom N", () => "0");
  else h += chip("N<sub>B</sub> (UMD)", () => "0") + chip("bulkstroom N = N<sub>A</sub>", (x) => fdif(x.NU));
  $("#dkern").innerHTML = h;
  zetKernHoogte();
}
function dTekenMeldingen(r) {
  const m = [];
  for (const t of r.fouten) m.push(`<div class="m-fout">${t}</div>`);
  for (const t of r.info) m.push(`<div class="m-info">${t}</div>`);
  if (!r.fouten.length) {
    if (DS.model !== "umd") m.push(`<div class="m-info"><b>EMD ↔ destillatie.</b> Bij (bijna) gelijke molaire verdampingswarmtes doet elke mol die condenseert een mol van de andere component verdampen: N<sub>B</sub> = −N<sub>A</sub>, geen bulkstroom. Daarom blijven L en V constant per sectie en is de werklijn recht.</div>`);
    if (DS.model !== "emd") m.push(`<div class="m-info"><b>UMD ↔ absorptie en strippen.</b> Het dragergas lost niet op en het absorptiemiddel verdampt niet: enkel A gaat over het grensvlak. Gevolg: k′<sub>y</sub> = k<sub>y</sub>/(1 − y)<sub>LM</sub>, V verandert over de kolom (dN<sub>A</sub> = V dy/(1 − y)) en bij geconcentreerd gas rekenen met X en Y. Onder ongeveer 10 % mag je de correctie verwaarlozen.</div>`);
    if (r.p.yi > 0.9 && DS.model !== "emd") m.push(`<div class="m-waarsch">y<sub>Ai</sub> nadert 1: de dampdruk nadert de totale druk (de vloeistof kookt) en de UMD-flux ln[(1 − y<sub>A</sub>)/(1 − y<sub>Ai</sub>)] gaat naar oneindig.</div>`);
  }
  $("#dmeldingen").innerHTML = m.join("");
}

// ---------------------------------------------------------------- concentratieprofiel
function dTekenProfiel(r) {
  const svg = $("#dprof"); svg.innerHTML = "";
  if (r.fouten.length) { txt(svg, 320, 230, "Geen profiel: controleer de invoer.", "s-lab", "middle"); $("#dlegenda").innerHTML = ""; return; }
  const W = 640, H = 460, Mg = { l: 60, r: 16, t: 26, b: 48 }, Z = r.p.Z;
  const A = assenKader(svg, W, H, Mg, [-0.18 * Z, 1.25 * Z], [0, 1], "z, afstand tot het grensvlak (mm)", "molfractie in de gasfase", { gy: 0.1 });
  const dfs = el("defs", {}, svg), cpp = el("clipPath", { id: "dclipP" }, dfs); el("rect", { x: A.sx(0), y: Mg.t, width: A.sx(Z) - A.sx(0), height: A.ph }, cpp);
  // zones: vloeistof (links), film, bulk
  el("rect", { x: A.sx(-0.18 * Z), y: Mg.t, width: A.sx(0) - A.sx(-0.18 * Z), height: A.ph, class: "b-vlak" }, svg);
  el("rect", { x: A.sx(Z), y: Mg.t, width: A.sx(1.25 * Z) - A.sx(Z), height: A.ph, fill: "var(--rood)", "fill-opacity": 0.06 }, svg);
  el("line", { x1: A.sx(0), x2: A.sx(0), y1: Mg.t, y2: Mg.t + A.ph, stroke: "var(--blauw)", "stroke-width": 2 }, svg);
  el("line", { x1: A.sx(Z), x2: A.sx(Z), y1: Mg.t, y2: Mg.t + A.ph, class: "s-diag" }, svg);
  txt(svg, A.sx(-0.09 * Z), Mg.t - 8, "vloeistof", "t-vl", "middle");
  txt(svg, A.sx(0.5 * Z), Mg.t - 8, "stilstaande gasfilm (Z_T = " + f(Z, 2) + " mm)", "t-damp", "middle");
  txt(svg, A.sx(1.125 * Z), Mg.t - 8, "gasbulk", "t-damp", "middle");
  const P = (s, y) => [A.sx(s * Z), A.sy(y)];
  const lijn = (fn, B, cls, dash, ref) => {
    const pts = []; for (let i = 0; i <= 200; i++) { const s = i / 200, y = fn(s); pts.push(P(s, B ? 1 - y : y)); }
    pts.push(P(1.25, B ? 1 - fn(1) : fn(1)));
    const e = el("polyline", { points: pts.map((q) => q[0].toFixed(1) + "," + q[1].toFixed(1)).join(" "), fill: "none",
      stroke: ref ? "var(--ref)" : B ? "var(--zacht)" : "var(--tekst)", "stroke-width": ref ? 1.5 : B ? 2 : 2.6 }, svg);
    if (dash) e.setAttribute("stroke-dasharray", dash);
  };
  const m = DS.model;
  if (DREF && !DREF.fouten.length && Math.abs(DREF.p.Z - Z) < 1e-9) {
    if (DREF.p.model !== "umd") { lijn(DREF.yE, false, "", "5 3", true); }
    if (DREF.p.model !== "emd") { lijn(DREF.yU, false, "", "5 3", true); }
  }
  if (m !== "umd") { lijn(r.yE, false, "", m === "beide" ? "8 5" : null); lijn(r.yE, true, "", m === "beide" ? "8 5" : null); }
  if (m !== "emd") { lijn(r.yU, false, ""); lijn(r.yU, true, ""); }
  // labels
  const lab = (fn, B, s, t, dy) => txt(svg, A.sx(s * Z), A.sy(B ? 1 - fn(s) : fn(s)) + dy, t, B ? "s-labz" : "s-lab", "middle");
  const fnL = m === "emd" ? r.yE : r.yU, up = r.p.yi > r.p.yb;
  lab(fnL, false, 0.62, "y_A" + (m === "beide" ? " (UMD)" : ""), up ? -10 : 18);
  lab(fnL, true, 0.62, "y_B = 1 − y_A" + (m === "beide" ? " (UMD)" : ""), up ? 18 : -10);
  if (m === "beide") { lab(r.yE, false, 0.3, "y_A (EMD)", up ? 18 : -10); lab(r.yE, true, 0.3, "y_B (EMD)", up ? -10 : 18); }
  txt(svg, A.sx(0) - 4, A.sy(r.p.yi) + 4, "y_{Ai}", "s-lab", "end");
  txt(svg, A.sx(1.25 * Z) - 4, A.sy(r.p.yb) + (r.p.yb > 0.06 ? -6 : -6), "y_A = " + f(r.p.yb, 3), "s-lab", "end");
  // positie fluxpijlen
  const xp = A.sx(DS.pos * Z);
  el("line", { x1: xp, x2: xp, y1: Mg.t, y2: Mg.t + A.ph, stroke: "var(--paars)", "stroke-width": 1.2, "stroke-dasharray": "3 3" }, svg);
  txt(svg, xp + 4, Mg.t + A.ph - 6, "pijlen rechts", "s-labv");
  // raaklijnen (helling) bij UMD aan beide filmranden
  if (m !== "emd" && Math.abs(r.dy) > 1e-9) {
    for (const s of [0, 1]) {
      const y = r.yU(s), g = (r.yU(s + (s ? -1e-4 : 1e-4)) - y) / (s ? -1e-4 : 1e-4), d = 0.16;
      el("line", { x1: A.sx((s - d) * Z), x2: A.sx((s + d) * Z), y1: A.sy(y - g * d), y2: A.sy(y + g * d), stroke: "var(--oranje)", "stroke-width": 1.6, "clip-path": "url(#dclipP)" }, svg);
    }
  }
  $("#dlegenda").innerHTML = `<span style="color:var(--tekst)">component A</span><span style="color:var(--zacht)">component B</span>` +
    (m === "beide" ? `<span class="l-q">EMD (streepjes): rechte lijnen</span>` : "") +
    (m !== "emd" ? `<span style="color:var(--oranje)">helling aan grensvlak en bulk (UMD: steilst waar y_A klein is)</span>` : "") +
    (DREF ? `<span class="l-ref">referentie (y_A)</span>` : "");
}

// ---------------------------------------------------------------- flux versus y_Ai
function dTekenFluxGrafiek(r) {
  const svg = $("#dflux"); svg.innerHTML = "";
  if (r.fouten.length) return;
  const W = 640, H = 460, Mg = { l: 76, r: 16, t: 16, b: 48 }, p = r.p;
  const fE = (yi) => r.ky * (yi - p.yb), fU = (yi) => r.ky * Math.log((1 - p.yb) / (1 - yi));
  const ymax = Math.max(fE(0.99), 1e-12) * 2.2, ymin = Math.min(0, fE(0), fU(0)) * 1.1;
  const A = assenKader(svg, W, H, Mg, [0, 1], [ymin, ymax], "y_{Ai} (grensvlak), bij y_A = " + f(p.yb, 3), "N_A  (mol/(m²·s))", { gx: 0.1 });
  const defs = el("defs", {}, svg); const cp = el("clipPath", { id: "dclip" }, defs); el("rect", { x: Mg.l, y: Mg.t, width: A.pw, height: A.ph }, cp);
  const g = el("g", { "clip-path": "url(#dclip)" }, svg);
  const pe = [], pu = [];
  for (let i = 0; i <= 400; i++) { const x = 0.995 * i / 400; pe.push([A.sx(x), A.sy(fE(x))]); pu.push([A.sx(x), A.sy(Math.min(fU(x), ymax * 2))]); }
  if (ymin < 0) el("line", { x1: Mg.l, x2: Mg.l + A.pw, y1: A.sy(0), y2: A.sy(0), class: "s-as" }, svg);
  polyline(g, pe, "s-ev"); polyline(g, pu, "s-wl");
  el("line", { x1: A.sx(p.yb), x2: A.sx(p.yb), y1: Mg.t, y2: Mg.t + A.ph, class: "s-diag" }, svg);
  txt(svg, A.sx(p.yb) + 4, Mg.t + 14, "y_{Ai} = y_A: geen flux", "s-labz");
  el("circle", { cx: A.sx(p.yi), cy: A.sy(r.NE), r: 5, fill: "var(--blauw)" }, svg);
  el("circle", { cx: A.sx(p.yi), cy: A.sy(Math.min(r.NU, ymax)), r: 5, fill: "var(--rood)" }, svg);
  txt(svg, A.sx(0.62), A.sy(fE(0.62)) + 18, "EMD: recht", "s-lab").setAttribute("style", "fill:var(--blauw)");
  const xu = Math.min(0.88, 1 - (1 - p.yb) * Math.exp(-0.8 * ymax / r.ky));
  txt(svg, A.sx(xu) - 8, A.sy(fU(xu)), "UMD: ln-verloop, → ∞ als y_{Ai} → 1", "s-lab", "end").setAttribute("style", "fill:var(--rood)");
  $("#dfluxUitleg").innerHTML = `EMD: N<sub>A</sub> = (Dρ<sub>M</sub>/Z<sub>T</sub>)(y<sub>Ai</sub> − y<sub>A</sub>), lineair in de drijvende kracht. UMD: N<sub>A</sub> = (Dρ<sub>M</sub>/Z<sub>T</sub>) ln[(1 − y<sub>A</sub>)/(1 − y<sub>Ai</sub>)]. Bij kleine molfracties vallen beide samen (ln(1 + ε) ≈ ε); de bulkstroom helpt A bij UMD steeds meer naarmate y<sub>Ai</sub> stijgt. Nu: EMD ${fdif(r.NE)}, UMD ${fdif(r.NU)} mol/(m²·s).`;
}

// ---------------------------------------------------------------- correctiefactor
function dTekenFactor(r) {
  const svg = $("#dfac"); svg.innerHTML = "";
  if (r.fouten.length) return;
  const W = 640, H = 460, Mg = { l: 60, r: 16, t: 16, b: 48 }, p = r.p;
  const fac = (yi) => 1 / lmGem(1 - p.yb, 1 - yi);
  const ymax = Math.max(3, r.fac * 1.15);
  const A = assenKader(svg, W, H, Mg, [0, 1], [1, ymax], "y_{Ai} (grensvlak), bij y_A = " + f(p.yb, 3), "N_A(UMD)/N_A(EMD) = 1/(1 − y_A)_{LM}", { gx: 0.1 });
  const defs = el("defs", {}, svg); const cp = el("clipPath", { id: "dclip2" }, defs); el("rect", { x: Mg.l, y: Mg.t, width: A.pw, height: A.ph }, cp);
  const g = el("g", { "clip-path": "url(#dclip2)" }, svg);
  el("rect", { x: Mg.l, y: A.sy(1.1), width: A.pw, height: A.sy(1) - A.sy(1.1), fill: "var(--groen)", "fill-opacity": 0.12 }, g);
  txt(svg, Mg.l + A.pw - 6, A.sy(1.1) - 5, "minder dan 10 % verschil", "s-labz", "end");
  const pts = []; for (let i = 0; i <= 400; i++) { const x = 0.995 * i / 400; pts.push([A.sx(x), A.sy(Math.min(fac(x), ymax * 2))]); }
  polyline(g, pts, "s-wl");
  if (DREF && !DREF.fouten.length) el("circle", { cx: A.sx(DREF.p.yi), cy: A.sy(DREF.fac), r: 5, fill: "var(--ref)" }, svg);
  el("circle", { cx: A.sx(p.yi), cy: A.sy(Math.min(r.fac, ymax)), r: 5.5, class: "s-punt" }, svg);
  txt(svg, A.sx(p.yi) + 8, A.sy(Math.min(r.fac, ymax)) + 4, "factor " + f(r.fac, 3), "s-labr");
  $("#dfacUitleg").innerHTML = `N<sub>A</sub>(UMD) = N<sub>A</sub>(EMD)/(1 − y<sub>A</sub>)<sub>LM</sub>, met (1 − y<sub>A</sub>)<sub>LM</sub> het logaritmisch gemiddelde van 1 − y<sub>A</sub> = ${f(1 - p.yb, 4)} en 1 − y<sub>Ai</sub> = ${f(1 - p.yi, 4)}: ${f(r.lm, 4)}. Omdat (1 − y)<sub>LM</sub> &lt; 1 is de UMD-flux altijd groter. Met y<sub>A</sub> = 0: factor 1.07 bij y<sub>Ai</sub> = 0.128 (Vb 2.2), 1.39 bij 0.5.`;
}

// ---------------------------------------------------------------- filmschema met fluxpijlen
function dTekenFilm(r) {
  const svg = $("#dfilm"); svg.innerHTML = "";
  if (r.fouten.length) return;
  const modellen = DS.model === "beide" ? ["emd", "umd"] : [DS.model];
  const fl = modellen.map((m) => r.flux(m, DS.pos));
  const maxv = Math.max(1e-30, ...fl.map((q) => Math.max(Math.abs(q.NA), Math.abs(q.JA), Math.abs(q.cB))));
  const x0 = 175, Lmax = 120;
  txt(svg, 6, 16, "fluxen op z/Z_T = " + f(DS.pos, 2) + "  (→ = weg van het grensvlak)", "t-zacht");
  // kleine film bovenaan
  el("rect", { x: 20, y: 28, width: 40, height: 40, class: "b-vlak" }, svg); txt(svg, 40, 82, "vloeistof", "t-vl", "middle");
  el("rect", { x: 60, y: 28, width: 200, height: 40, fill: "var(--rood)", "fill-opacity": 0.05, stroke: "var(--rand)" }, svg);
  txt(svg, 160, 82, "gasfilm", "t-damp", "middle"); txt(svg, 300, 82, "bulk", "t-damp", "middle");
  el("line", { x1: 60, x2: 60, y1: 28, y2: 68, stroke: "var(--blauw)", "stroke-width": 2 }, svg);
  el("line", { x1: 60 + 200 * DS.pos, x2: 60 + 200 * DS.pos, y1: 24, y2: 72, stroke: "var(--paars)", "stroke-width": 1.5, "stroke-dasharray": "3 2" }, svg);
  let y = 112;
  const rij = (lab, v, kleur, dik) => {
    txt(svg, 8, y + 4, lab, "t-gew");
    const L = Math.abs(v) / maxv * Lmax;
    if (L < 2) { el("circle", { cx: x0 + 0.5 * Lmax, cy: y, r: 2.5, fill: kleur }, svg); txt(svg, x0 + 0.5 * Lmax + 8, y + 4, "0", "t-zacht"); }
    else {
      const xa = x0 + (v > 0 ? 0 : Lmax), xb = xa + (v > 0 ? L : -L);
      const e = el("line", { x1: xa, y1: y, x2: xb, y2: y, stroke: kleur, "stroke-width": dik }, svg);
      const s = v > 0 ? 1 : -1;
      el("polygon", { points: `${xb + s * 6},${y} ${xb - s * 3},${y - 5} ${xb - s * 3},${y + 5}`, fill: kleur }, svg);
      void e;
    }
    y += 24;
  };
  modellen.forEach((m, i) => {
    const q = fl[i];
    txt(svg, 8, y, m === "emd" ? "EMD (N = 0)" : "UMD (N = N_A, N_B = 0)", "t-gew").setAttribute("font-weight", "700");
    y += 22;
    rij("A diffusie J_A", q.JA, "var(--tekst)", 2.2);
    rij("A bulkstroom y_A·N", q.cA, "var(--paars)", 2.2);
    rij("A totaal N_A", q.NA, "var(--tekst)", 4.5);
    rij("B diffusie J_B", q.JB, "var(--zacht)", 2.2);
    rij("B bulkstroom y_B·N", q.cB, "var(--paars)", 2.2);
    rij("B totaal N_B", q.NB, "var(--zacht)", 4.5);
    y += 4;
    txt(svg, 8, y - 4, `y_A = ${f(q.y, 3)};  N_A = ${fdifPlat(q.NA)} mol/(m²·s)`, "t-zacht");
    y += 22;
  });
  if (DS.model !== "emd") txt(svg, 8, Math.min(y + 4, 600), "UMD: de bulkstroom van B heft J_B precies op.", "t-zacht");
}

// ---------------------------------------------------------------- tabel
function dTekenTabel(r) {
  const ref = DREF;
  const kol = (lab, fn, eenh) => {
    const v = !r.fouten.length ? fn(r) : NaN, rv = ref && !ref.fouten.length ? fn(ref) : undefined;
    const fm = (x) => typeof x === "string" ? x : fdif(x);
    return `<tr><td>${lab}</td><td class="w">${fm(v)}${eenh ? " " + eenh : ""}</td>${DREF ? `<td class="r">${rv === undefined ? "–" : fm(rv)}</td>` : ""}</tr>`;
  };
  const kop = (t) => `<table><thead><tr><th>${t}</th><th style="text-align:right">nu</th>${DREF ? '<th style="text-align:right">ref.</th>' : ""}</tr></thead><tbody>`;
  const t1 = kop("Gas en film") + kol("ρ<sub>M</sub> = P/(RT)", (x) => x.rho, "mol/m³") + kol("D", (x) => x.p.D, "cm²/s") + kol("Z<sub>T</sub>", (x) => x.p.Z, "mm") +
    kol("k<sub>y</sub> = Dρ<sub>M</sub>/Z<sub>T</sub>", (x) => x.ky, "mol/(m²·s)") + kol("k′<sub>y</sub> = k<sub>y</sub>/(1 − y)<sub>LM</sub>", (x) => x.ky * x.fac, "mol/(m²·s)") + "</tbody></table>";
  const t2 = kop("Samenstellingen") + kol("y<sub>Ai</sub> (grensvlak)", (x) => x.p.yi) + kol("y<sub>A</sub> (bulk)", (x) => x.p.yb) + kol("y<sub>Ai</sub> − y<sub>A</sub>", (x) => x.dy) +
    kol("(1 − y<sub>A</sub>)<sub>LM</sub>", (x) => x.lm) + kol("1/(1 − y<sub>A</sub>)<sub>LM</sub>", (x) => x.fac) + "</tbody></table>";
  const t3 = kop("Fluxen (mol/(m²·s))") + kol("N<sub>A</sub> EMD", (x) => x.NE) + kol("N<sub>A</sub> UMD", (x) => x.NU) + kol("N<sub>A</sub> UMD (kmol/(m²·h))", (x) => x.NU * 3.6) +
    kol("verschil UMD − EMD", (x) => x.NU - x.NE) + "</tbody></table>";
  $("#dtabellen").innerHTML = t1 + t2 + t3;
  $("#dtabellen").classList.toggle("metref", !!DREF);
  if (r.fouten.length) { $("#ddetail").innerHTML = ""; return; }
  let h = `<table><thead><tr><th>z/Z<sub>T</sub></th><th>y<sub>A</sub> EMD</th><th>y<sub>A</sub> UMD</th><th>J<sub>A</sub> UMD</th><th>y<sub>A</sub>·N UMD</th><th>J<sub>B</sub> UMD</th><th>y<sub>B</sub>·N UMD</th></tr></thead><tbody>`;
  for (let i = 0; i <= 10; i++) { const s = i / 10, q = r.flux("umd", s); h += `<tr><td>${f(s, 1)}</td><td>${f(r.yE(s), 4)}</td><td>${f(q.y, 4)}</td><td>${fdifPlat(q.JA)}</td><td>${fdifPlat(q.cA)}</td><td>${fdifPlat(q.JB)}</td><td>${fdifPlat(q.cB)}</td></tr>`; }
  $("#ddetail").innerHTML = h + "</tbody></table>";
}

// ---------------------------------------------------------------- tabbladen, referentie, registratie
function dKiesTab(t) {
  dTab = t;
  document.querySelectorAll("#dtabs [data-dtab]").forEach((x) => { x.classList.toggle("aan", x.dataset.dtab === t); x.setAttribute("aria-selected", x.dataset.dtab === t); });
  for (const k of ["prof", "flux", "fac"]) $("#dtab-" + k).hidden = k !== t;
}
function koppelDif() {
  document.querySelectorAll("#dtabs [data-dtab]").forEach((b) => b.addEventListener("click", () => { dKiesTab(b.dataset.dtab); dUpdate(true); }));
}
MODI.dif = {
  kern: "#dkern", main: "#main-dif", aside: "#dinvoer",
  sub: "Diffusie door een stilstaande film: equimolair (EMD) en unimoleculair (UMD)",
  std: DSTD, presets: DPRESETS, get st() { return DS; }, set st(v) { DS = v; },
  bouw() { bouwDifInvoer(); koppelDif(); }, sync: dSync, update: dUpdate,
  heeftRef: () => !!DREF,
  ref() { DREF = DREF ? null : dLaatste; zetRefKnop(!!DREF); dUpdate(); },
  extraHash: ["tab"], leesExtra(p) { if (p.has("tab") && ["prof", "flux", "fac"].includes(p.get("tab"))) dKiesTab(p.get("tab")); },
  schrijfExtra(p) { if (dTab !== "prof") p.set("tab", dTab); },
};
