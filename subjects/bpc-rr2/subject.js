/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-rr2',
  code: 'BPC-RR2',
  name: 'Řízení a regulace 2',
  status: 'empty',
  description: 'Analýza a řízení nelineárních systémů, stavové a fázové trajektorie, mezní cykly, harmonická linearizace, Ljapunovova metoda a Popovovo kritérium stability, robustní řízení a anti-windup. (rozpracováno – obsah zatím není zpracovaný)',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: projekty a minitesty až 30 b (min. 10 b), písemná zkouška až 70 b',
    note: 'Účast na cvičeních je podmínkou zápočtu.'
  },
  required: false,
  group: 'control',
  study: { level: 'bc', year: 3, semester: 'winter', kind: 'required', state: true },
  tags: ['nelineární systémy', 'ljapunov', 'fázová trajektorie', 'robustní řízení'],
  colors: {
    acc:    ['#5835e3', '#957ef1'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#ad5618', '#e66e19'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
