"use strict";
// =====================================================================
// Tabblad extractie: gedeeltelijk mengbare oplosmiddelen, ternair diagram aceton – MIK – water (25 °C)
// Massabasis. Samenstellingen als (a, w): massafractie aceton en water; MIK s = 1 − a − w.
// Evenwichtsgegevens (tie lines) uit H6_figuren.py (McCabe, Smith & Harriott, gedigitaliseerd):
// per rij [x_A raffinaat, MIK in raffinaat, y_A extract, water in extract]. Laatste rij = plooipunt.
// Kleuren: raffinaat blauw, extract paars, balanslijnen (door Δ) rood.
// =====================================================================
const EXT_TIE = [[0.0,0.019,0.0,0.018],[0.005,0.01902,0.01019,0.01857],[0.01,0.01906,0.02022,0.01925],[0.015,0.01912,0.03011,0.02001],[0.02,0.0192,0.03985,0.02094],[0.025,0.0193,0.04945,0.02199],[0.03,0.0194,0.05891,0.02291],[0.035,0.01954,0.06824,0.02358],[0.04,0.01975,0.07742,0.02415],[0.045,0.02,0.08647,0.02473],[0.05,0.02028,0.09539,0.02546],[0.055,0.02055,0.10417,0.02631],[0.06,0.0208,0.11283,0.02722],[0.065,0.02104,0.12135,0.02815],[0.07,0.02129,0.12975,0.0291],[0.075,0.02155,0.13803,0.03008],[0.08,0.02179,0.14618,0.03105],[0.085,0.02201,0.1542,0.03199],[0.09,0.0222,0.16211,0.03289],[0.095,0.02235,0.1699,0.03379],[0.1,0.02247,0.17757,0.0347],[0.105,0.02257,0.18512,0.03565],[0.11,0.02269,0.19256,0.03664],[0.115,0.02282,0.19989,0.03763],[0.12,0.023,0.2071,0.03861],[0.125,0.02327,0.2142,0.03956],[0.13,0.02364,0.22119,0.04049],[0.135,0.02409,0.22807,0.04141],[0.14,0.0246,0.23485,0.04231],[0.145,0.02514,0.24152,0.0432],[0.15,0.0257,0.24808,0.04404],[0.155,0.0263,0.25454,0.04484],[0.16,0.02696,0.2609,0.04567],[0.165,0.02769,0.26715,0.04656],[0.17,0.02845,0.2733,0.04755],[0.175,0.02922,0.27935,0.04866],[0.18,0.03,0.28531,0.04986],[0.185,0.03079,0.29116,0.05109],[0.19,0.03161,0.29692,0.05233],[0.195,0.03245,0.30258,0.05356],[0.2,0.03331,0.30815,0.05476],[0.205,0.03416,0.31362,0.05597],[0.21,0.035,0.319,0.0572],[0.215,0.03583,0.32428,0.0585],[0.22,0.03665,0.32947,0.05986],[0.225,0.03746,0.33457,0.06131],[0.23,0.03829,0.33958,0.06285],[0.235,0.03913,0.3445,0.06447],[0.24,0.04,0.34932,0.06613],[0.245,0.04089,0.35406,0.06782],[0.25,0.04179,0.35871,0.06952],[0.255,0.04271,0.36327,0.07122],[0.26,0.04365,0.36774,0.07294],[0.265,0.04462,0.37213,0.07469],[0.27,0.0456,0.37642,0.07645],[0.275,0.04659,0.38064,0.07825],[0.28,0.04758,0.38476,0.08008],[0.285,0.04859,0.3888,0.08194],[0.29,0.04965,0.39276,0.08383],[0.295,0.05078,0.39663,0.08575],[0.3,0.052,0.40042,0.08771],[0.305,0.05333,0.40413,0.08969],[0.31,0.05477,0.40775,0.0917],[0.315,0.05631,0.41129,0.09373],[0.32,0.05795,0.41475,0.09578],[0.325,0.05968,0.41813,0.09784],[0.33,0.0615,0.42143,0.09991],[0.335,0.06342,0.42466,0.10199],[0.34,0.06547,0.4278,0.10408],[0.345,0.06765,0.43087,0.10618],[0.35,0.06996,0.43386,0.1083],[0.355,0.07241,0.43678,0.11043],[0.36,0.075,0.43962,0.11257],[0.365,0.07777,0.44238,0.11472],[0.37,0.08075,0.44507,0.11687],[0.375,0.08394,0.44769,0.11904],[0.38,0.0873,0.45024,0.12121],[0.385,0.09082,0.45272,0.12338],[0.39,0.0945,0.45513,0.12557],[0.395,0.09836,0.45746,0.12782],[0.4,0.10244,0.45973,0.13015],[0.405,0.10674,0.46194,0.13256],[0.41,0.11127,0.46407,0.13509],[0.415,0.11602,0.46614,0.13768],[0.42,0.121,0.46815,0.14036],[0.425,0.12623,0.47009,0.1432],[0.43,0.13174,0.47197,0.14625],[0.435,0.13756,0.47378,0.14956],[0.44,0.1437,0.47554,0.15315],[0.445,0.15017,0.47724,0.15712],[0.45,0.157,0.47887,0.16152],[0.455,0.16416,0.48045,0.1664],[0.46,0.17199,0.48198,0.17176],[0.465,0.18101,0.48345,0.1776],[0.47,0.1922,0.48486,0.18431],[0.475,0.206,0.48622,0.19286],[0.48,0.22417,0.48753,0.20244],[0.485,0.23917,0.48878,0.21],[0.488,0.24435,0.48951,0.21],[0.49,0.255,0.49,0.255]];
const ESTD = { schak: "een", F: 100, zF: 0.40, S: 100, nk: 2, rec: 99, delta: true, ties: true, svrij: true, zoom: "drie" };
const EPRESETS = [
  { naam: "Eén trap: F = 100 kg (40 % aceton), S = 100 kg MIK", s: {} },
  { naam: "Eén trap met 50 kg MIK", s: { S: 50 } },
  { naam: "Kruisstroom: 2 trappen × 50 kg MIK", s: { schak: "kruis", S: 50, nk: 2 } },
  { naam: "Eén trap: te weinig MIK (5 kg): geen extractfase", s: { S: 5 } },
  { naam: "Tegenstroom (Vb 6.3): S = 100 kg/h, 99 % aceton naar het extract", s: { schak: "tegen" } },
  { naam: "Tegenstroom met S = 51 kg/h (≈ 1.5 S_min)", s: { schak: "tegen", S: 51 } },
  { naam: "Tegenstroom met S = 200 kg/h", s: { schak: "tegen", S: 200 } },
  { naam: "Tegenstroom met S = 53 kg/h: Δ op oneindig", s: { schak: "tegen", S: 53 } },
];
// eigen bisectie: null als er geen tekenwissel is (core.bisect geeft altijd een waarde terug)
function eBisect(fn, a, b, n = 80) {
  let fa = fn(a); const fb = fn(b);
  if (!(fa * fb <= 0)) return null;
  for (let i = 0; i < n; i++) { const m = (a + b) / 2, fm = fn(m); if (fa * fm <= 0) b = m; else { a = m; fa = fm; } }
  return (a + b) / 2;
}
let ES = Object.assign({}, ESTD), EREF = null, eLaatste = null, eTab = "tri";
const EVELDEN = {};

