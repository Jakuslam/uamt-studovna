/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-fy2',
  code: 'BPC-FY2',
  name: 'Fyzika 2',
  status: 'done',
  description: 'Termodynamika, kmity a vlny, optika a moderní fyzika vyložené z několika málo principů: proč věci fungují, jak s nimi počítat a kde se chybuje. Přes 40 interaktivních ukázek.',
  exam: {
    scope: 'topics',                 // 'required' | 'topics' | 'summary'
    format: 'zápočet a písemná zkouška: semestr až 30 b (min. 12 b), zkouška až 70 b',
    note: 'Ze čtyř částí (termodynamika, kmity a vlny, optika, moderní fyzika) je potřeba aspoň 5 b z každé.'
  },
  required: { name: 'Jádro', tag: 'jádro', dotTitle: 'princip, ze kterého plyne zbytek' },
  study: { level: 'bc', year: 3, semester: 'winter', kind: 'required' },
  tags: ['fyzika', 'termodynamika', 'vlny', 'optika', 'kvantová fyzika'],
  colors: {
    acc:    ['#4b2db3', '#b6a2ff'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#0b7285', '#66d9e8'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
