/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'xpc-mtd',
  code: 'XPC-MTD',
  name: 'Měřicí technika pro diagnostiku',
  status: 'empty',
  description: 'Technická diagnostika pomocí měření vibrací, hluku, ultrazvuku a termovize: spektrální a modální analýza, diagnostika ložisek a točivých strojů, vyvažování, kalibrace snímačů a NDT metody. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: 6 laboratoří až 30 b, písemná zkouška až 60 b (min. 25 b), ústní až 10 b',
    note: 'Zápočet vyžaduje účast na laboratořích a odevzdání všech 6 zpráv.'
  },
  required: false,
  group: 'measurement',
  study: { level: 'bc', year: 3, semester: 'summer', kind: 'elective-required' },
  tags: ['diagnostika', 'vibrodiagnostika', 'termografie', 'ndt'],
  colors: {
    acc:    ['#447b14', '#79e01f'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#cc218d', '#e859b4'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