// ---------------------------------------------------------------- evenwicht
const eLin = (k, x) => {     // interpolatie in EXT_TIE: kolom 0 → kolom k
  const T = EXT_TIE; if (x <= T[0][0]) return T[0][k];
  for (let i = 1; i < T.length; i++) if (x <= T[i][0]) { const t = (x - T[i - 1][0]) / (T[i][0] - T[i - 1][0]); return T[i - 1][k] + t * (T[i][k] - T[i - 1][k]); }
  return T[T.length - 1][k];
};
const XPLOOI = 0.49;
const eRaf = (x) => [x, 1 - x - eLin(1, x)];                       // raffinaattak
const eYvanX = (x) => eLin(2, x);
const eExtW = (y) => {      // water in extract op de extracttak, als functie van y_A
  const T = EXT_TIE; if (y <= T[0][2]) return T[0][3];
  for (let i = 1; i < T.length; i++) if (y <= T[i][2]) { const t = (y - T[i - 1][2]) / (T[i][2] - T[i - 1][2]); return T[i - 1][3] + t * (T[i][3] - T[i - 1][3]); }
  return T[T.length - 1][3];
};
const eExt = (y) => [y, eExtW(y)];                                  // extracttak
const eXvanY = (y) => eBisect((x) => eYvanX(x) - y, 0, XPLOOI, 60);
const eTie = (x) => ({ R: eRaf(x), E: eExt(eYvanX(x)) });
// takken als polylijnen (voor snijpunten en tekenen)
const E_TAK = EXT_TIE.map((r) => [r[2], r[3]]);
const R_TAK = EXT_TIE.map((r) => [r[0], 1 - r[0] - r[1]]);

const vsub = (p, q) => [p[0] - q[0], p[1] - q[1]];
const vadd = (p, q) => [p[0] + q[0], p[1] + q[1]];
const vmul = (p, k) => [p[0] * k, p[1] * k];
const kruis = (u, v) => u[0] * v[1] - u[1] * v[0];
const afst = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);

// tie line door een mengpunt M: geeft {x, R, E, t} of null (één fase)
function eTieDoor(M) {
  const g = (x) => { const T = eTie(x); return kruis(vsub(T.E, T.R), vsub(M, T.R)); };
  const n = 200; let vx = 0, vg = g(0);
  for (let i = 1; i <= n; i++) {
    const x = XPLOOI * i / n * 0.9999, gx = g(x);
    if (vg === 0 || vg * gx < 0) {
      const xs = vg === 0 ? vx : eBisect(g, vx, x, 60), T = eTie(xs), d = vsub(T.E, T.R);
      const t = (vsub(M, T.R)[0] * d[0] + vsub(M, T.R)[1] * d[1]) / (d[0] * d[0] + d[1] * d[1]);
      if (t > 1e-9 && t < 1 - 1e-9) return { x: xs, R: T.R, E: T.E, t };
    }
    vx = x; vg = gx;
  }
  return null;
}
// snijpunten van de rechte P0 + u·d met een polylijn
function eSnij(P0, d, tak) {
  const uit = [];
  for (let i = 1; i < tak.length; i++) {
    const A = tak[i - 1], B = tak[i], e = vsub(B, A), den = kruis(d, e);
    if (Math.abs(den) < 1e-14) continue;
    const w = vsub(A, P0), u = kruis(w, e) / den, v = kruis(w, d) / den;
    if (v >= -1e-12 && v <= 1 + 1e-12) uit.push({ u, P: vadd(P0, vmul(d, u)) });
  }
  return uit;
}
// stroom als massavector [aceton, water, totaal]
const eStroom = (m, c) => ({ m, c, a: m * c[0], w: m * c[1] });
function eMeng(A, B) { const m = A.m + B.m; return eStroom(m, [(A.a + B.a) / m, (A.w + B.w) / m]); }
// één evenwichtstrap: voeding + oplosmiddel → E en R
function eTrap(Fs, Ss) {
  const M = eMeng(Fs, Ss), T = eTieDoor(M.c);
  if (!T) return { M, fout: true };
  const E = M.m * afst(M.c, T.R) / afst(T.E, T.R);
  return { M, x: T.x, E: eStroom(E, T.E), R: eStroom(M.m - E, T.R) };
}
// grenzen bij één trap: M op de binodale curve langs de rechte F–S
function eGrenzenEen(Fs, Sc) {
  const d = vsub(Sc, Fs.c);
  const r = eSnij(Fs.c, d, R_TAK).filter((q) => q.u > 0 && q.u < 1), e = eSnij(Fs.c, d, E_TAK).filter((q) => q.u > 0 && q.u < 1);
  const lever = (u) => Fs.m * u / (1 - u);       // M = F + u(S − F)  →  S/F = u/(1 − u)
  return { Smin: r.length ? lever(Math.min(...r.map((q) => q.u))) : NaN, Smax: e.length ? lever(Math.max(...e.map((q) => q.u))) : NaN,
    Mmin: r.length ? r.reduce((a, b) => (a.u < b.u ? a : b)).P : null, Mmax: e.length ? e.reduce((a, b) => (a.u > b.u ? a : b)).P : null };
}
// tegenstroom met gegeven raffinaat x_RN
function eTegenBasis(Fs, Ss, xRN) {
  const M = eMeng(Fs, Ss), RN = eRaf(xRN);
  const kand = eSnij(RN, vsub(M.c, RN), E_TAK).filter((q) => q.u > 1 + 1e-9);
  if (!kand.length) return null;
  const E1c = kand.reduce((a, b) => (a.u < b.u ? a : b)).P;
  const E1m = M.m * afst(M.c, RN) / afst(E1c, RN);
  const E1 = eStroom(E1m, E1c), R = eStroom(M.m - E1m, RN);
  if (!(R.m > 0)) return null;
  return { M, E1, RN: R };
}
function eTegen(Fs, Ss, rec) {
  const doel = (1 - rec / 100) * Fs.a;
  const T1 = eTrap(Fs, Ss); if (T1.fout) return { fout: "M ligt buiten het tweefasengebied: te weinig of te veel oplosmiddel." };
  const g = (x) => { const b = eTegenBasis(Fs, Ss, x); return b ? b.RN.a - doel : NaN; };
  let hi = T1.x;     // met één trap: R_1 = tie line door M
  if (!(g(hi) > 0)) return { fout: "Eén trap volstaat al: verhoog de gevraagde terugwinning.", eenTrap: T1 };
  const xRN = eBisect(g, 1e-9, hi, 70); if (xRN === null) return { fout: "Geen oplossing voor het eindraffinaat." };
  const B = eTegenBasis(Fs, Ss, xRN);
  const D = { m: Fs.m - B.E1.m, a: Fs.a - B.E1.a, w: Fs.w - B.E1.w };     // Δ = F − E1 = R_N − S
  const oneindig = Math.abs(D.m) < 1e-6 * Fs.m;
  const Dc = oneindig ? null : [D.a / D.m, D.w / D.m];
  const trappen = []; let E = B.E1, xv = Fs.c[0], N = Infinity;
  for (let n = 1; n <= 200; n++) {
    const xn = eXvanY(E.c[0]); if (xn === null) break;
    const Rc = eRaf(xn);
    const st = { n, E: E.c, R: Rc, Em: E.m };
    trappen.push(st);
    if (xn <= xRN + 1e-12) { N = n - 1 + (xv - xRN) / (xv - xn); break; }
    if (xv - xn < 1e-7) break;     // pinch
    const dir = oneindig ? [D.a, D.w] : vsub(Dc, Rc);
    const ks = eSnij(Rc, dir, E_TAK).filter((q) => Math.abs(q.u) > 1e-12);
    if (!ks.length) break;
    // kies het snijpunt dichtst bij R_n waarvan het midden in het tweefasengebied ligt
    ks.sort((p, q) => Math.abs(p.u) - Math.abs(q.u));
    const k = ks.find((q) => eTieDoor(vmul(vadd(Rc, q.P), 0.5))) || ks[0];
    // massa's: R_n − E_{n+1} = Δ
    const Rmass = (D.a - D.m * k.P[0]) / (Rc[0] - k.P[0]);
    st.Rm = Rmass;
    E = eStroom(Rmass - D.m, k.P);
    xv = xn;
  }
  return { M: B.M, E1: B.E1, RN: B.RN, xRN, D, Dc, oneindig, trappen, N };
}
// minimale oplosmiddelhoeveelheid bij tegenstroom: een rechte door Δ valt samen met een tie line (pinch).
// Test zonder delen door Δ_m (werkt ook als Δ op oneindig ligt): v = (Δ_a − Δ_m·R_a, Δ_w − Δ_m·R_w).
function ePinchVrij(Fs, Ss, rec) {
  const r = eTegen(Fs, Ss, rec); if (r.fout || !r.D) return { ok: false, r };
  const x1 = eXvanY(r.E1.c[0]); if (x1 === null) return { ok: false, r };
  let teken = 0, xp = null;
  for (let i = 0; i <= 300; i++) {
    const x = r.xRN + (x1 - r.xRN) * i / 300, T = eTie(x);
    const v = [r.D.a - r.D.m * T.R[0], r.D.w - r.D.m * T.R[1]], g = kruis(vsub(T.E, T.R), v);
    const sg = Math.sign(g); if (!sg) continue;
    if (teken && sg !== teken) { xp = x; return { ok: false, r, xp }; }
    teken = sg;
  }
  return { ok: true, r };
}
function eSminTegen(Fs, Sc, rec) {
  const ok = (S) => ePinchVrij(Fs, eStroom(S, Sc), rec).ok;
  const g1 = eGrenzenEen(Fs, Sc);
  let lo = (g1.Smin || 1) * 1.0001, hi = Math.max(lo * 2, 50);
  let k = 0; while (!ok(hi) && k++ < 12) hi *= 2;
  if (!ok(hi)) return NaN;
  if (ok(lo)) return lo;
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (ok(m)) hi = m; else lo = m; }
  return hi;
}

