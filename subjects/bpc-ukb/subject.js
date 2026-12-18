/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-ukb',
  code: 'BPC-UKB',
  name: 'Úvod do kybernetiky',
  status: 'empty',
  description: 'Základy technické kybernetiky: fyzikální signály, lineární a dynamické systémy, řád a stabilita systému, spojení bloků, zpětná vazba a principy regulace. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet: individuální projekt a závěrečný test (min. 60 %)',
    note: 'Zápočet vyžaduje odevzdání a obhajobu projektu i splnění testu.'
  },
  required: false,
  group: 'control',
  study: { level: 'bc', year: 1, semester: 'summer', kind: 'required' },
  tags: ['kybernetika', 'signály', 'zpětná vazba'],
  colors: {
    acc:    ['#0f7d4f', '#21de8f'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#946412', '#de9921'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
