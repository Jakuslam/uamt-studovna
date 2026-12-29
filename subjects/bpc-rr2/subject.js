/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-rr2',
  code: 'BPC-RR2',
  name: 'Řízení a regulace 2',
  status: 'done',
  description: 'Nelineární systémy: stavové portréty, rovnovážné stavy a mezní cykly, harmonická rovnováha, Ljapunov, Popov, wind-up, zpětnovazební linearizace, reléové řízení, klouzavý režim a identifikace.',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'zápočet a zkouška: projekty a minitesty až 30 b (min. 10 b), písemná zkouška až 70 b',
    note: 'Účast na cvičeních je podmínkou zápočtu. Ve zkoušce se počítá a kreslí na papíře.'
  },
  required: false,
  group: 'control',
  study: { level: 'bc', year: 3, semester: 'winter', kind: 'required', state: true },
  tags: ['nelineární systémy', 'stavový portrét', 'ljapunov', 'popov', 'mezní cyklus', 'klouzavý režim'],
  colors: {
    acc:    ['#5835e3', '#957ef1'],
    onAcc:  ['#ffffff', '#10191e'],
    acc2:   ['#ad5618', '#e66e19'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