// ---------------------------------------------------------------- rekenen per schakeling
let eSminCache = { key: "", v: NaN };
function berekenExt(p) {
  const out = { p, fouten: [], waarsch: [], info: [] };
  if (!(p.F > 0) || !(p.S > 0)) { out.fouten.push("F en S moeten positief zijn."); return out; }
  if (!(p.zF > 0 && p.zF < 1)) { out.fouten.push("z<sub>F</sub> moet tussen 0 en 1 liggen."); return out; }
  const Fs = eStroom(p.F, [p.zF, 1 - p.zF]), Sc = [0, 0];
  out.Fs = Fs; out.Sc = Sc;
  out.g1 = eGrenzenEen(Fs, Sc);
  if (p.zF > XPLOOI) out.info.push(`De voeding (${f(p.zF, 2)} aceton) ligt boven het plooipunt (≈ 0.49): pas na voldoende MIK komt het mengpunt in het tweefasengebied.`);
  if (p.schak === "een" || p.schak === "kruis") {
    const n = p.schak === "een" ? 1 : Math.max(1, Math.round(p.nk));
    out.trappen = []; let R = Fs;
    for (let k = 1; k <= n; k++) {
      const T = eTrap(R, eStroom(p.S, Sc));
      if (T.fout) {
        const M = T.M.c, opRaf = M[1] > 0.3 || afst(M, eRaf(0)) < afst(M, eExt(0)) && M[0] < 0.3;
        out.fouten.push(`Trap ${k}: het mengpunt M ligt buiten het tweefasengebied, er ontstaat maar één vloeistoffase. ` +
          (k === 1 ? (p.S < out.g1.Smin ? `Te weinig MIK: alles lost op in de waterfase (S<sub>min</sub> ≈ ${f(out.g1.Smin, 1)} kg).` : p.S > out.g1.Smax ? `Te veel MIK: al het water lost op in het MIK (S<sub>max</sub> ≈ ${f(out.g1.Smax, 0)} kg).` : "")
            : "Kies meer oplosmiddel per trap."));
        void opRaf; out.Mfout = T.M; break;
      }
      out.trappen.push(Object.assign({ k, F: R }, T)); R = T.R;
    }
    if (!out.fouten.length) {
      const Ea = out.trappen.reduce((s, t) => s + t.E.a, 0), Em = out.trappen.reduce((s, t) => s + t.E.m, 0), Ew = out.trappen.reduce((s, t) => s + t.E.w, 0);
      out.rec = 100 * Ea / Fs.a; out.Rlaatst = R; out.Etot = { m: Em, a: Ea, w: Ew };
      out.svrij = Ea / (Ea + Ew); out.Stot = p.S * out.trappen.length;
    }
    return out;
  }
  // tegenstroom
  const r = eTegen(Fs, eStroom(p.S, Sc), p.rec);
  if (r.fout) { out.fouten.push(r.fout); return out; }
  Object.assign(out, r);
  const key = [p.F, p.zF, p.rec].join("|");
  if (eSminCache.key !== key) eSminCache = { key, v: eSminTegen(Fs, Sc, p.rec) };
  out.Smin = eSminCache.v;
  if (!isFinite(r.N)) out.fouten.push(`Pinch: een rechte door Δ valt samen met een tie line, oneindig veel trappen. Kies meer oplosmiddel dan S<sub>min</sub> ≈ ${f(out.Smin, 1)} kg/h.`);
  out.rec = p.rec; out.svrij = r.E1.a / (r.E1.a + r.E1.w);
  if (r.oneindig) out.info.push("F − E<sub>1</sub> = 0: Δ ligt op oneindig, alle balanslijnen zijn evenwijdig.");
  return out;
}

// ---------------------------------------------------------------- invoer
function bouwExtInvoer() {
  const p = $("#einvoer"); p.innerHTML = "<h2>Invoer extractie</h2>";
  const opt = { st: () => ES, upd: (snel) => eUpdate(snel), reg: EVELDEN, pref: "e" };
  const veld = (fs, id, lab, def) => maakVeld(fs, id, lab, Object.assign({}, opt, def));
  let fs = document.createElement("fieldset"); fs.innerHTML = "<legend>Systeem en schakeling</legend>";
  const u0 = document.createElement("div"); u0.className = "uitleg";
  u0.innerHTML = "Aceton (A) uit water met MIK als oplosmiddel, 25 °C, massafracties. Water en MIK zijn gedeeltelijk mengbaar (type I, met plooipunt).";
  fs.appendChild(u0);
  const k = document.createElement("div"); k.className = "keuze";
  k.innerHTML = [["een", "één trap"], ["kruis", "kruisstroom"], ["tegen", "tegenstroom"]]
    .map(([v, t]) => `<label><input type="radio" name="eschak" value="${v}"> <span>${t}</span></label>`).join("");
  k.querySelectorAll("input").forEach((r) => r.addEventListener("change", () => { ES.schak = r.value; eUpdate(); }));
  fs.appendChild(k); p.appendChild(fs);

  fs = document.createElement("fieldset"); fs.innerHTML = "<legend>Voeding en oplosmiddel</legend>";
  veld(fs, "F", "F (kg)", { min: 1, max: 1000, log: true, rond: (v) => +v.toPrecision(3) });
  veld(fs, "zF", "z<sub>F</sub> (aceton)", { min: 0.02, max: 0.6, dstep: 0.01, rond: (v) => +v.toFixed(3) });
  veld(fs, "S", "S (kg MIK)", { min: 1, max: 5000, log: true, rond: (v) => +v.toPrecision(3) });
  veld(fs, "nk", "trappen", { min: 1, max: 8, dstep: 1, rond: (v) => Math.round(v), dec: 0 });
  veld(fs, "rec", "terugwinning (%)", { min: 50, max: 99.9, dstep: 0.5, rond: (v) => +v.toFixed(2) });
  const u1 = document.createElement("div"); u1.className = "uitleg"; u1.id = "eStroomUitleg"; fs.appendChild(u1);
  p.appendChild(fs);

  fs = document.createElement("fieldset"); fs.innerHTML = "<legend>Tonen</legend>";
  const t = document.createElement("div"); t.className = "keuze";
  t.innerHTML = [["ties", "tie lines"], ["delta", "verschilpunt Δ en balanslijnen"], ["svrij", "oplosmiddelvrij extract"]]
    .map(([v, tt]) => `<label><input type="checkbox" data-etoon="${v}"> <span>${tt}</span></label>`).join("");
  t.querySelectorAll("input").forEach((c) => c.addEventListener("change", () => { ES[c.dataset.etoon] = c.checked; eUpdate(); }));
  fs.appendChild(t); p.appendChild(fs);
  eSync();
}
function eSync() {
  for (const [id, v] of Object.entries(EVELDEN)) v.set(ES[id]);
  document.querySelectorAll("input[name=eschak]").forEach((r) => { r.checked = r.value === ES.schak; });
  document.querySelectorAll("[data-etoon]").forEach((c) => { c.checked = !!ES[c.dataset.etoon]; });
}

