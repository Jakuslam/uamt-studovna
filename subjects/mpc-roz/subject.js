/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-roz',
  code: 'MPC-ROZ',
  name: 'Rozpoznávání',
  status: 'empty',
  description: 'Segmentace shlukováním, detektory a deskriptory lokálních příznaků a oblastí, hledání korespondencí, klasifikace minimalizací vzdálenosti a rizika, porozumění obrazu a dynamické obrazy. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: skupinový projekt až 40 b (min. 20 b), písemná zkouška až 60 b (min. 30 b)',
    note: 'Ke složení předmětu je nutné získat alespoň polovinu bodů v obou částech.'
  },
  required: false,
  group: 'vision',
  study: { level: 'mgr', year: 2, semester: 'summer', kind: 'elective-required' },
  tags: ['rozpoznávání', 'lokální příznaky', 'deskriptory', 'klasifikace'],
  colors: {
    acc:    ['#c81e9a', '#ea53c1'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#137e4c', '#1ce386'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
