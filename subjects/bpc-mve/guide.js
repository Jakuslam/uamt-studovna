/* BPC-MVE – data for the shared parts of the guide (engine/guide.js) and the subject's widgets.
   Chapters are added one at a time. */
Studovna.guide = {
  required: [],
  exam: [],
  cardTopics: { zaklady: 'Základy měření', chyby: 'Chyby měření', nejistoty: 'Nejistoty měření', chybaMetody: 'Chyba metody' },
  /* [topic, required 0/1, question, answer] */
  cards: [
    ['zaklady', 0, "Jaký je rozdíl mezi přímým a nepřímým měřením?", "Přímé: výsledek se odečte z přístroje. Nepřímé: vypočítá se z jiných naměřených veličin."],
    ['zaklady', 0, "Které metody využívají známou hodnotu?", "Srovnávací, substituční, diferenční a nulová."],
    ['zaklady', 0, "Co má číslicový přístroj navíc proti analogovému?", "A/D převodník a logický obvod. Řetězec: měřicí převodník, A/D převodník, logický obvod, indikátor."],
    ['zaklady', 0, "Co je efektivní hodnota a jak se počítá?", "Stejnosměrné napětí se stejným tepelným účinkem: \\( U_{ef} = \\sqrt{\\frac1T\\int_0^T u^2(t)\\,\\mathrm{d}t} \\)."],
    ['zaklady', 0, "Kdy platí \\( U_{ef} = U_m/\\sqrt2 \\)?", "Jen pro sinusový průběh bez stejnosměrné složky."],
    ['chyby', 0, 'Jaký je rozdíl mezi soustavnou a náhodnou chybou?', 'Soustavná má při opakování stejnou velikost i znaménko a jde opravit korekcí. Náhodná je pokaždé jiná a zmenší ji průměr z více měření.'],
    ['chyby', 0, 'Jaký je rozdíl mezi správností a přesností?', 'Správnost: průměr je blízko pravé hodnotě (kazí ji soustavná chyba). Přesnost: údaje jsou blízko u sebe (kazí ji náhodná chyba).'],
    ['chyby', 0, 'Jak souvisí korekce s absolutní chybou?', 'Má opačné znaménko: \\( K_X = X_P - X_M = -\\Delta_X \\). Přičítá se k naměřenému údaji.'],
    ['chyby', 0, 'Co udává třída přesnosti a proč se měří v poslední třetině stupnice?', 'Největší dovolenou chybu v procentech z rozsahu. Absolutní chyba je na celé stupnici stejná, takže relativní chyba je u malých údajů velká.'],
    ['chyby', 0, 'Jak spočítáš chybu ±(% z údaje + digity)?', '\\( \\Delta_X = \\delta_M X_M/100 + d\\cdot\\text{rozlišení} \\), rozlišení = rozsah / počet kroků displeje.'],
    ['chyby', 0, 'Kolik kroků má displej 3½, 3¾ a 4½ místa?', '2 000, 4 000 a 20 000.'],
    ['chyby', 0, 'Jak se sčítají chyby u součtu a u součinu?', 'U součtu a rozdílu absolutní chyby, u součinu a podílu relativní chyby.'],
    ['chyby', 0, 'V jakých jednotkách jsou \\( \\Delta_X \\), \\( \\delta_X \\) a \\( u_A(x) \\)?', '\\( \\Delta_X \\) a všechny nejistoty mají jednotku měřené veličiny \\( X \\), \\( \\delta_X \\) je v procentech.'],
    ['chyby', 0, 'Jak se zaokrouhlí chyba výsledku?', 'Nahoru na 1 platnou číslici; začíná-li 1 nebo 2, na 2 platné číslice. Hodnota pak na stejný řád.'],
    ['nejistoty', 0, "Z čeho se určí nejistota typu A a typu B?", "Typ A z rozptylu opakovaných měření, typ B z jiných údajů, hlavně z chyby přístroje."],
    ['nejistoty', 0, "Jak se z chyby běžného přístroje spočítá nejistota typu B?", "\\( u_B(x) = \\Delta_{max}/\\sqrt3 \\), předpokládá se rovnoměrné rozdělení."],
    ['nejistoty', 0, "Kdy se používá koeficient \\( k_s \\)?", "Při méně než 10 měřeních: \\( u_A(x) = k_s\\cdot s_{\\bar{x}} \\)."],
    ['nejistoty', 0, "Jak se spočítá kombinovaná a rozšířená nejistota?", "\\( u_C = \\sqrt{u_A^2 + u_B^2} \\), \\( U = k_r\\cdot u_C \\), pro 95 % je \\( k_r = 2 \\)."],
    ['nejistoty', 0, "Jak se počítá nejistota nepřímého měření?", "\\( u_C(y) = \\sqrt{\\sum A_i^2 u_C^2(x_i)} \\), kde \\( A_i = \\partial f/\\partial x_i \\) je koeficient citlivosti."],
    ['nejistoty', 0, "Kdy jsou dvě měření kompatibilní?", "Když se intervaly \\( x \\pm U(x) \\) překrývají nebo dotýkají aspoň v jednom bodě."],
    ['chybaMetody', 0, "Co je příčinou chyby metody při měření voltmetrem a ampérmetrem?", "Vnitřní odpory přístrojů: voltmetr odebírá proud, na ampérmetru vzniká úbytek napětí."],
    ['chybaMetody', 0, "Které zapojení je vhodné pro malé odpory?", "Voltmetr přímo u zátěže. Ampérmetr měří navíc proud voltmetru \\( U/R_V \\), ten je proti proudu zátěže malý."],
    ['chybaMetody', 0, "Které zapojení je vhodné pro velké odpory?", "Ampérmetr přímo u zátěže. Voltmetr měří navíc úbytek \\( R_A I \\), ten je proti napětí zátěže malý."],
    ['chybaMetody', 0, "Jaké znaménko má chyba metody u odporu a u výkonu?", "Odpor: záporné s voltmetrem u zátěže, kladné s ampérmetrem u zátěže. Výkon: vždy kladné."],
    ['chybaMetody', 0, "Při jakém odporu mají obě zapojení stejnou chybu?", "Přibližně \\( R_X = \\sqrt{R_A R_V} \\)."]
  ]
};