// ---------------------------------------------------------------- update
function eUpdate(snel) {
  if (typeof ES.delta === "string") ES.delta = ES.delta === "true";
  if (typeof ES.ties === "string") ES.ties = ES.ties === "true";
  if (typeof ES.svrij === "string") ES.svrij = ES.svrij === "true";
  eSync();
  const sch = ES.schak;
  $("#eZoomBalk").hidden = sch !== "tegen";
  document.querySelectorAll("[data-ezoom]").forEach((b) => b.classList.toggle("aan", b.dataset.ezoom === ES.zoom));
  EVELDEN.nk.rij.style.display = sch === "kruis" ? "" : "none";
  EVELDEN.rec.rij.style.display = sch === "tegen" ? "" : "none";
  document.querySelector('[data-etoon=delta]').parentElement.style.display = sch === "tegen" ? "" : "none";
  aZetLabelE("S", sch === "kruis" ? "S per trap (kg)" : sch === "tegen" ? "S (kg/h MIK)" : "S (kg MIK)");
  aZetLabelE("F", sch === "tegen" ? "F (kg/h)" : "F (kg)");
  $("#eStroomUitleg").innerHTML = sch === "een" ? "Voeding (aceton + water) en zuiver MIK worden gemengd tot evenwicht; daarna scheiden extract E en raffinaat R."
    : sch === "kruis" ? "Het raffinaat van elke trap wordt opnieuw met vers MIK behandeld (S per trap). De extracten worden samengevoegd."
      : "Voeding in trap 1, zuiver MIK in de laatste trap N. Terugwinning: de fractie van het aceton die in het extract terechtkomt; daaruit volgt het eindraffinaat R<sub>N</sub>.";
  const r = berekenExt(Object.assign({}, ES));
  eLaatste = r;
  eTekenKern(r); eTekenMeldingen(r); eTekenSchema(r);
  if (eTab === "tri") eTekenDriehoek(r);
  if (eTab === "xy") eTekenXY(r);
  if (eTab === "S") eTekenS(r);
  eTekenTabel(r);
  if (!snel) schrijfHash();
}
function aZetLabelE(id, html) { const lab = EVELDEN[id].rij.querySelector("label"); lab.innerHTML = html; }
const eOk = (r) => r && !r.fouten.length;

function eTekenKern(r) {
  const ok = eOk(r), ref = EREF, rok = eOk(ref), sch = ES.schak;
  const chip = (l, fn, d, cls) => {
    const fm = (x) => typeof x === "string" ? x : f(x, d);
    return `<div class="chip${cls ? " " + cls : ""}"><span class="l">${l}</span><span class="v">${ok ? fm(fn(r)) : "–"}</span>${EREF ? `<span class="ref">ref. ${rok ? fm(fn(ref)) : "–"}</span>` : ""}</div>`;
  };
  let h = `<div class="status ${ok ? "ok" : "nok"}">${ok ? "Twee fasen" : "Niet haalbaar"}</div>`;
  if (sch === "tegen") {
    h += chip("ideale trappen", (x) => isFinite(x.N) ? f(x.N, 2) : "∞", 2, "warm") + chip("S<sub>min</sub> <small>kg/h</small>", (x) => x.Smin, 1) + chip("S/S<sub>min</sub>", (x) => x.p.S / x.Smin, 2) +
      chip("E<sub>1</sub> <small>kg/h</small>", (x) => x.E1.m, 1) + chip("y<sub>A</sub> in E<sub>1</sub>", (x) => x.E1.c[0], 3) + chip("R<sub>N</sub> <small>kg/h</small>", (x) => x.RN.m, 1) +
      chip("x<sub>A</sub> in R<sub>N</sub>", (x) => x.xRN, 4);
  } else {
    h += chip("aceton naar extract", (x) => x.rec.toFixed(1) + " %", 1, "warm");
    if (sch === "een") h += chip("E <small>kg</small>", (x) => x.trappen[0].E.m, 1) + chip("R <small>kg</small>", (x) => x.trappen[0].R.m, 1) +
      chip("y<sub>A</sub> (extract)", (x) => x.trappen[0].E.c[0], 3) + chip("x<sub>A</sub> (raffinaat)", (x) => x.trappen[0].R.c[0], 3);
    else h += chip("MIK totaal <small>kg</small>", (x) => x.Stot, 0) + chip("extracten <small>kg</small>", (x) => x.Etot.m, 1) + chip("x<sub>A</sub> eindraffinaat", (x) => x.Rlaatst.c[0], 4);
    h += chip("S<sub>min</sub> / S<sub>max</sub> <small>1e trap</small>", (x) => `${f(x.g1.Smin, 1)} / ${f(x.g1.Smax, 0)}`);
  }
  h += chip("oplosmiddelvrij extract", (x) => (100 * x.svrij).toFixed(1) + " %", 1);
  $("#ekern").innerHTML = h;
  zetKernHoogte();
}
function eTekenMeldingen(r) {
  const m = [];
  for (const t of r.fouten) m.push(`<div class="m-fout"><b>Niet haalbaar.</b> ${t}</div>`);
  for (const t of r.waarsch) m.push(`<div class="m-waarsch">${t}</div>`);
  for (const t of r.info) m.push(`<div class="m-info">${t}</div>`);
  $("#emeldingen").innerHTML = m.join("");
}

