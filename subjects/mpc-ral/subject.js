/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-ral',
  code: 'MPC-RAL',
  name: 'Robustní a algebraické řízení',
  status: 'empty',
  description: 'Algebraická teorie řízení a řešení polynomiálních rovnic, tvarování citlivostní funkce, diskrétní časově i kvadraticky optimální řízení, stochastické řízení a robustní stabilita intervalových polynomů. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: cvičení a projekt až 30 b (min. 10 b), písemná zkouška až 70 b',
    note: 'Účast na cvičeních je podmínkou zápočtu.'
  },
  required: false,
  group: 'control',
  study: { level: 'mgr', year: 1, semester: 'summer', kind: 'elective-required' },
  tags: ['algebraické řízení', 'robustní řízení', 'citlivostní funkce', 'charitonov'],
  colors: {
    acc:    ['#d42531', '#e8666f'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#2171b8', '#3c94e2'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