{
const S = Studovna, nv = S.nv, $ = s => document.querySelector(s);

/* accuracy vs. precision: eight readings of 5 V, same scale in all four plots */
const SPREAD = [0.4, -0.7, 0.9, -0.2, -1, 0.6, 0.3, -0.3];
for (const [id, off, sp] of [['spPP', 0, 0.05], ['spNP', 0.3, 0.05], ['spPN', 0, 0.3], ['spNN', 0.25, 0.3]]) {
  const el = $('#' + id);
  if (el) S.plot(el, { h: 190, tip: false, x: { label: 'číslo měření', min: 0, max: 9, step: 1 }, y: { label: 'U [V]', min: 4.4, max: 5.6, step: 0.2 },
    series: [{ data: [[0, 5], [9, 5]], c: 2, dash: 'dash' }],
    marks: SPREAD.map((e, i) => ({ x: i + 1, y: 5 + off + sp * e, shape: 'dot', c: 1 })) });
}

/* correction curve of the calibrated voltmeter */
{ const el = $('#korPlot'), K = [[2, -0.03], [4, -0.02], [6, 0.03], [8, 0.06], [10, 0.02]];
  if (el) S.plot(el, { h: 230, x: { label: 'U_M [V]', min: 0, max: 11, step: 2 }, y: { label: 'K [V]', min: -0.06, max: 0.08, step: 0.02 },
    series: [{ data: K, c: 1 }, { data: [[7, -0.06], [7, 0.045]], c: 2, dash: 'dash', tip: false }],
    marks: [...K.map(([x, y]) => ({ x, y, shape: 'dot', c: 1 })), { x: 7, y: 0.045, shape: 'o', c: 2 }] });
}

/* relative error of an analog and a digital voltmeter, both with the 20 V range */
{ const c = $('#relCtl');
  if (c) {
    const XR = 20, dA = () => 1 * XR / 100, dD = u => 0.5 * u / 100 + 2 * XR / 2000, rel = (d, u) => 100 * d / u;
    const draw = () => {
      const u = v.u, a = dA(), d = dD(u);
      S.plot($('#relPlot'), { h: 270, legend: true, x: { label: 'údaj [V]', min: 0, max: XR, step: 2 }, y: { label: '|δ| [%]', min: 0, max: 22, step: 5 },
        series: [{ data: S.linspace(0.95, XR, 300).map(x => [x, rel(dA(), x)]), c: 1, label: 'analogový' }, { data: S.linspace(0.95, XR, 300).map(x => [x, rel(dD(x), x)]), c: 2, label: 'číslicový' }],
        marks: [{ x: u, y: rel(a, u), shape: 'dot', c: 1 }, { x: u, y: rel(d, u), shape: 'dot', c: 2 }] });
      $('#relOut').innerHTML = `analogový: Δ = ±${nv(a, 3)} V, δ = ±${nv(rel(a, u), 1, { w: 4 })} %`;
      $('#relOut2').innerHTML = `číslicový: Δ = ±${nv(d, 3)} V, δ = ±${nv(rel(d, u), 1, { w: 4 })} %`;
    };
    const v = S.ui.controls(c, [{ id: 'u', label: 'Údaj obou voltmetrů', min: 1, max: 20, step: 0.5, value: 4, unit: 'V' }], draw);
    draw();
  }
}

/* ---- basics: waveforms with the same amplitude, dashed = effective value ---- */
{ const X = S.linspace(0, 20, 401), tri = t => 10 * (2 / Math.PI) * Math.asin(Math.sin(2 * Math.PI * t / 10));
  const sq = [[0, 10], [5, 10], [5, -10], [10, -10], [10, 10], [15, 10], [15, -10], [20, -10]];
  for (const [id, d, ef] of [['wvR', sq, 10], ['wvS', X.map(t => [t, 10 * Math.sin(2 * Math.PI * t / 10)]), 7.07], ['wvT', X.map(t => [t, tri(t)]), 5.77]]) {
    const el = $('#' + id);
    if (el) S.plot(el, { h: 190, x: { label: 't [ms]', min: 0, max: 20, step: 5 }, y: { label: 'u [V]', min: -12, max: 12, step: 4 },
      series: [{ data: d, c: 1 }, { data: [[0, ef], [20, ef]], c: 2, dash: 'dash' }] });
  }
}

/* pulses: mean and effective value against the duty cycle */
{ const c = $('#stCtl');
  if (c) {
    const Um = 10, T = 10;
    const draw = () => {
      const s = v.s / 100, a = s * T, us = s * Um, ue = Um * Math.sqrt(s);
      S.plot($('#stPlot'), { h: 240, legend: true, x: { label: 't [ms]', min: 0, max: 20, step: 5 }, y: { label: 'u [V]', min: 0, max: 12, step: 2 },
        series: [{ data: [0, T].flatMap(o => [[o, 0], [o, Um], [o + a, Um], [o + a, 0], [o + T, 0]]), c: 1, label: 'u(t)' }, { data: [[0, ue], [20, ue]], c: 2, dash: 'dash', label: 'efektivní hodnota' }, { data: [[0, us], [20, us]], c: 3, dash: 'dot', label: 'střední hodnota' }] });
      $('#stOut').innerHTML = `střední: ${nv(us, 2, { w: 4 })} V, efektivní: ${nv(ue, 2, { w: 4 })} V`;
    };
    const v = S.ui.controls(c, [{ id: 's', label: 'Střída', min: 5, max: 95, step: 5, value: 25, unit: '%' }], draw);
    draw();
  }
}

/* ---- uncertainties: distributions of the error inside ±Δmax, dashed = ±u_B ---- */
{ const X = S.linspace(-1, 1, 201), g = x => Math.exp(-x * x * 2) * 2 / Math.sqrt(2 * Math.PI);
  for (const [id, d, u] of [['pdR', [[-1, 0], [-1, 0.5], [1, 0.5], [1, 0]], 1 / Math.sqrt(3)], ['pdN', S.linspace(-1.4, 1.4, 281).map(x => [x, g(x)]), 0.5], ['pdT', X.map(x => [x, 1 - Math.abs(x)]), 1 / Math.sqrt(6)]]) {
    const el = $('#' + id);
    if (el) S.plot(el, { h: 190, tip: false, x: { label: 'chyba přístroje', min: -1.5, max: 1.5, ticks: [-1, 0, 1], fmt: x => (x ? (x < 0 ? '−' : '+') + 'Δ_{max}' : '0') }, y: { label: 'hustota [-]', min: 0, max: 1.2, step: 0.4 },
      series: [{ data: d, c: 1, area: true }], lines: [{ x: -u, c: 2 }, { x: u, c: 2 }] });
  }
}

/* coverage factor: probability = area under the normal curve */
const pdf = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
{ const c = $('#krCtl');
  if (c) {
    const prob = k => { const n = 400, h = 2 * k / n; let s = 0; for (let i = 0; i < n; i++) s += pdf(-k + (i + 0.5) * h) * h; return 100 * s };
    console.assert([[1, 68.3], [2, 95.4], [2.58, 99], [3, 99.7]].every(([k, p]) => Math.abs(prob(k) - p) < 0.06), 'prob');
    const draw = () => {
      const k = v.k;
      S.plot($('#krPlot'), { h: 240, tip: false, x: { label: '(X − x) / u_C [-]', min: -4, max: 4, step: 1 }, y: { label: 'hustota [-]', min: 0, max: 0.5, step: 0.1 },
        series: [{ data: S.linspace(-4, 4, 321).map(x => [x, pdf(x)]), c: 1 }, { data: S.linspace(-k, k, 201).map(x => [x, pdf(x)]), c: 1, area: true }], lines: [{ x: -k, c: 2 }, { x: k, c: 2 }] });
      $('#krOut').innerHTML = `pravděpodobnost: ${nv(prob(k), 1, { w: 4 })} %`;
    };
    const v = S.ui.controls(c, [{ id: 'k', label: 'Koeficient rozšíření', min: 0.5, max: 3.5, step: 0.1, value: 2 }], draw);
    draw();
  }
}

/* number of readings: type A falls, type B stays */
{ const c = $('#nCtl');
  if (c) {
    const KS = { 3: 2.3, 4: 1.7, 5: 1.4, 6: 1.3, 7: 1.3, 8: 1.2, 9: 1.2 }, uB = 2, uA = n => (KS[n] || 1) * 6 / Math.sqrt(n), uC = n => Math.hypot(uA(n), uB);
    const N = Array.from({ length: 38 }, (_, i) => i + 3);
    const draw = () => {
      const n = Math.round(v.n);
      S.plot($('#nPlot'), { h: 260, legend: true, x: { label: 'počet měření n [-]', min: 0, max: 40, step: 5 }, y: { label: 'nejistota [mV]', min: 0, max: 9, step: 1 },
        series: [{ data: N.map(k => [k, uA(k)]), c: 1, step: true, label: 'typ A' }, { data: [[3, uB], [40, uB]], c: 3, dash: 'dash', label: 'typ B' }, { data: N.map(k => [k, uC(k)]), c: 2, step: true, label: 'kombinovaná' }],
        marks: [{ x: n, y: uA(n), shape: 'dot', c: 1 }, { x: n, y: uC(n), shape: 'dot', c: 2 }] });
      $('#nOut').innerHTML = `typ A: ${nv(uA(n), 2)} mV, typ B: ${nv(uB, 2)} mV, kombinovaná: ${nv(uC(n), 2)} mV`;
    };
    const v = S.ui.controls(c, [{ id: 'n', label: 'Počet měření', min: 3, max: 40, step: 1, value: 6, int: true }], draw);
    draw();
  }
}

/* compatibility of three results */
{ const el = $('#kompPlot'), D = [[3, 99.82, 0.05], [2, 100.1, 0.4], [1, 99.95, 0.03]];
  if (el) S.plot(el, { h: 200, tip: false, x: { label: 'R [Ω]', min: 99.6, max: 100.65, step: 0.2 }, y: { label: 'přístroj', min: 0.4, max: 3.6, ticks: [1, 2, 3], fmt: y => ' CBA'[y] },
    series: D.map(([y, r, u], i) => ({ data: [[r - u, y], [r + u, y]], c: i + 1 })), marks: D.map(([y, r], i) => ({ x: r, y, shape: 'dot', c: i + 1 })) });
}

/* ---- method error against the measured resistance, ammeter 1 Ω, voltmeter 1 MΩ ---- */
{ const c = $('#cmCtl');
  if (c) {
    const RA = 1, RV = 1e6, eA = r => 100 * RA / r, eV = r => 100 * r / (r + RV);
    const draw = () => {
      const r = v.r;
      S.plot($('#cmPlot'), { h: 280, legend: true, x: { label: 'R_X [kΩ]', log: true, min: 0.01, max: 100 }, y: { label: 'velikost chyby [%]', log: true, min: 0.001, max: 10, ticks: [0.001, 0.01, 0.1, 1, 10], fmt: y => String(y).replace('.', ',') },
        series: [{ fn: x => eV(1000 * x), c: 1, label: 'voltmetr u zátěže' }, { fn: x => eA(1000 * x), c: 2, label: 'ampérmetr u zátěže' }], marks: [{ x: r / 1000, y: eV(r), shape: 'dot', c: 1 }, { x: r / 1000, y: eA(r), shape: 'dot', c: 2 }] });
      $('#cmOut').innerHTML = `voltmetr u zátěže: ${nv(-eV(r), 3, { sign: true })} %`;
      $('#cmOut2').innerHTML = `ampérmetr u zátěže: ${nv(eA(r), 3, { sign: true })} %`;
    };
    const v = S.ui.controls(c, [{ id: 'r', label: 'Měřený odpor', min: 100, max: 5000, step: 100, value: 300, unit: 'Ω', int: true }], draw);
    draw();
  }
}
}