// ---------------------------------------------------------------- driehoeksdiagram
const eTX = (c) => [c[1] + c[0] / 2, c[0] * Math.sqrt(3) / 2];    // (a, w) → vlak; MIK links, water rechts, aceton boven
function eTekenDriehoek(r) {
  const svg = $("#etri"); svg.innerHTML = "";
  const W = 640, H = 560, sch = ES.schak;
  // venster: standaard de driehoek, uitgebreid met Δ als die niet te ver ligt
  let x0 = -0.1, x1 = 1.1, y0 = -0.1, y1 = 0.93;
  let DeltaP = null;
  if (sch === "tegen" && eOk(r) && ES.delta && r.Dc) {
    DeltaP = eTX(r.Dc);
    const dichtbij = DeltaP[0] > -0.45 && DeltaP[0] < 1.45 && DeltaP[1] > -0.4 && DeltaP[1] < 1.2;
    if ((ES.zoom === "delta" || dichtbij) && Math.abs(DeltaP[0] - 0.5) < 6 && DeltaP[1] > -4 && DeltaP[1] < 4) { x0 = Math.min(x0, DeltaP[0] - 0.08); x1 = Math.max(x1, DeltaP[0] + 0.08); y0 = Math.min(y0, DeltaP[1] - 0.08); y1 = Math.max(y1, DeltaP[1] + 0.08); }
  }
  const sc = Math.min((W - 20) / (x1 - x0), (H - 20) / (y1 - y0));
  const ox = (W - sc * (x1 - x0)) / 2 - sc * x0, oy = (H + sc * (y1 - y0)) / 2 + sc * y0;
  const P = (c) => { const q = eTX(c); return [ox + sc * q[0], oy - sc * q[1]]; };
  const Pq = (q) => [ox + sc * q[0], oy - sc * q[1]];
  const defs = el("defs", {}, svg), cp = el("clipPath", { id: "eclip" }, defs); el("rect", { x: 0, y: 0, width: W, height: H }, cp);
  const g = el("g", { "clip-path": "url(#eclip)" }, svg);
  // rooster
  for (let i = 1; i < 10; i++) {
    const v = i / 10;
    polyline(g, [P([v, 0]), P([v, 1 - v])], "s-grid"); polyline(g, [P([0, v]), P([1 - v, v])], "s-grid"); polyline(g, [P([0, 1 - v]), P([1 - v, 0])], "s-grid");
    const q1 = P([v, 0]); txt(svg, q1[0] - 6, q1[1] + 4, f(v, 1), "s-tick", "end");
    const q2 = P([1 - v, v]); txt(svg, q2[0] + 6, q2[1] + 4, f(v, 1), "s-tick");
    const q3 = P([0, 1 - v]); txt(svg, q3[0], q3[1] + 15, f(v, 1), "s-tick", "middle");
  }
  polyline(g, [P([0, 0]), P([0, 1]), P([1, 0]), P([0, 0])], "s-as");
  const top = P([1, 0]), li = P([0, 0]), re = P([0, 1]);
  txt(svg, top[0], top[1] - 8, "aceton (A)", "s-lab", "middle");
  txt(svg, li[0] - 4, li[1] + 30, "MIK (oplosmiddel S)", "s-lab", "start");
  txt(svg, re[0] + 4, re[1] + 30, "water", "s-lab", "end");
  // binodale curve en tie lines
  polyline(g, E_TAK.map(P), "s-ev"); polyline(g, R_TAK.map(P), "s-ev");
  if (ES.ties) for (const x of [0.03, 0.07, 0.12, 0.17, 0.22, 0.27, 0.32, 0.37, 0.42, 0.46]) { const T = eTie(x); el("line", { x1: P(T.R)[0], y1: P(T.R)[1], x2: P(T.E)[0], y2: P(T.E)[1], stroke: "var(--diag)", "stroke-width": 0.9 }, g); }
  const pp = P([XPLOOI, 0.255]); el("circle", { cx: pp[0], cy: pp[1], r: 3.5, fill: "var(--blauw)" }, svg); txt(svg, pp[0] + 6, pp[1] - 4, "plooipunt", "s-labz");
  const tE = P(eExt(0.2)), tR = P(eRaf(0.2));
  txt(svg, tE[0] - 8, tE[1], "extracttak", "s-labv", "end"); txt(svg, tR[0] + 8, tR[1], "raffinaattak", "s-lab", "start").setAttribute("style", "fill:var(--blauw)");
  const punt = (c, lab, kleur, dx = 7, dy = -6, anch = "start", rr = 4.5) => {
    const q = P(c); el("circle", { cx: q[0], cy: q[1], r: rr, fill: kleur, stroke: "var(--paneel)", "stroke-width": 1 }, svg);
    if (lab) { const t = txt(svg, q[0] + dx, q[1] + dy, lab, "s-lab", anch); t.setAttribute("style", `fill:${kleur};font-weight:600`); }
  };
  const lijn = (a, b, stroke, w = 1.4, dash) => { const e = el("line", { x1: P(a)[0], y1: P(a)[1], x2: P(b)[0], y2: P(b)[1], stroke, "stroke-width": w }, g); if (dash) e.setAttribute("stroke-dasharray", dash); return e; };
  // referentie
  if (EREF && eOk(EREF)) {
    const pts = EREF.trappen && EREF.p.schak !== "tegen" ? EREF.trappen.flatMap((t) => [t.E.c, t.R.c]) : EREF.E1 ? [EREF.E1.c, EREF.RN.c] : [];
    for (const c of pts) { const q = P(c); el("circle", { cx: q[0], cy: q[1], r: 4, fill: "none", stroke: "var(--ref)", "stroke-width": 1.5 }, svg); }
  }
  const F = r.Fs ? r.Fs.c : [ES.zF, 1 - ES.zF];
  // grenzen één trap: S_min en S_max op de rechte F–S
  if (sch !== "tegen" && r.g1) {
    lijn(F, [0, 0], "var(--zacht)", 1, "4 3");
    if (r.g1.Mmin) punt(r.g1.Mmin, "M bij S_{min}", "var(--zacht)", 7, 14, "start", 3.5);
    if (r.g1.Mmax) punt(r.g1.Mmax, "M bij S_{max}", "var(--zacht)", 8, -8, "start", 3.5);
  }
  if (r.Mfout) punt(r.Mfout.c, "M (één fase)", "var(--rood)", 8, 4);
  if (eOk(r) && sch !== "tegen") {
    r.trappen.forEach((t, i) => {
      lijn(t.F.c, [0, 0], "var(--zacht)", 1, "4 3");
      lijn(t.R.c, t.E.c, "var(--tekst)", 1.8);
      punt(t.M.c, "M" + (r.trappen.length > 1 ? "_" + t.k : ""), "var(--tekst)", 7, -7, "start", 3.5);
      punt(t.E.c, "E" + (r.trappen.length > 1 ? "_" + t.k : ""), "var(--paars)", -8, -6, "end");
      punt(t.R.c, "R" + (r.trappen.length > 1 ? "_" + t.k : ""), "var(--blauw)", 8, 4 + i * 0, "start");
      if (ES.svrij) { const sv = [t.E.c[0] / (t.E.c[0] + t.E.c[1]), t.E.c[1] / (t.E.c[0] + t.E.c[1])]; lijn([0, 0], sv, "var(--paars)", 1, "2 3"); if (i === 0) punt(sv, "E′ (zonder MIK)", "var(--paars)", 8, -2, "start", 3.5); }
    });
  }
  if (eOk(r) && sch === "tegen" || (sch === "tegen" && r.E1)) {
    lijn(F, [0, 0], "var(--zacht)", 1, "4 3");
    lijn(r.RN.c, r.E1.c, "var(--zacht)", 1, "4 3");
    punt(r.M.c, "M", "var(--tekst)", 7, -7, "start", 3.5);
    // balanslijnen door Δ en tie lines van de trappen
    r.trappen.forEach((t, i) => {
      lijn(t.R, t.E, "var(--tekst)", 1.6);
      const nxt = r.trappen[i + 1];
      if (ES.delta && nxt) {
        if (DeltaP) { el("line", { x1: P(t.R)[0], y1: P(t.R)[1], x2: Pq(DeltaP)[0], y2: Pq(DeltaP)[1], stroke: "var(--rood)", "stroke-width": 1, "stroke-dasharray": "5 3" }, g); }
        lijn(t.R, nxt.E, "var(--rood)", 1.6);
      }
      if (i < 12) { const q = P(t.E); txt(svg, q[0] - 6, q[1] + 3, "E_" + t.n, "s-labv", "end"); const qr = P(t.R); txt(svg, qr[0] + 6, qr[1] + 3, "R_" + t.n, "s-lab").setAttribute("style", "fill:var(--blauw)"); }
    });
    if (ES.delta) {
      lijn(F, r.E1.c, "var(--rood)", 1.2, "5 3"); lijn(r.RN.c, [0, 0], "var(--rood)", 1.2, "5 3");
      if (DeltaP) {
        // verleng tot Δ
        el("line", { x1: P(F)[0], y1: P(F)[1], x2: Pq(DeltaP)[0], y2: Pq(DeltaP)[1], stroke: "var(--rood)", "stroke-width": 1, "stroke-dasharray": "5 3" }, g);
        el("line", { x1: P(r.RN.c)[0], y1: P(r.RN.c)[1], x2: Pq(DeltaP)[0], y2: Pq(DeltaP)[1], stroke: "var(--rood)", "stroke-width": 1, "stroke-dasharray": "5 3" }, g);
        const q = Pq(DeltaP), binnen = q[0] > 0 && q[0] < W && q[1] > 0 && q[1] < H;
        if (binnen) { el("circle", { cx: q[0], cy: q[1], r: 5.5, fill: "var(--rood)" }, svg); txt(svg, q[0] + 8, q[1] - 6, "Δ", "s-labr").setAttribute("font-size", "15"); }
        else txt(svg, 10, H - 10, `Δ ligt buiten de figuur (${DeltaP[0] < 0 ? "links" : "rechts"}, in de richting van de rode stippellijnen): kies "Met Δ"`, "s-labr");
      } else if (r.oneindig) txt(svg, 10, H - 10, "Δ op oneindig: balanslijnen evenwijdig", "s-labr");
    }
    punt(r.E1.c, "E_1", "var(--paars)", -8, -8, "end", 5);
    punt(r.RN.c, "R_N", "var(--blauw)", 8, 14, "start", 5);
    if (ES.svrij) { const sv = [r.E1.c[0] / (r.E1.c[0] + r.E1.c[1]), r.E1.c[1] / (r.E1.c[0] + r.E1.c[1])]; lijn([0, 0], sv, "var(--paars)", 1, "2 3"); punt(sv, "E′_1 (zonder MIK)", "var(--paars)", 8, -2, "start", 3.5); }
  }
  punt(F, "F", "var(--blauw)", 8, -6, "start", 5.5);
  punt([0, 0], "S", "var(--paars)", -6, -8, "end", 5.5);
  $("#elegenda").innerHTML = `<span class="l-ev">binodale curve (evenwicht)</span>` + (ES.ties ? `<span style="color:var(--diag)">tie lines</span>` : "") +
    `<span style="color:var(--tekst)">tie line van een trap</span><span style="color:var(--paars)">extract E</span><span style="color:var(--blauw)">raffinaat R</span>` +
    (sch === "tegen" && ES.delta ? `<span class="l-wl">balanslijnen door Δ</span>` : `<span class="l-q">rechte F–S (mengpunt M, hefboomregel)</span>`) + (EREF ? `<span class="l-ref">referentie</span>` : "");
}

