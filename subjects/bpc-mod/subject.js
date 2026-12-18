/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-mod',
  code: 'BPC-MOD',
  name: 'Modelování a simulace',
  status: 'empty',
  description: 'Stavový a vstupně-výstupní popis dynamických systémů, linearizace, numerické metody, Lagrangeovy rovnice, vazební grafy a simulace v prostředí MATLAB/Simulink. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: cvičení a půlsemestrální test až 30 b (min. 10 b), zkouška až 70 b',
    note: 'Účast na povinné části výuky je podmínkou zápočtu.'
  },
  required: false,
  group: 'control',
  study: { level: 'bc', year: 2, semester: 'summer', kind: 'required' },
  tags: ['modelování', 'simulace', 'vazební grafy', 'simulink'],
  colors: {
    acc:    ['#9b620d', '#e89417'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#2c5ced', '#6a8cf0'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
