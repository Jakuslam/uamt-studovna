/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-ppc',
  code: 'BPC-PPC',
  name: 'Základy programování v C++',
  status: 'empty',
  description: 'Objektově orientované programování v jazyce C++: třídy, objekty, reference, konstruktory a destruktory, přetěžování operátorů, dědičnost, šablony, move sémantika a standardní knihovna. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: testy ve cvičeních až 40 b (min. 14 b), písemná zkouška až 60 b',
    note: 'Podrobnosti organizace výuky stanoví vyhláška garanta.'
  },
  required: false,
  group: 'informatics',
  study: { level: 'bc', year: 3, semester: 'summer', kind: 'required' },
  tags: ['c++', 'oop', 'šablony'],
  colors: {
    acc:    ['#3351e6', '#7388ef'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#107f3e', '#19e66f'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