// ---------------------------------------------------------------- xy-diagram
function eTekenXY(r) {
  const svg = $("#exy"); svg.innerHTML = "";
  const W = 640, H = 560, Mg = { l: 62, r: 16, t: 14, b: 48 };
  const A = assenKader(svg, W, H, Mg, [0, 0.5], [0, 0.5], "x_A  (massafractie aceton in het raffinaat)", "y_A  (massafractie aceton in het extract)", { gx: 0.05, gy: 0.05 });
  const P = (x, y) => [A.sx(x), A.sy(y)];
  polyline(svg, [P(0, 0), P(0.5, 0.5)], "s-diag");
  polyline(svg, EXT_TIE.map((t) => P(t[0], t[2])), "s-ev");
  const pp = P(XPLOOI, XPLOOI); el("circle", { cx: pp[0], cy: pp[1], r: 3.5, fill: "var(--blauw)" }, svg); txt(svg, pp[0] - 6, pp[1] + 14, "plooipunt", "s-labz", "end");
  txt(svg, A.sx(0.13), A.sy(eYvanX(0.13)) - 8, "evenwichtskromme (uit de tie lines)", "s-lab", "start").setAttribute("style", "fill:var(--blauw)");
  if (!eOk(r) && !(ES.schak === "tegen" && r.E1)) { $("#exyUitleg").innerHTML = "Geen trappen: de specificaties zijn niet haalbaar."; return; }
  if (ES.schak !== "tegen") {
    r.trappen.forEach((t) => {
      const q = P(t.R.c[0], t.E.c[0]); el("circle", { cx: q[0], cy: q[1], r: 5, class: "s-punt" }, svg);
      txt(svg, q[0] + 8, q[1] + 4, `trap ${t.k}: (x; y) = (${f(t.R.c[0], 3)}; ${f(t.E.c[0], 3)})`, "s-lab");
    });
    $("#exyUitleg").innerHTML = "Bij één trap en kruisstroom ligt elk paar uitgaande stromen (R, E) op de evenwichtskromme. Er is geen werklijn: elke trap krijgt vers oplosmiddel.";
    return;
  }
  // tegenstroom: gekromde werklijn (x_n, y_n+1) uit de rechten door Δ
  const wl = [];
  for (let i = 0; i <= 120; i++) {
    const x = r.xRN + (ES.zF - r.xRN) * i / 120, Rc = eRaf(Math.min(x, XPLOOI));
    const dir = r.oneindig ? [r.D.a, r.D.w] : vsub(r.Dc, Rc);
    const ks = eSnij(Rc, dir, E_TAK).filter((q) => Math.abs(q.u) > 1e-12).sort((p, q) => Math.abs(p.u) - Math.abs(q.u));
    if (ks.length) wl.push(P(x, ks[0].P[0]));
  }
  polyline(svg, wl, "s-wl");
  let xv = ES.zF, yv = r.E1.c[0];
  const tr = [];
  r.trappen.forEach((t, i) => { tr.push(P(xv, t.E[0]), P(t.R[0], t.E[0])); const nxt = r.trappen[i + 1]; if (nxt) tr.push(P(t.R[0], nxt.E[0])); xv = t.R[0]; void yv; });
  polyline(svg, tr, "s-trap");
  r.trappen.forEach((t) => { if (t.n <= 15) txt(svg, A.sx(t.R[0]) + 4, A.sy(t.E[0]) - 4, String(t.n), "s-nr"); });
  el("circle", { cx: A.sx(ES.zF), cy: A.sy(r.E1.c[0]), r: 4.5, class: "s-punt" }, svg);
  txt(svg, A.sx(ES.zF) + 8, A.sy(r.E1.c[0]) + 4, "(z_F; y_1)", "s-labr");
  el("circle", { cx: A.sx(r.xRN), cy: A.sy(0), r: 4.5, class: "s-punt" }, svg);
  $("#exyUitleg").innerHTML = `Rood: de werklijn die je krijgt door de paren (x<sub>n</sub>; y<sub>n+1</sub>) van de rechten door Δ uit te zetten. Ze is <b>gekromd</b>, omdat de stromen en ook de dragerstromen (water, MIK) van trap tot trap veranderen: er is geen vaste L/V of L′/V′. Daarom werk je in het driehoeksdiagram met Δ. Trappen: ${isFinite(r.N) ? f(r.N, 2) : "∞"}.`;
}

