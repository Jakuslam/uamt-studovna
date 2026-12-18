/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-zda',
  code: 'BPC-ZDA',
  name: 'Zpracování a digitalizace analogových signálů',
  status: 'empty',
  description: 'Analogové obvody pro úpravu signálů ze snímačů (můstky, zesilovače, filtry, proudové smyčky, izolovaná rozhraní), obvody pro digitalizaci a simulace v prostředí Multisim. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: laboratoře a návrhy až 40 b (min. 20 b), písemná zkouška až 60 b',
    note: 'Povinná účast na laboratorních cvičeních (max. dvě omluvené absence).'
  },
  required: false,
  group: 'measurement',
  study: { level: 'bc', year: 3, semester: 'winter', kind: 'elective-required' },
  tags: ['analogové obvody', 'digitalizace', 'úprava signálu', 'převodníky'],
  colors: {
    acc:    ['#237f15', '#3ade21'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#ba20c8', '#da59e6'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
