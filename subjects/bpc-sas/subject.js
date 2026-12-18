/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-sas',
  code: 'BPC-SAS',
  name: 'Signály a systémy',
  status: 'empty',
  description: 'Spojité a diskrétní signály, Fourierova a Laplaceova transformace, operátorový a frekvenční přenos, póly a nuly, stabilita lineárních systémů, vzorkování a diskretizace. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: 3 testy až 20 b, samostatný projekt až 15 b, zkouška až 65 b',
    note: 'Podrobnosti hodnocení stanoví vyhláška garanta předmětu.'
  },
  required: false,
  group: 'control',
  study: { level: 'bc', year: 2, semester: 'winter', kind: 'required' },
  tags: ['signály', 'laplaceova transformace', 'fourierova transformace'],
  colors: {
    acc:    ['#b522d3', '#d260e9'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#147b72', '#1fe0d0'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