// ---------------------------------------------------------------- invloed van het oplosmiddel
function eTekenS(r) {
  const svg = $("#eS"); svg.innerHTML = "";
  const W = 640, H = 460, Mg = { l: 62, r: 16, t: 16, b: 48 };
  const Fs = eStroom(ES.F, [ES.zF, 1 - ES.zF]);
  if (ES.schak === "tegen") {
    const Smin = r.Smin; if (!isFinite(Smin)) { $("#eSUitleg").innerHTML = ""; return; }
    const pts = [];
    for (let i = 0; i <= 60; i++) { const S = Smin * Math.pow(6, i / 60) * 1.005, q = eTegen(Fs, eStroom(S, [0, 0]), ES.rec); if (!q.fout && isFinite(q.N)) pts.push([S, q.N]); }
    const nmax = Math.min(30, Math.max(...pts.map((p) => p[1])));
    const A = assenKader(svg, W, H, Mg, [0, Smin * 6], [0, nmax * 1.05], "S  (kg/h MIK)", "ideale trappen N");
    const defs = el("defs", {}, svg), cp = el("clipPath", { id: "eclipS" }, defs); el("rect", { x: Mg.l, y: Mg.t, width: A.pw, height: A.ph }, cp);
    const g = el("g", { "clip-path": "url(#eclipS)" }, svg);
    polyline(g, pts.map((p) => [A.sx(p[0]), A.sy(p[1])]), "s-wl");
    el("line", { x1: A.sx(Smin), x2: A.sx(Smin), y1: Mg.t, y2: Mg.t + A.ph, class: "s-wlmin" }, svg);
    txt(svg, A.sx(Smin) + 5, Mg.t + 14, `S_{min} = ${f(Smin, 1)} kg/h (pinch)`, "s-labz");
    if (eOk(r) && isFinite(r.N)) { el("circle", { cx: A.sx(ES.S), cy: A.sy(Math.min(r.N, nmax * 1.05)), r: 5.5, class: "s-punt" }, svg); txt(svg, A.sx(ES.S) + 8, A.sy(r.N) - 6, `N = ${f(r.N, 2)}`, "s-labr"); }
    $("#eSUitleg").innerHTML = `Tegenstroom met ${f(ES.rec, 1)} % van het aceton naar het extract. Bij S<sub>min</sub> valt een rechte door Δ samen met een tie line (hier die door F): oneindig veel trappen. Meer oplosmiddel geeft minder trappen, maar een meer verdund extract en een duurdere terugwinning van het MIK.`;
    return;
  }
  // één trap / kruisstroom: terugwinning versus oplosmiddel per trap
  const n = ES.schak === "een" ? 1 : Math.max(1, Math.round(ES.nk));
  const g1 = r.g1 || eGrenzenEen(Fs, [0, 0]);
  const Slo = g1.Smin * 1.001, Shi = Math.min(g1.Smax, Slo * 60);
  const pts = [];
  for (let i = 0; i <= 120; i++) {
    const S = Slo * Math.pow(Shi / Slo, i / 120); let R = Fs, Ea = 0, ok = true;
    for (let k = 0; k < n; k++) { const T = eTrap(R, eStroom(S, [0, 0])); if (T.fout) { ok = false; break; } Ea += T.E.a; R = T.R; }
    if (ok) pts.push([S, 100 * Ea / Fs.a]);
  }
  const A = assenKader(svg, W, H, Mg, [0, Math.min(Shi, Math.max(ES.S * 2.2, Slo * 25))], [0, 100], n > 1 ? "S per trap  (kg MIK)" : "S  (kg MIK)", "aceton naar het extract (%)");
  const defs = el("defs", {}, svg), cp = el("clipPath", { id: "eclipS" }, defs); el("rect", { x: Mg.l, y: Mg.t, width: A.pw, height: A.ph }, cp);
  const g = el("g", { "clip-path": "url(#eclipS)" }, svg);
  polyline(g, pts.map((p) => [A.sx(p[0]), A.sy(p[1])]), "s-wl");
  el("line", { x1: A.sx(g1.Smin), x2: A.sx(g1.Smin), y1: Mg.t, y2: Mg.t + A.ph, class: "s-wlmin" }, svg);
  txt(svg, A.sx(g1.Smin) + 5, Mg.t + A.ph - 8, `S_{min} = ${f(g1.Smin, 1)} kg`, "s-labz");
  if (eOk(r)) { el("circle", { cx: A.sx(ES.S), cy: A.sy(r.rec), r: 5.5, class: "s-punt" }, svg); txt(svg, A.sx(ES.S) + 8, A.sy(r.rec) + 16, `${f(r.rec, 1)} %`, "s-labr"); }
  $("#eSUitleg").innerHTML = `${n > 1 ? `Kruisstroom met ${n} trappen, telkens S vers MIK.` : "Eén trap."} Onder S<sub>min</sub> ≈ ${f(g1.Smin, 1)} kg ligt M op de raffinaattak (al het MIK lost op in de waterfase, geen extract). Boven S<sub>max</sub> ≈ ${f(g1.Smax, 0)} kg ligt M op de extracttak (al het water lost op in het MIK, geen raffinaat).`;
}

// ---------------------------------------------------------------- processchema
function eTekenSchema(r) {
  const svg = $("#eschema"); svg.innerHTML = "";
  const sch = ES.schak, ok = eOk(r);
  const fm = (v) => isFinite(v) ? f(v, 1) : "?";
  const doos = (x, y, w, h, lab) => { el("rect", { x, y, width: w, height: h, rx: 6, class: "s-app" }, svg); txt(svg, x + w / 2, y + h / 2 + 4, lab, "t-gew", "middle"); };
  txt(svg, 6, 14, sch === "een" ? "één trap (menger + bezinker)" : sch === "kruis" ? "kruisstroom: vers MIK per trap" : "tegenstroom", "t-zacht");
  if (sch !== "tegen") {
    const n = sch === "een" ? 1 : Math.max(1, Math.round(ES.nk)), hS = Math.min(110, 470 / n), x0 = 120, w = 90;
    for (let k = 0; k < n; k++) {
      const y = 40 + k * hS, h = Math.min(56, hS - 30), t = ok && r.trappen[k];
      doos(x0, y, w, h, n > 1 ? "trap " + (k + 1) : "trap");
      // raffinaat (blauw) naar beneden, MIK in van rechts, extract uit naar links
      pijl(svg, 330, y + h * 0.35, x0 + w + 2, y + h * 0.35, "s-voed", "m-paars"); txt(svg, 330, y + h * 0.35 - 5, `S = ${fm(ES.S)}`, "t-voed", "end");
      pijl(svg, x0, y + h * 0.65, 10, y + h * 0.65, "s-voed", "m-paars"); txt(svg, 10, y + h * 0.65 - 5, `E${n > 1 ? "_" + (k + 1) : ""} = ${t ? fm(t.E.m) : "?"}`, "t-voed");
      if (t) txt(svg, 10, y + h * 0.65 + 15, `y_A = ${f(t.E.c[0], 3)}`, "t-zacht");
      if (k === 0) { pijl(svg, x0 + w / 2, 8 + 16, x0 + w / 2, y - 2, "s-vl", "m-blauw"); txt(svg, x0 + w / 2 + 6, 30, `F = ${fm(ES.F)}, z_F = ${f(ES.zF, 2)}`, "t-vl"); }
      pijl(svg, x0 + w / 2, y + h, x0 + w / 2, y + hS - 2 + (k === n - 1 ? 0 : 0), "s-vl", "m-blauw");
      txt(svg, x0 + w / 2 + 6, y + h + 16, `R${n > 1 ? "_" + (k + 1) : ""} = ${t ? fm(t.R.m) : "?"}${t ? ", x_A = " + f(t.R.c[0], 3) : ""}`, "t-vl");
    }
    return;
  }
  // tegenstroom: trappen 1..N van boven naar beneden, raffinaat naar beneden, extract naar boven
  const N = ok && isFinite(r.N) ? Math.ceil(r.N - 1e-9) : null, nT = N ? Math.min(N, 10) : 4;
  const x0 = 130, w = 90, y0 = 60, hT = Math.min(46, 420 / nT), gap = 420 / nT - hT;
  for (let i = 0; i < nT; i++) {
    const y = y0 + i * (hT + gap);
    const nr = N && N > 10 && i >= 8 ? (i === 8 ? "…" : String(N)) : String(i + 1);
    doos(x0, y, w, hT, nr === "…" ? "…" : "trap " + nr);
    if (i < nT - 1) { pijl(svg, x0 + w * 0.3, y + hT, x0 + w * 0.3, y + hT + gap - 1, "s-vl", "m-blauw"); pijl(svg, x0 + w * 0.7, y + hT + gap, x0 + w * 0.7, y + hT + 1, "s-voed", "m-paars"); }
  }
  const yb = y0 + (nT - 1) * (hT + gap) + hT;
  pijl(svg, 10, y0 + hT / 2, x0 - 2, y0 + hT / 2, "s-vl", "m-blauw"); txt(svg, 10, y0 + hT / 2 - 6, `F = ${fm(ES.F)}`, "t-vl"); txt(svg, 10, y0 + hT / 2 + 16, `z_F = ${f(ES.zF, 2)}`, "t-vl");
  pijl(svg, x0 + w * 0.7, y0, x0 + w * 0.7, 18, "s-voed", "m-paars"); txt(svg, x0 + w * 0.7 + 6, 26, `E_1 = ${ok ? fm(r.E1.m) : "?"}${ok ? ", y_A = " + f(r.E1.c[0], 3) : ""}`, "t-voed");
  pijl(svg, 340, yb - hT / 2, x0 + w + 2, yb - hT / 2, "s-voed", "m-paars"); txt(svg, 340, yb - hT / 2 - 6, `S = ${fm(ES.S)} (MIK)`, "t-voed", "end");
  pijl(svg, x0 + w * 0.3, yb, x0 + w * 0.3, yb + 30, "s-vl", "m-blauw"); txt(svg, x0 + w * 0.3 + 6, yb + 26, `R_N = ${ok ? fm(r.RN.m) : "?"}${ok ? ", x_A = " + f(r.xRN, 4) : ""}`, "t-vl");
  txt(svg, 175, yb + 58, ok ? (isFinite(r.N) ? `${f(r.N, 2)} ideale trappen → N = ${N}` : "oneindig veel trappen (pinch)") : "N = ?", "t-gew", "middle");
  if (ok && r.D) txt(svg, 175, yb + 80, `Δ = F − E_1 = R_N − S = ${f(r.D.m, 1)} kg/h`, "t-zacht", "middle");
}

