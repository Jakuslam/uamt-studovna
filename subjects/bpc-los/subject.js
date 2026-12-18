/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-los',
  code: 'BPC-LOS',
  name: 'Logické obvody a systémy',
  status: 'empty',
  description: 'Booleova algebra, minimalizace logických funkcí (Karnaughova mapa, Quine-McCluskey), kombinační a sekvenční obvody, klopné obvody a popis hardwaru v jazyce VHDL. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: laboratorní přípravy a úlohy až 30 b, písemná zkouška až 70 b',
    note: 'Zápočet vyžaduje přípravy a realizaci všech povinných úloh.'
  },
  required: false,
  group: 'digital-systems',
  study: { level: 'bc', year: 2, semester: 'winter', kind: 'required', state: true },
  tags: ['logické obvody', 'booleova algebra', 'vhdl'],
  colors: {
    acc:    ['#3737e1', '#8585f1'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#c1461d', '#ea693e'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
