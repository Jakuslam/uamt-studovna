/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-fsy',
  code: 'MPC-FSY',
  name: 'Fuzzy systémy',
  status: 'empty',
  description: 'Fuzzy množiny, t-normy a konormy, fuzzy relace a přibližné usuzování, pravidla if-then, systémy typu Mamdani a Sugeno, fuzzifikace, defuzzifikace a neuro-fuzzy systémy. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: semestrální test 15 b, projekt 20 b, závěrečný test 65 b',
    note: 'Podrobnosti hodnocení stanoví vyhláška garanta.'
  },
  required: false,
  group: 'control',
  study: { level: 'mgr', year: 1, semester: 'summer', kind: 'elective-required' },
  tags: ['fuzzy logika', 'mamdani', 'sugeno', 'defuzzifikace'],
  colors: {
    acc:    ['#8630e8', '#ae72f3'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#8a690f', '#ebb114'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