// ---------------------------------------------------------------- tabel
function eTekenTabel(r) {
  const ok = eOk(r), sch = ES.schak;
  if (!ok) { $("#etabellen").innerHTML = '<p class="klein">Geen resultaten (niet haalbaar).</p>'; $("#edetail").innerHTML = ""; return; }
  const rij = (naam, s, cls) => `<tr${cls ? ` class="${cls}"` : ""}><td>${naam}</td><td class="w">${f(s.m, 2)}</td><td class="w">${f(s.c[0], 4)}</td><td class="w">${f(s.c[1], 4)}</td><td class="w">${f(1 - s.c[0] - s.c[1], 4)}</td></tr>`;
  const kop = `<table><thead><tr><th>stroom</th><th style="text-align:right">kg</th><th style="text-align:right">aceton</th><th style="text-align:right">water</th><th style="text-align:right">MIK</th></tr></thead><tbody>`;
  let h = kop + rij("F (voeding)", r.Fs) + rij("S (MIK" + (sch === "kruis" ? ", per trap" : "") + ")", eStroom(ES.S, [0, 0]));
  if (sch !== "tegen") for (const t of r.trappen) h += rij("M" + (r.trappen.length > 1 ? "<sub>" + t.k + "</sub>" : ""), t.M) + rij("E" + (r.trappen.length > 1 ? "<sub>" + t.k + "</sub>" : ""), t.E) + rij("R" + (r.trappen.length > 1 ? "<sub>" + t.k + "</sub>" : ""), t.R);
  else h += rij("M = F + S", r.M) + rij("E<sub>1</sub> (extract)", r.E1) + rij("R<sub>N</sub> (raffinaat)", r.RN);
  h += "</tbody></table>";
  const kol = (l, v) => `<tr><td>${l}</td><td class="w">${v}</td></tr>`;
  let h2 = `<table><thead><tr><th>Resultaat</th><th style="text-align:right">nu</th></tr></thead><tbody>`;
  if (sch === "tegen") {
    h2 += kol("ideale trappen N", isFinite(r.N) ? f(r.N, 2) : "∞") + kol("S<sub>min</sub> (kg/h)", f(r.Smin, 1)) + kol("S/S<sub>min</sub>", f(ES.S / r.Smin, 2)) +
      kol("Δ = F − E<sub>1</sub> (kg/h)", f(r.D.m, 2)) + kol("Δ (aceton; water)", r.Dc ? `(${f(r.Dc[0], 3)}; ${f(r.Dc[1], 3)})` : "op oneindig");
  } else {
    h2 += kol("aceton naar extract", f(r.rec, 1) + " %") + kol("S<sub>min</sub> 1e trap (kg)", f(r.g1.Smin, 1)) + kol("S<sub>max</sub> 1e trap (kg)", f(r.g1.Smax, 0));
    if (sch === "een") { const t = r.trappen[0]; h2 += kol("hefboom E/M = MR/ER", f(t.E.m / t.M.m, 3)) + kol("aceton/water extract", f(t.E.c[0] / t.E.c[1], 2)) + kol("aceton/water raffinaat", f(t.R.c[0] / t.R.c[1], 3)); }
  }
  h2 += kol("oplosmiddelvrij extract (aceton)", f(100 * r.svrij, 1) + " %") + "</tbody></table>";
  $("#etabellen").innerHTML = h + h2;
  if (sch === "tegen") {
    let d = `<table><thead><tr><th>trap</th><th>E<sub>n</sub>: y<sub>A</sub></th><th>E<sub>n</sub>: water</th><th>R<sub>n</sub>: x<sub>A</sub></th><th>R<sub>n</sub>: MIK</th><th>R<sub>n</sub> (kg/h)</th></tr></thead><tbody>`;
    for (const t of r.trappen) d += `<tr><td>${t.n}</td><td>${f(t.E[0], 4)}</td><td>${f(t.E[1], 4)}</td><td>${f(t.R[0], 4)}</td><td>${f(1 - t.R[0] - t.R[1], 4)}</td><td>${t.Rm !== undefined ? f(t.Rm, 1) : f(r.RN.m, 1) + "*"}</td></tr>`;
    $("#edetail").innerHTML = d + "</tbody></table><p class=\"klein\">* laatste trap: het eindraffinaat R<sub>N</sub> uit de globale balans (de laatste trap is meestal een fractie).</p>";
  } else $("#edetail").innerHTML = "";
}

// ---------------------------------------------------------------- tabbladen, registratie
function eKiesTab(t) {
  eTab = t;
  document.querySelectorAll("#etabs [data-etab]").forEach((x) => { x.classList.toggle("aan", x.dataset.etab === t); x.setAttribute("aria-selected", x.dataset.etab === t); });
  for (const k of ["tri", "xy", "S"]) $("#etab-" + k).hidden = k !== t;
}
MODI.ext = {
  kern: "#ekern", main: "#main-ext", aside: "#einvoer",
  sub: "Extractie met gedeeltelijk mengbare oplosmiddelen: driehoeksdiagram, hefboomregel en verschilpunt Δ",
  std: ESTD, presets: EPRESETS, get st() { return ES; }, set st(v) { ES = v; },
  bouw() { bouwExtInvoer(); document.querySelectorAll("[data-ezoom]").forEach((b) => b.addEventListener("click", () => { ES.zoom = b.dataset.ezoom; eUpdate(); })); document.querySelectorAll("#etabs [data-etab]").forEach((b) => b.addEventListener("click", () => { eKiesTab(b.dataset.etab); eUpdate(true); })); },
  sync: eSync, update: eUpdate, heeftRef: () => !!EREF,
  ref() { EREF = EREF ? null : eLaatste; zetRefKnop(!!EREF); eUpdate(); },
  leesExtra(p) { if (p.has("tab") && ["tri", "xy", "S"].includes(p.get("tab"))) eKiesTab(p.get("tab")); },
  schrijfExtra(p) { if (eTab !== "tri") p.set("tab", eTab); },
};
